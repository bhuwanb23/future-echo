# Stage 10 — Evaluation & Testing

**Status:** ❌ Asserted, not evidenced. The QA report claims passes that have no artifact behind them in the product.

## Exists

- `future-echo/docs/STAGE_9_QA_REPORT.md` — functional, AI red-team, emotional, UX, a11y and performance claims
- Demo test suite: 118 tests (engine, scene engine, plan, design system, screens, narrative parity) — but it tests a different codebase
- Narrative suite in the product: 11 tests (`future-echo/src/content/content.test.ts`) covering letters, Echo, voice rules, timing and snapshot parity — scenes, stores and identity remain untested
- Build, typecheck and lint pass

## Missing work

- [ ] **P0 · M — One real user session, documented.** Emotional QA is the core claim of this project and there is no session, quote, observation or metric in the repo. Run one moderated session (5–10 minutes, think-aloud), record the transcript or notes, and attach it here. Where the experience fails, mark the scene.
- [ ] **P0 · M — Accessibility audit.** No axe/Lighthouse/pa11y run exists. Known risks from inspection: only the Reflection layout uses `<main>`; no skip link; focus is not moved or announced when a scene swaps; the Echo auto-advances every 6 s with no `aria-live`, no pause and no replay (WCAG 2.2.2 Pause/Stop/Hide risk). Run axe on every scene, fix, then re-run.
- [ ] **P1 · S — Performance measurement.** No FPS/LCP/INP numbers exist. Add Lighthouse mobile + desktop runs on the deployed URL, plus a frame-time sample during the Fracture, and record the device.
- [ ] **P1 · S — Completion and drop-off.** Analytics are local and in-memory, so completion rate cannot be computed even locally. Persist the funnel (started, reflection complete, future chosen, echo complete, letter read, promise kept) and report a number for the user sessions run.
- [ ] **P2 · S — Cross-browser/device matrix.** Verify Chrome, Firefox, Safari, iOS Safari and one Android device. No evidence exists for any of them.
- [ ] **P2 · S — Input abuse tests.** Empty, 1-character, 200-character, emoji-only, hostile and joke inputs through the full flow; assert the letter stays grammatical and the Echo stays in voice.

## Definition of done

A recorded user session with findings, an axe report with zero critical issues, measured performance on a named device, a completion number, and a browser matrix with dates.

## Source docs

Master plan Stage 10, `future-echo/docs/STAGE_9_QA_REPORT.md` (claims to verify).
