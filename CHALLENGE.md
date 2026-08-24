# Challenge tasks

Work in order. Each task has **acceptance criteria** — when those pass, move on.

Hints point at files, not full answers.

AI tools are welcome, but use them as a learning aid rather than asking them to
complete the entire challenge. We highly recommend walking through each task
yourself—the challenge is short, and understanding each step will be much more
useful when working on the real CruzHacks codebase.

---

## Challenge 0 — Setup

1. Clone the repo and run `npm install` then `npm run install:all`
2. Start emulators (`npm run emulators:fresh`) and the web app (`npm run dev:web`)
3. Confirm Emulator UI at http://localhost:4000 and app at http://localhost:5173

**Done when:** both UIs load without errors.

---

## Challenge 1 — About page (frontend)

**File:** `web/src/pages/AboutPage.tsx`

Replace the placeholder with a real page:

- A clear title
- 1–2 short sentences about what this onboarding repo is
- Tailwind styling using theme colors (`ink`, `tide`, `coral`, `foam`)

The `/about` route is already wired in `App.tsx`.

**Done when:** visiting `/about` shows your page (no TODO placeholder).

---

## Challenge 2 — Auth (frontend)

**File:** `web/src/context/AuthContext.tsx`

Implement `signUp`, `signIn`, and `logOut` using Firebase Auth:

- `createUserWithEmailAndPassword(auth, email, password)`
- `signInWithEmailAndPassword(auth, email, password)`
- `signOut(auth)`

**Done when:** you can create an account, see your email in the header, and log out.

Tip: use the Auth tab in the Emulator UI to inspect users.

---

## Challenge 3 — createIdea (backend)

**File:** `functions/src/index.ts`

Complete the `createIdea` callable:

1. Validate `title` and `description` (already started)
2. Write a document to the `ideas` collection with `title`, `description`, `authorUid`, `createdAt`
3. Return `{ id: newDocId }`
4. Remove the `unimplemented` throw

After editing, **rebuild / restart emulators** so Functions picks up changes:

```bash
npm run emulators:fresh
```

**Done when:** calling the function (from challenge 4, or Emulator UI) creates a Firestore doc under `ideas`.

---

## Challenge 4 — Call the function (frontend)

**File:** `web/src/utils/api.ts`

Implement `createIdea` with `httpsCallable` from `firebase/functions`.

**Done when:** while signed in, submitting the form on the home page adds an idea to the list (React Query will refetch after submit).

---

## Challenge 5 — Security rules (stretch)

**File:** `firestore.rules`

Starter rules allow anyone to read/write. Tighten them, for example:

- `read`: any authenticated user (`request.auth != null`)
- `create`: authenticated, and `request.resource.data.authorUid == request.auth.uid`
- `update` / `delete`: only the author

Remember: Cloud Functions using the Admin SDK **bypass** rules. Client reads/writes do not.

Reload rules in the emulator after changes (restart or use the Emulator UI).

**Done when:** unauthenticated clients cannot write `ideas`, and you can explain why the function can still create docs.

---

## After you're done

1. Skim the real CruzHacks website + backend stack (links in [RESOURCES.md](./RESOURCES.md))
2. Open a practice PR on a fork of this repo describing what you learned
