// Firebase's common typings omit the helper exported by its React Native bundle.
import type { Persistence } from 'firebase/auth'
import type storage from '@react-native-async-storage/async-storage'

declare module 'firebase/auth' {
  function getReactNativePersistence(store: typeof storage): Persistence
}
