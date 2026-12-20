import storage from '@react-native-async-storage/async-storage'
import type { Visit } from './visits'
import { demo } from './backend'

const prefix = demo ? 'local:1:' : 'visits:1:'

export async function loadVisits(): Promise<Visit[]> {
  const keys = await storage.getAllKeys()
  const rows = await storage.multiGet(keys.filter((key) => key.startsWith(prefix)))
  return rows.flatMap(([, value]) => (value ? [JSON.parse(value)] : []))
}

export function saveVisit(visit: Visit) {
  return storage.setItem(prefix + visit.id, JSON.stringify(visit))
}
