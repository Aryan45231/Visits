export const outcomes = ['Order placed', 'Follow up', 'No order', 'Shop closed'] as const
export type Entry = { shop: string; outcome: (typeof outcomes)[number]; note: string }
export type Visit = Entry & { id: string; time: number; synced: boolean }

export function todaysVisits(visits: Visit[], now: Date) {
  return visits
    .filter((v) => new Date(v.time).toDateString() === now.toDateString())
    .sort((a, b) => b.time - a.time)
}

export function canSync(network: { isConnected?: boolean; isInternetReachable?: boolean }) {
  return network.isConnected === true && network.isInternetReachable !== false
}

// A timeout can happen after the server commits. Always reuse the original ID.
export async function syncVisits(
  visits: Visit[],
  upload: (visit: Visit) => Promise<void>,
  save: (visit: Visit) => Promise<void>,
  timeoutMs = 12000,
) {
  for (const visit of visits) {
    if (visit.synced) continue
    let timer: ReturnType<typeof setTimeout> | undefined
    const timeout = new Promise<false>((resolve) => {
      timer = setTimeout(() => resolve(false), timeoutMs)
    })
    try {
      // Firebase can hold a write open during a disconnect. Retry the batch later.
      if (!(await Promise.race([upload(visit).then(() => true), timeout]))) return
      await save({ ...visit, synced: true })
    } catch {
      // Keep this record pending and let other shops sync independently.
    } finally {
      clearTimeout(timer)
    }
  }
}
