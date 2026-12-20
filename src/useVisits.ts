import { useCallback, useRef, useState } from 'react'
import { AppState } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { useNetworkState } from 'expo-network'
import { upload } from './backend'
import { loadVisits, saveVisit } from './storage'
import { syncVisits, type Visit } from './visits'

export function useVisits() {
  const [visits, setVisits] = useState<Visit[]>([])
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)
  const [ready, setReady] = useState(false)
  const [now, setNow] = useState(new Date())
  const running = useRef(false)
  const network = useNetworkState()
  const offline = network.isConnected === false || network.isInternetReachable === false

  const refresh = useCallback(async () => {
    setNow(new Date())
    try {
      const rows = await loadVisits()
      setVisits(rows)
      setError(false)
      setReady(true)
      if (offline || running.current || !rows.some((v) => !v.synced)) return
      running.current = true
      setBusy(true)
      try {
        await syncVisits(rows, upload, async (visit) => {
          await saveVisit(visit)
          setVisits((list) => list.map((v) => (v.id === visit.id ? visit : v)))
        })
      } finally {
        running.current = false
        setBusy(false)
      }
    } catch {
      setError(true)
    }
  }, [offline])

  useFocusEffect(
    useCallback(() => {
      refresh()
      const timer = setInterval(refresh, 30000)
      const listener = AppState.addEventListener('change', (state) => {
        if (state === 'active') refresh()
      })
      return () => {
        clearInterval(timer)
        listener.remove()
      }
    }, [refresh]),
  )

  return { visits, now, offline, busy, ready, error, refresh }
}
