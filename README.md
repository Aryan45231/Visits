# Visits

A field agent can log a shop visit without a signal, close the app and see it again later. The home screen shows today's visits in local time, newest first.

## Run

Use Node.js 24 and npm. From a fresh checkout, run

```sh
npm ci && npm start
```

Press **i** for an iOS simulator, **a** for Android or **w** for the browser. You can also scan the QR code with Expo Go for SDK 58.

Without configuration, **Demo mode** uses a second local store as a fake endpoint. Synced means that endpoint accepted the visit. No account or cloud setup is required.

## Try it offline

1. Open the app while connected. Switch the phone to airplane mode or set the browser Network panel to Offline.
2. Tap **Log visit**, enter a shop, choose an outcome and optionally add a note. Tap **Save visit**.
3. Check for **Pending sync**. Restore connectivity and watch it change to **Synced**.
4. Close and reopen the app. The visit should still appear once. A development build served by Metro needs access to the development server to load its JavaScript on a cold start.

## How it works

- The form writes each visit to AsyncStorage under its own UUID before returning to the list. A failed local save leaves the form open.
- The list reads from the device. It filters by local date for display but retries pending visits from every day.
- Sync runs on focus, on reconnect, when the app returns to the foreground and every 30 seconds while the list is open. A failed write stays pending. Tap **Retry** to try again sooner.
- Firebase writes to `visits/{uid}/{visitId}`. Replaying a write after a lost response replaces the same record. The local status changes only after acknowledgment.

## Optional Firebase setup

Create a Firebase web app, enable anonymous authentication and create a Realtime Database. Deploy the included rules to your own project with the Firebase CLI.

```sh
firebase deploy --only database --project YOUR_PROJECT_ID
cp .env.example .env.local
```

Fill in all three values from the web app configuration and restart Expo. Use only client configuration. The database rules restrict reads and writes to the signed-in user's path. Demo and Firebase records use separate local keys.

## Checks

```sh
npm test
npm run lint
npx tsc --noEmit
```

The tests cover retry after a lost response, independent uploads, skipping synced visits and the local midnight boundary.

## What I would change next

The phone is the source of truth. Clearing app data loses local history and the anonymous identity. For a field team, I would add agent sign-in and restore synced visits on a replacement phone. I would also move the pending queue to indexed SQLite queries as the history grows.
