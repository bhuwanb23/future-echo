# Stage 2 — Experience Architecture

**Status:** ⚠️ Documents and demo complete; the app implements the flow but not the guarantees.

## Exists

- `2.1`–`2.11`, with 2.11 as the tie-breaker (16 screens, five inputs, ending chapter, archetype list)
- `demo/engine/experience.js` — `SCREEN_ORDER`, `CHAPTERS`, budgets, guards, `auditEmotions()`, `auditFlow()`
- App flow: ten scenes wired in `components/narrative/experience-orchestrator.tsx`
- App state: eleven Zustand stores, autosave/restore in `lib/autosave.ts`

## Missing work

- [ ] **P0 · M — Make the full flow reachable.** Promise → Capsule → Finale cannot be entered (see Stage 7 blocker). Until fixed, 2.1's flow, the budget table and the ending chapter are theoretical in the product.
- [ ] **P1 · M — Return visit / replay (2.9).** The app writes `future-echo-capsule` and `future-echo-letter` but never reads them for a return experience. There is no visit counter, no "Welcome back", no countdown, no sealed-promise view. `scenes/promise/capsule-loader.ts` is dead. The demo already implements the return state; port it.
- [ ] **P1 · S — State guards (2.6).** `stores/experience-store.ts` is a bare `currentScene` string with an unguarded `setScene`. Any scene can jump anywhere; there is no reset, no legitimate-transition map, no history. Mirror the demo's guards and fail closed.
- [ ] **P2 · S — Judge-cut budget.** 2.11 defines 480 s judge cut vs 815 s full. Nothing enforces or measures it; the Echo alone runs 11 turns × 6 s. Implement a pacing config and report the measured duration per run.
- [ ] **P2 · S — Flow/emotion audits in the app.** `auditEmotions()` and `auditFlow()` exist only in the demo test suite, so the app can drift from 2.3's no-two-same-adjacent-emotions rule unnoticed.
- [ ] **P2 · S — Scene transition contract.** 2.1/5.2 specify `exit → preload → mount → enter`. The app relies on `AnimatePresence mode="wait"` plus per-scene effects; document the actual contract or port the demo's.

## Definition of done

Every documented flow is reachable end to end and click-verified, return visit works from a saved capsule, illegal transitions are impossible, and pacing is measured.

## Source docs

`04-production-planning/stage-2-experience-architecture/` (2.1–2.11).
