export const outcomes = ['Order placed', 'Follow up', 'No order', 'Shop closed'] as const
export type Entry = { shop: string; outcome: (typeof outcomes)[number]; note: string }
export type Visit = Entry & { id: string; time: number; synced: boolean }

export function todaysVisits(visits: Visit[], now: Date) {
  return visits
    .filter((v) => new Date(v.time).toDateString() === now.toDateString())
    .sort((a, b) => b.time - a.time)
}

// A timeout can happen after the server commits. Always reuse the original ID.
export async function syncVisits(
  visits: Visit[],
  upload: (visit: Visit) => Promise<void>,
  save: (visit: Visit) => Promise<void>,
) {
  for (const visit of visits) {
    if (visit.synced) continue
    try {
      await upload(visit)
      await save({ ...visit, synced: true })
    } catch {
      // Keep this record pending and let other shops sync independently.
    }
  }
}
