<div align="center">

# VaultNote

### Your notes. Your tasks. Your keys.

**A calm, offline-first workspace with client-side encrypted cloud backup.**

[![License: MIT](https://img.shields.io/badge/License-MIT-b9f17e?style=flat-square&labelColor=171d18)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Sync-Supabase-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)

</div>

---

VaultNote is a local-first notes and tasks app. Working data is stored in IndexedDB so the core experience remains available offline. Supabase is the optional account and encrypted snapshot transport: content should be encrypted in the browser before it is sent to the database.

## Highlights

- **Local-first:** notes and tasks are saved in IndexedDB.
- **Offline-ready:** installable PWA shell with a service worker.
- **Encryption primitives:** AES-256-GCM and PBKDF2 through the Web Crypto API.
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

## Security model and current limitations

The encryption helpers derive a non-exportable AES-256-GCM key from a user-held passphrase using PBKDF2-HMAC-SHA-256 (600,000 iterations). AES-GCM requires a fresh unique 96-bit IV for every encryption. The plaintext passphrase and derived key must never be sent to Supabase.

**Supabase is scaffolded, not a finished sync feature yet.** The SQL schema and environment configuration are provided as integration foundations. Complete and test account authentication, encrypted upload, encrypted restore and multi-device behaviour before relying on cloud sync. The project has not undergone an independent security audit. The current planned model is an encrypted snapshot, not real-time merge or collaborative editing. Keep a separate backup.

## Project structure

```
src/
  lib/crypto.ts       # Web Crypto encryption helpers
  lib/db.ts           # IndexedDB persistence
  App.tsx             # Notes and tasks UI
  main.tsx            # Application entry point
  style.css           # Responsive dark interface
public/
  manifest.webmanifest
  sw.js
supabase/
  schema.sql          # RLS-protected encrypted snapshot table
```

## Roadmap

- [x] Local notes and task storage
- [x] Responsive PWA shell
- [x] AES-GCM / PBKDF2 encryption primitives
- [x] Supabase schema with per-user Row Level Security
- [ ] Complete in-app Supabase account and encrypted sync workflow
- [ ] Conflict resolution and sync history
- [ ] Automated tests and independent security review

## License

Distributed under the [MIT License](LICENSE).
