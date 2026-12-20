import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canSync, syncVisits, todaysVisits } from '../src/visits.ts'

const today = new Date(2026, 11, 20)
const visit = { id: 'a', shop: 'Corner Store', outcome: 'Follow up', note: '', time: +today, synced: false }

test('a failed visit survives restart and retries with the same ID', async () => {
  let disk = JSON.stringify(visit)
  const save = async (v) => {
    disk = JSON.stringify(v)
  }
  const server = new Map()
  const upload = async (v) => {
    server.set(v.id, v)
  }
  await syncVisits(
    [visit],
    async (v) => {
      await upload(v)
      throw Error('lost response')
    },
    save,
  )
  assert.equal(JSON.parse(disk).synced, false)
  await syncVisits([JSON.parse(disk)], upload, save)
  assert.equal(server.size, 1)
  assert.equal(JSON.parse(disk).synced, true)
})

test('skip synced visits and continue after a failed upload', async () => {
  const saved = []
  const rows = [visit, { ...visit, id: 'b' }, { ...visit, id: 'c', synced: true }]
  await syncVisits(
    rows,
    async (v) => {
      if (v.id === 'a') throw Error('failed')
    },
    async (v) => saved.push(v.id),
  )
  assert.deepEqual(saved, ['b'])
})

test('today starts at local midnight and newest visits come first', () => {
  const rows = [visit, { ...visit, time: +today - 1 }, { ...visit, time: +today + 1 }]
  assert.deepEqual(todaysVisits(rows, today), [rows[2], visit])
})

test('wait for connectivity on startup and when Wi-Fi has no internet', () => {
  assert.equal(canSync({}), false)
  assert.equal(canSync({ isConnected: false }), false)
  assert.equal(canSync({ isConnected: true, isInternetReachable: false }), false)
  assert.equal(canSync({ isConnected: true, isInternetReachable: true }), true)
})

test('a stalled upload releases the queue and leaves the visit pending for reconnect', async () => {
  const saved = []
  const save = async (row) => saved.push(row)
  await syncVisits([visit], () => new Promise(() => {}), save, 10)
  assert.deepEqual(saved, [])
  await syncVisits([visit], async () => {}, save)
  assert.deepEqual(saved, [{ ...visit, synced: true }])
})
