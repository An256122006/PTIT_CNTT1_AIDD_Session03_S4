# ADV-k24 · AIDD Session 05 · Exercise 11

This submission sorts the 14 team notes, compares two ways to store durable conventions, and applies a small always-on `AGENTS.md` plus focused Antigravity rules to `starter-booking-app/`.

## Files

- `analysis.md`: one-place classification for every note, the old color conflict, and the structure comparison.
- `starter-booking-app/AGENTS.md`: project stack, API port, and response language.
- `starter-booking-app/.agents/rules/`: UI and booking-integrity rules scoped to matching source files.
- `handoff.md`: status and verification step for rescheduling when a new time overlaps another booking.
- `ai-log.md`: task prompt, correction found, and checks.

## Run the app

Open `starter-booking-app/` in two terminals:

```powershell
npm ci
npm run server
```

In the second terminal:

```powershell
npm run dev
```

The UI uses port 5190 and the API uses port 5191.
