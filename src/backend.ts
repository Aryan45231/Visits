import storage from '@react-native-async-storage/async-storage'
import { initializeApp } from 'firebase/app'
import { Platform } from 'react-native'
import { initializeAuth, getReactNativePersistence, getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase, ref, set } from 'firebase/database'
import type { Visit } from './visits'

const apiKey = process.env.EXPO_PUBLIC_FIREBASE_API_KEY
export const demo = !apiKey
const app =
  apiKey &&
  initializeApp({
    apiKey,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    databaseURL: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
  })

const auth =
  app &&
  (Platform.OS === 'web'
    ? getAuth(app)
    : initializeAuth(app, { persistence: getReactNativePersistence(storage) }))

export async function upload({ id, shop, outcome, note, time }: Visit) {
  const data = { shop, outcome, note, time }
  if (!app || !auth) return storage.setItem('demo:' + id, JSON.stringify(data))

  await auth.authStateReady()
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user
  await set(ref(getDatabase(app), 'visits/' + user.uid + '/' + id), data)
}
