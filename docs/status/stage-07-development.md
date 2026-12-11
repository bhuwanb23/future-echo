# Stage 7 — Development

**Status:** ⚠️ All eleven scenes are written and the app builds; the last three are now reachable (S7-1 closed in Phase 2), and the app has 22 tests. Remaining: fuller app test coverage, dead-shim cleanup is done, navigation unification and telemetry are open.

## Exists

- `future-echo/` — Next.js 16 app, ~5,400 LOC, scenes for opening, observatory, reflection, constellation, fracture, future, waiting room, echo, letter, promise, finale
- Deterministic engines in `src/modules/`
- Experience architecture (`src/experience/flow.ts`): guarded fail-closed navigation, legal-transition map, entry guards, flow/emotion audits, pacing budgets
- 22 app tests (`npm test`: 11 narrative + 11 flow), wired into CI
- Build, typecheck and lint pass (verified: `next typegen && tsc --noEmit`, `eslint --max-warnings=0`, `next build`)
- CI (added this session): typegen → typecheck → lint → build

## Missing work

- [x] **P0 · S — Wire the real Promise scene, delete the placeholder.** Done in Phase 2 (with Stage 2): the orchestrator imports the real `promise-scene.tsx`; `PromiseScene.tsx` and `capsule-loader.ts` are deleted (zero importers, verified by grep). Promise → Capsule → Finale verified in a browser (see `2.12-stage-2-completion.md`).
- [~] **P0 · M — Automated tests for the app.** 22 tests now exist and run in CI (11 narrative + 11 flow/guard). Still missing: scene/store/UI tests (reflection flow, letter/promise scene logic, identity derivation). Continue under Stage 10.
- [x] **P1 · S — Delete remaining dead shims.** Done (Phase 2, zero importers verified by grep): `scenes/letter/letter-generator.ts`, `scenes/letter/letter-evaluator.ts`, `scenes/promise/capsule-loader.ts`, `scenes/future/FutureScene.tsx` (+ empty dir) deleted.
- [ ] **P2 · S — Folder contract.** 7.2 specifies `prompts/`, `shaders/`, `assets/`; none exist. Add them when first used, and amend 7.2 so the folder list matches reality.
- [x] **P2 · S — One navigation contract.** Done in Phase 2: all navigation goes through the guarded `setScene` in the experience store (`checkTransition` + entry guards); timers and buttons alike are refused by the same fail-closed check.
- [ ] **P2 · S — Error telemetry.** `experience-error-boundary.tsx` catches and shows a recovery message; nothing is logged or reported. At minimum write failures to `localStorage` for support.

## Definition of done

A browser-verified walkthrough of all thirteen steps (opening → finale) on the real scenes, a green app test suite in CI, and no unreferenced modules. The promise→finale segment is browser-verified; the full first-journey walk remains (Stage 10). App suite is green in CI (22 tests); no unreferenced scene modules remain.

## Source docs

`06-development/stage-7-engineering-execution/` (7.1–7.13), `future-echo/README.md`.
