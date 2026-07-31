# Resources

Short, stack-mapped links. Prefer these over random tutorials.

## Core stack

| Topic | Link |
|-------|------|
| React (docs) | https://react.dev/learn |
| TypeScript handbook | https://www.typescriptlang.org/docs/handbook/intro.html |
| Vite | https://vite.dev/guide/ |
| Tailwind CSS | https://tailwindcss.com/docs/utility-first |
| React Router | https://reactrouter.com/en/main/start/tutorial |
| TanStack Query | https://tanstack.com/query/latest/docs/framework/react/overview |

## Firebase (what CruzHacks actually uses)

| Topic | Link |
|-------|------|
| Auth — email/password | https://firebase.google.com/docs/auth/web/password-auth |
| Firestore — get/add data | https://firebase.google.com/docs/firestore/quickstart |
| Cloud Functions — callable | https://firebase.google.com/docs/functions/callable |
| Security rules | https://firebase.google.com/docs/firestore/security/get-started |
| Emulator suite | https://firebase.google.com/docs/emulator-suite |

## CruzHacks live code (read after the challenge)

- Website patterns: `src/utils/firebaseapp.ts`, `src/utils/apis/cloudFunctions.ts`, hooks under `src/hooks/`
- Backend: [CruzHacks 2024 backend](https://github.com/CruzHacks/cruzhacks-2024-backend) (Cloud Functions + rules)

## Local tips

- **Java required** for Firestore/Auth emulators
- Functions code changes need a **rebuild** (`npm run build:functions` or restart `emulators:fresh`)
- Emulator UI (`:4000`) is the fastest way to confirm Auth users and Firestore docs
- Demo Firebase config in `web/.env` is intentional — emulators do not need a real project

## Mental model

```
Browser (React)
  ├─ Auth SDK ──────────► Auth Emulator
  ├─ Firestore SDK ─────► Firestore Emulator  (list ideas)
  └─ Functions SDK ─────► Functions Emulator  (createIdea)
                              └─ Admin SDK ─► Firestore (bypass rules)
```
