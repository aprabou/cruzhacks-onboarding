# CruzHacks Onboarding Challenge

A **small practice repo** for future CruzHacks engineering maintainers.

It mirrors the live stack (React + TypeScript + Vite + Tailwind + Firebase Auth /
Firestore / Cloud Functions + TanStack Query) without the full portal.

> This is not production. Use Firebase **emulators** only.

## What you'll build

A tiny **hackathon ideas board**:

1. About page (frontend routing + Tailwind)
2. Email/password auth (Firebase Auth)
3. `createIdea` Cloud Function (backend)
4. Call that function from the React app (frontend ↔ backend)
5. *(Stretch)* Tighten Firestore security rules

## Quick start

### Prerequisites

- Node **18+** ([nvm](https://github.com/nvm-sh/nvm) recommended)
- Java 11+ (required by Firebase emulators)

### Install

```bash
git clone https://github.com/aprabou/cruzhacks-onboarding.git
cd cruzhacks-onboarding
npm install
npm run install:all
```

### Run (two terminals)

**Terminal 1 — emulators (Auth, Firestore, Functions)**

```bash
npm run emulators:fresh
```

Open the Emulator UI: http://localhost:4000

**Terminal 2 — frontend**

```bash
npm run dev:web
```

Open the app: http://localhost:5173

## Challenge guide

See **[CHALLENGE.md](./CHALLENGE.md)** for tasks and acceptance criteria.

AI tools are welcome, but don't ask them to complete the whole challenge for
you. This is a short walkthrough, and working through each step yourself will
help you understand the stack.

Learning links: **[RESOURCES.md](./RESOURCES.md)**

## How this maps to CruzHacks

| This repo | Live CruzHacks |
|-----------|----------------|
| `web/` | Website (Vite React app) |
| `functions/` | Cloud Functions backend |
| `web/src/utils/api.ts` | `src/utils/apis/cloudFunctions.ts` |
| `web/src/utils/firebase.ts` | `src/utils/firebaseapp.ts` |
| Emulator ports 9099 / 8080 / 5001 | Same emulator layout in the website `firebase.json` |

## Scripts

| Command | What it does |
|---------|----------------|
| `npm run install:all` | Install `web/` + `functions/` deps |
| `npm run emulators:fresh` | Build functions + start emulators |
| `npm run emulators` | Same, and persist emulator data |
| `npm run dev:web` | Vite dev server |
| `npm run build:functions` | Compile Cloud Functions TypeScript |
