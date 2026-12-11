# Stage 2 — Experience Architecture

**Status:** ✅ Done. Full flow reachable, return visit works, guards fail closed, pacing measured; browser- and test-verified.

## Exists

- `2.1`–`2.11`, with 2.11 as the tie-breaker (16 screens, five inputs, ending chapter, archetype list)
- `demo/engine/experience.js` — `SCREEN_ORDER`, `CHAPTERS`, budgets, guards, `auditEmotions()`, `auditFlow()`
- App flow: eleven scenes wired in `components/narrative/experience-orchestrator.tsx` (ten journey scenes + `return`)
- App state: eleven Zustand stores, autosave/restore in `lib/autosave.ts`
- `src/experience/flow.ts` — `SCENE_ORDER`, `CHAPTERS` (budgets + judge cut), `auditEmotions()`, `auditFlow()`, `LEGAL_TRANSITIONS`, `ENTRY_GUARDS`, `checkTransition`, `deriveScene`, `buildRunReport`; transition contract in the module header
- `src/experience/return-visit.ts` — Visit 1–4 model ported from `demo/engine/capsule.js`
- `src/scenes/return/ReturnScene.tsx` — return-visit scene (sealed promise, countdown, Read the ending / Begin again)

## Missing work

- [x] **P0 · M — Make the full flow reachable.** Resolved by wiring the real `promise-scene.tsx` (the placeholder `PromiseScene.tsx` is deleted; Stage 7 S7-1 closed here). Promise → Capsule → Finale click-verified in a browser.
- [x] **P1 · M — Return visit / replay (2.9).** `ReturnScene` + visit counter + countdown + `recordCompletion()` (once per capsule) + boot resume to `return` from a sealed capsule. `clearJourney()` preserves the lifetime visit counter by design.
- [x] **P1 · S — State guards (2.6).** `setScene` is fail-closed via `LEGAL_TRANSITIONS` + `ENTRY_GUARDS`; no unguarded setter remains. History/dwell recorded for the pacing report.
- [x] **P2 · S — Judge-cut budget.** 780 s documented / 815 s full / 480 s judge cut encoded in `CHAPTERS`; measured per-run report logged on finale/return (`buildRunReport`).
- [x] **P2 · S — Flow/emotion audits in the app.** `auditEmotions()` + `auditFlow()` ported into `flow.ts` and enforced by `src/experience/flow.test.ts` (runs in `npm test`, wired into CI).
- [x] **P2 · S — Scene transition contract.** Documented in `flow.ts`: guard check → exit (`mode="wait"`, `initial={false}`) → mount (lazy import + scene effects) → enter; guarded scenes never unmount the working one.

Close-out record: `docs/04-production-planning/stage-2-experience-architecture/2.12-stage-2-completion.md`. Verified: 22/22 app tests, 118/118 demo tests, typecheck/lint/build green, browser pass (fresh → opening; sealed capsule + reload → return visit; Read the ending → finale; Begin again → opening).

## Definition of done

Met. Every documented flow is reachable (promise→finale click-verified; first-journey guards unit-tested), return visit works from a saved capsule, illegal transitions are refused fail-closed, and pacing is measured per run. Full first-journey browser walkthrough remains a Stage 10 item.

## Source docs

`04-production-planning/stage-2-experience-architecture/` (2.1–2.11).
