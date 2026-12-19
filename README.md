<div align="center">

# VaultNote

### Your notes. Your tasks. Your keys.

**A calm, offline-first workspace with client-side encrypted cloud backup.**

[![Build](https://img.shields.io/github/actions/workflow/status/SreerajJayarajan/vaultnote/ci.yml?branch=main&style=flat-square&label=build)](https://github.com/SreerajJayarajan/vaultnote/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-b9f17e?style=flat-square&labelColor=171d18)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Sync-Supabase-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)

</div>

---

VaultNote is a local-first notes and tasks app. Working data is stored in IndexedDB so the core experience remains available offline. Supabase provides an optional authentication and encrypted-snapshot backend. The sync helpers encrypt content in the browser before sending it to the database.

## Highlights

- **Local-first:** notes and tasks are saved in IndexedDB.
- **Offline-ready:** installable PWA shell with a service worker.
- **Client-side encryption:** AES-256-GCM with PBKDF2 key derivation.
- **Supabase foundation:** email/password auth helpers and per-user encrypted snapshot upload/restore functions.
- **Useful basics:** create, edit, search, pin and delete notes; create, edit, complete and delete tasks.
- **Responsive:** desktop and mobile layouts.
- **Open source:** MIT licensed.

## Stack

| Layer | Technology |
| --- | --- |
| UI | React 18, TypeScript, Lucide |
| Build | Vite |
| Local database | IndexedDB via idb |
| Encryption | Web Crypto API, AES-256-GCM, PBKDF2 |
| Auth and encrypted snapshot transport | Supabase |
| Offline app shell | PWA manifest and service worker |

## Quick start

```bash
git clone https://github.com/SreerajJayarajan/vaultnote.git
cd vaultnote
npm install
cp .env.example .env.local
npm run dev
```

Create a production build with `npm run typecheck && npm run build`.

## Supabase setup

1. Create a Supabase project.
2. In **Project Settings → API**, copy the Project URL and anon/publishable key into `.env.local`.
3. Open the Supabase SQL Editor and run [`supabase/schema.sql`](supabase/schema.sql).
4. Enable email/password authentication in Supabase Auth.
5. Use localhost or HTTPS (Web Crypto requires a secure context).

Environment variables:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Never put a Supabase service-role key in a browser app. The anon/publishable key is designed for client use when Row Level Security is enabled.

## Encryption and sync

The sync module in `src/lib/sync.ts` exposes sign-up, sign-in, sign-out, encrypted snapshot upload and encrypted snapshot restore helpers. The encryption passphrase is separate from the Supabase account password. The app derives an AES-256-GCM key using PBKDF2-HMAC-SHA-256 (600,000 iterations); the plaintext passphrase and derived key are not sent to Supabase. The database stores the salt, IV and ciphertext, protected by per-user Row Level Security.

**Current limitation:** these Supabase helpers are not yet connected to a sync screen in the React interface. Sync is manual snapshot upload/restore, not automatic background sync, real-time merge or conflict-free collaboration. Pulling a snapshot replaces the local notes and tasks after successful decryption. Review and test the full flow before relying on it for important data. This project has not undergone an independent security audit; keep a separate backup.

## Project structure

```
src/
  lib/
    crypto.ts       # Web Crypto encryption helpers
    db.ts           # IndexedDB persistence and restore
    supabase.ts     # Supabase client configuration
    sync.ts         # Auth and encrypted snapshot helpers
  App.tsx           # Notes and tasks UI
  main.tsx          # Application entry point
  style.css         # Responsive dark interface
public/
  manifest.webmanifest
  sw.js
supabase/
  schema.sql        # RLS-protected encrypted snapshot table
```

## Roadmap

- [x] Local notes and task storage
- [x] Responsive PWA shell
- [x] AES-GCM / PBKDF2 encryption primitives
- [x] Supabase client and auth/snapshot helper layer
- [x] Supabase table with per-user Row Level Security
- [ ] In-app Supabase account and sync screen
- [ ] Automatic sync and conflict resolution
- [ ] Automated tests and independent security review

## License

Distributed under the [MIT License](LICENSE).
