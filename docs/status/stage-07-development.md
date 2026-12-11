# Stage 7 — Development

**Status:** ⚠️ All ten scenes are written and the app builds, but the last three cannot be reached, and the app has no tests.

## Exists

- `future-echo/` — Next.js 16 app, ~5,400 LOC, scenes for opening, observatory, reflection, constellation, fracture, future, waiting room, echo, letter, promise, finale
- Deterministic engines in `src/modules/`
- Build, typecheck and lint pass (verified: `next typegen && tsc --noEmit`, `eslint --max-warnings=0`, `next build`)
- CI (added this session): typegen → typecheck → lint → build

## Missing work

- [ ] **P0 · S — Wire the real Promise scene, delete the placeholder.** `components/narrative/experience-orchestrator.tsx` imports `@/scenes/promise/PromiseScene`, which is a 24-line placeholder ("The promise phase begins here") that only navigates back to the opening. The real 228-line implementation is `scenes/promise/promise-scene.tsx` (suggestions, validation, star birth, capsule save, finale handoff) and is never rendered. The two files differ only by case (`PromiseScene.tsx` / `promise-scene.tsx`), which is fragile on case-insensitive filesystems. Fix: keep one file, correct the import, delete the other, verify Promise → Capsule → Finale in a browser.
- [ ] **P0 · M — Automated tests for the app.** Zero `.test.` files exist. `src/modules/*` is pure and testable today with `node --test` or Vitest. Start with: letter generation + evaluation, promise validation, identity/fear/becoming derivation, Echo dialogue shape, capsule save/load. Add the run to the existing CI job.
- [ ] **P1 · S — Delete remaining dead shims.** `scenes/letter/letter-generator.ts`, `scenes/letter/letter-evaluator.ts`, `scenes/promise/capsule-loader.ts` re-export modules with zero importers (verify, then delete).
- [ ] **P2 · S — Folder contract.** 7.2 specifies `prompts/`, `shaders/`, `assets/`; none exist. Add them when first used, and amend 7.2 so the folder list matches reality.
- [ ] **P2 · S — One navigation contract.** Some scenes call `setScene` from buttons, others auto-advance on timers (Echo), the Future scene gates on selection. Unify behind a small controller so navigation is testable and cannot skip a stage.
- [ ] **P2 · S — Error telemetry.** `experience-error-boundary.tsx` catches and shows a recovery message; nothing is logged or reported. At minimum write failures to `localStorage` for support.

## Definition of done

A browser-verified walkthrough of all thirteen steps (opening → finale) on the real scenes, a green app test suite in CI, and no unreferenced modules.

## Source docs

`06-development/stage-7-engineering-execution/` (7.1–7.13), `future-echo/README.md`.
