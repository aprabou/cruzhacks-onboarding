# Maintainer notes

For CruzHacks eng leads updating this onboarding repo.

## Purpose

Give new members a **2–4 hour** path through the same tools as the live site, without drowning them in portal/admin complexity.

## When to update

- Major stack shifts on the live site (e.g. React Query → something else, Functions v1 → v2 API changes)
- Emulator / Node version requirements change
- Real repo links in README / RESOURCES go stale

## How the challenge is structured

- **`main`**: incomplete starter with `TODO(challenge-N)` markers
- **`solution/`**: copy-paste reference for the TODO files only (not a second app)
- Keep tasks ordered: UI → Auth → Functions → client call → rules

## Do not add

- Full application portal, roles, Mailchimp, QR check-in, admin exports
- Real production Firebase project credentials
- Mandatory deploy steps for trainees

## Reviewing practice PRs

Look for:

1. Challenges 1–4 acceptance criteria met
2. Emulators still run (`npm run emulators:fresh`)
3. No secrets committed
4. Stretch rules (challenge 5) are correct *and* understood

## Suggested org path later

This repo can live under a personal account first (`aprabou`), then move/transfer to the CruzHacks GitHub org when ready.
