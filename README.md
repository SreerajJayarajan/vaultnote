# VaultNote

Offline-first private notes and tasks for the web. Built with React, TypeScript, Vite, IndexedDB and the Web Crypto API.

## Features
- Local-first notes and tasks stored in IndexedDB
- Works offline after the app shell has been cached
- Search, pin, edit and delete notes
- Create, complete and delete tasks
- AES-256-GCM encryption helper with PBKDF2 key derivation
- Responsive installable PWA

## Run

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Security and sync status

The app stores working data locally. Encryption utilities are included for client-side encryption. Cloud authentication, encrypted restore, conflict resolution and production multi-device synchronisation are not yet implemented. Do not treat this initial release as a security-audited vault or store highly sensitive data in it. Keep your device protected and back up your data.

## Stack
React, TypeScript, Vite, idb, Web Crypto API.

MIT License.
