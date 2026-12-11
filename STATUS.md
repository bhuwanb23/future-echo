# Future Echo — Project Status vs. Build Plan

_Updated: 11 December 2026, by direct audit (not by reading the older completion docs at face value). Phase 2 (Stage 2 experience architecture) closed the same day; see `docs/04-production-planning/stage-2-experience-architecture/2.12-stage-2-completion.md`._
_This file is the one to trust where it disagrees with Stage 9–12 docs inside `future-echo/docs/`._

> The work queue lives in [`docs/status/`](docs/status/README.md): one file per stage, with each stage's missing work as checkboxes. This file is the snapshot; that folder is the backlog.

## What this repo actually is

Three layers, only one of which is the product:

| Path | What it is | Status |
|---|---|---|
| `docs/` | 105-file planning corpus: discovery → narrative Bibles → Stages 0–7 architecture/intelligence docs + phase status backlog | Written and internally cross-checked (contradiction passes exist). Planning, not code. |
| `demo/` | Framework-free vanilla-JS prototype ("throwaway-but-arguable" per its README) | **Working and tested: 118/118 unit tests pass.** The most rigorously tested code in the repo. |
| `future-echo/` | The real product: Next.js 16 + React 19 + TypeScript + Tailwind 4, ~5,400 LOC in `src/` | **Builds, typechecks, lints clean, 22 tests pass** (11 narrative + 11 flow). No scene/UI tests yet. |

The experience: Opening → Observatory → Reflection (5 inputs: dream, fear, path, habit, age) → Constellation → Fracture → Future selection (Familiar / Brave / Waiting) → Waiting Room (Lost Futures) → Echo (future-self dialogue) → Letter → Promise → Time Capsule → Finale → Return visit. All eleven scenes exist and are lazy-loaded through `experience-orchestrator.tsx` behind an error boundary, with localStorage autosave/restore, a `NEXT_PUBLIC_DEMO_MODE` seeded-profile mode, procedural WebAudio scene themes, and reduced-motion + print styles. Navigation is fail-closed (`src/experience/flow.ts`): every `setScene` consults the legal-transition map and entry guards, and a sealed capsule lands a returning user on the return-visit scene instead of replaying the flow.

## Verification performed for this audit

- `future-echo`: `npm install`, then `next build` ✓ (`/` and `/_not-found`, static), `eslint src --max-warnings=0` ✓, `tsc --noEmit` ✓ **after** build-generated `.next/types` exist. On a fresh clone `tsc` fails on `LayoutProps` in `src/app/layout.tsx` until `next typegen` (or a build) has run — CI now runs typegen first. This is a Next 16 route-types quirk, not a code defect, but it means the old "typecheck passes" claim only held on a tree that had already been built.
- `future-echo`: `npm test` → **22 tests pass** (11 narrative: 630 letter variants, 630 Echo permutations, voice bans, timing, demo-snapshot parity; 11 flow: budgets 780/815/480, audits, transition map, fail-closed guards, resume derivation, return-visit model, pacing).
- `demo`: `node --test engine/*.test.mjs scripts/scene-engine.test.mjs plan/*.test.mjs system/*.test.mjs screens/*.test.mjs` → **118 passed, 0 failed** (115 original + 3 narrative-parity tests).
- Browser (production build, CDP-driven real clicks): fresh load lands on Opening; a seeded sealed capsule lands on the return visit (Visit 2 · Progress, sealed promise, 29-day countdown); “Read the ending” reaches the finale; “Begin again” clears the capsule and returns to Opening while preserving the visit count; Opening “Continue” reaches the Observatory. The full first-journey walk (reflection → letter → promise) was not driven through the browser; its guards/audits are unit-tested.
- Not done: no screenshot re-capture, no audio listened to, no mobile/device pass, no Lighthouse run. Scene claims not listed above are from code inspection + successful production build + unit tests, not visual QA.

## Stage-by-stage: plan vs. reality (Master Execution Plan, Stages 0–12)

| Stage | Plan | Reality | Verdict |
|---|---|---|---|
| 0 Validation & scope lock | Contradiction review, scope lock, judge-journey audit | Done in `docs/04-production-planning/stage-0-validation/`; Tier A–D scope is explicit and the app matches Tier A closely | ✅ Done |
| 1 Narrative production | Screenplay, Echo dialogue engine, letter system, copy system | Screenplay parts 1–6 + dialogue/letter/copy docs written. The app now has a canonical store (`src/content/`), a nine-turn Echo that quotes the dream, eight-block letters (405–437 words across 630 validated variants), centralized copy/timing, and a generated `demo/data/canonical-content.json`. Demo runtime remains frozen; its tests enforce parity. | ✅ Done — close-out in `stage-1-narrative-production/1.0-stage-1-completion.md` |
| 2 Experience architecture | Flow, IA, emotion, personalization, AI, state, data, failure, replay | Fully documented (2.1–2.11). Demo engine implements it faithfully. App now implements it too: fixed scene order + chapters/emotions/budgets (`src/experience/flow.ts`), fail-closed guards and legal-transition map in the store, flow/emotion audits enforced by app tests, judge-cut pacing measured per run, and the 2.9 return visit (`ReturnScene`) driven by the sealed capsule. | ✅ Done — close-out in `2.12-stage-2-completion.md`; full first-journey browser walk tracked under Stage 10 |
| 3 Visual design system | Art direction, design system, illustration, motion bible | Documented (3.1–3.5); demo `system/` encodes tokens as tested code. App has its own Tailwind theme in `globals.css` — parallel token system, not shared with demo FEDS tokens | ✅ Docs + demo; ⚠️ app tokens diverge |
| 4 UX / screen design | Wireframes → hi-fi screens → prototype | Documented (4.1–4.4); demo `screens/` registry (17 screens) + frames s00–s14 are the prototype. Hi-fi screens are HTML frames, not Figma | ✅ As prototype; demo explicitly not the product |
| 5 Technical architecture | System, scene engine, state, AI orchestration, prompts, persistence, performance, security, analytics, deployment | 5.1–5.11 written. Demo closed 5.2/5.7/5.8/5.9 in prototype form (per 5.12). App: Zustand stores (11 files, plan said 4 — it grew), scene orchestrator (not the demo's guaranteed-order scene engine), localStorage persistence, particle budget, analytics store wired into Echo/Letter/Promise. **No deployment has ever been run; no live URL anywhere in the repo** | ⚠️ Partial — architecture exists, deployment simply not done |
| 6 AI intelligence | Prompt architecture, 7 engines, guardrails, evaluation, fallback | 6.1–6.13 written; demo implements contracts, 5-score evaluation, 7-category guardrails, 3-level fallback — **and tests them**. The Next app ported the letter evaluator (single issue-list, shown as "Quality check:" text in the UI) but **did not port the guardrail library, the banned-content audit, or the evaluation rubric**, and the app's fallback modules (`modules/fallback/`) were never imported by anything | ⚠️ Biggest real gap: the safety/quality layer that exists in demo is absent or thinner in the shipped app |
| 7 Development | Foundation, chapters 1–7, personalization engine, time capsule | Sprint commits 8.2–8.12 built all scenes in `future-echo/`. Personalization is **deterministic authored templates, not a model call** — there is no provider, no API route, no key handling anywhere (the only env var is `NEXT_PUBLIC_DEMO_MODE`). This matches the demo-stage decision ("the authored engines are the adapter"), but judges will ask and the submission docs should say it plainly | ✅ Built as deterministic narrative engine; ❌ no LLM provider (by design so far, must be owned in the pitch) |
| 8 Polish | Visual, motion, sound polish | Sprint 8.10–8.12: procedural WebAudio themes per scene (oscillator-based, no audio files ship), transitions, particle budget, reduced-motion CSS. Note: `howler` is a dependency but unused; audio is raw WebAudio | ✅ Done to prototype-polish level |
| 9 Judge experience | Demo story, screenshots, submission storytelling | `docs/` submission package exists: Devpost copy, judge script, demo video script, deck outline, 7 screenshots. **No video file exists** — script only. Screenshots are PNGs in `public/screenshots/` (were duplicated byte-identical under `assets/submission/`; duplicates removed in this pass) | ⚠️ Docs done; video not produced |
| 10 Evaluation & testing | Emotional, UX, performance testing | `STAGE_9_QA_REPORT.md` (note: file named Stage 9, folder structure calls QA Stage 10 in the master plan — naming drift) claims functional/AI-red-team/emotional/UX/performance passes. The app now has **11 narrative tests** (`npm test`, wired into CI), but **zero scene/store/UI tests**; the demo has 118. No user-testing evidence (no sessions, quotes, or metrics) exists in-repo | ❌ Mostly untested app; demo well tested; no external user evidence |
| 11 Submission package | Devpost submission, video, documentation | Devpost text + docs ready in `future-echo/docs/`. **No `v1.0.0` git tag exists** despite a commit message claiming one, and there is no deployed URL to put on a submission | ⚠️ Package written; submission not actually submitted from this repo |
| 12 Release gate | Red team, judge simulation, ship | Claimed complete in commit `9ad804a`. Reality: build is green today (verified), but no tag, no deploy, no recorded judge-simulation notes | ⚠️ "Release-ready" = builds clean locally. Not shipped anywhere |

### Scope-lock Tier check (Stage 0.3)

- **Tier A (must exist):** All nine present in the app — Observatory, Identity Capture (exactly 5 inputs), Constellation, Fracture, Three Futures, Echo, Letter, Promise, Time Capsule (local only).
- **Tier B (jury-wow):** Dynamic future rooms — partial (per-future accent colour/glow on selection cards; not distinct environments). Echo voice narration — **absent** (no TTS/speech anywhere). Adaptive visual metaphors by fear — not wired (Waiting Room atmosphere reacts to silence phase, not to the user's fear type). Letter reveal animation — present (Framer Motion reveal in `LetterRenderer`). Return journey — **present in app** (Phase 2: sealed-capsule resume to `ReturnScene`, visit counter, countdown).
- **Tier C:** Face aging, voice cloning, multi-year travel, social sharing — correctly cut; none attempted. No share affordance exists (Tier C, fine).
- **Tier D (hard cuts):** Respected — no chat UI, no productivity features, no predictions, no personality-test framing. Promise validation exists (`promise-evaluator` + Zod reflection validation).

## Known gaps, ranked by what a judge/reviewer hits first

1. **No live URL.** The repo has never been deployed (Stage 5.10/12 claim otherwise). Everything else is secondary to a judge being unable to open it.
2. **No "AI" provider.** Fine as a design choice (deterministic engines, Stage 6.12 fallback-*is*-the-demo), but the app silently dropped the demo's guardrails/evaluation parity, and the fallback library in `modules/fallback/` was dead code. Either wire the guardrails into the app or state clearly that generation is fully authored.
3. **Product app still has only two test suites.** The 11 narrative tests cover content, letters, Echo, timing and snapshot parity, and the 11 Phase 2 flow tests cover budgets, audits, guards, resume derivation and pacing; scenes, stores (beyond the flow layer) and identity/promise UI logic remain untested. The 118 demo tests test a different codebase. A reviewer still cannot distinguish "tested" from "compiles" for most of the app's UI.
4. **No release tag, no video.** Submission package is text-complete, artifact-incomplete.
5. **Duplicated truth, partly resolved:** narrative copy now has one canonical store (`future-echo/src/content/`), exported to `demo/data/canonical-content.json`; the frozen demo engine still reads its own data, but parity tests catch rule drift. Design tokens remain duplicated (FEDS vs Tailwind theme).
6. **Shipped dead weight (now removed):** stub `AudioManager` shadow (`audio/manager.ts` vs the real `audio-manager.ts`), unused re-export shims, unused `types/scene.ts`, orphaned `dialogue-library.ts`, 6 unused deps (`lenis`, `howler`, `@react-three/drei`, `@gsap/react`, `nanoid`, `clsx` — note: `three`/`@react-three/fiber`/`gsap`/`zod` *are* used), create-next-app SVG leftovers, byte-identical duplicate screenshots, empty `docs/README.md`, and a README that linked to `docs/architecture.md` (wrong case/path) and a nonexistent `.env.example`.
7. **Naming drift:** master plan QA = Stage 10, app doc file says Stage 9; app docs reference stages 8.x–12 that don't map 1:1 onto the master plan's 0–12. Harmless but confusing.

## What was changed in the 11 Dec 2026 repo upgrade

- Root `README.md`, `LICENSE` (MIT, matches `future-echo/LICENSE`), `.gitignore`, `.editorconfig` — the repo root previously had none of these, so GitHub rendered no README/license and `.freebuff` state sat next to source.
- `STATUS.md` (this file) at root; `docs/README.md` now indexes the planning corpus instead of being empty.
- `.github/workflows/ci.yml`: demo unit tests + app install → `next typegen` → typecheck → lint → build, on Node 20.
- `future-echo/.env.example` (only real var: `NEXT_PUBLIC_DEMO_MODE`), `typecheck` npm script, README link/setup fixes.
- Removed dead stubs/shims/orphans, unused dependencies (lockfile regenerated), leftover template SVGs, and duplicate screenshots. **No product behaviour was changed** — deletions were zero-importer files only, verified by grep before removal and by a clean build after.
- Added `future-echo/AGENTS.md` note is untouched (next-generated; keeping it is correct per its own instructions).

### Phase 1 — narrative production (same day)

- `future-echo/src/content/` is the canonical narrative store: voice rules, quote helper, nine Echo turns, eight letter blocks, interface copy, Waiting Room fixtures, timing.
- Echo rebuilt to nine turns that quote the dream; deterministic ids; runtime states follow each turn's stage instead of index math.
- Letter rebuilt to eight blocks, 405–437 words across 630 profile combinations, habit/fear-type personalization, no meta lines; the evaluator verifies the block that belongs to the actual profile.
- Scenes, motion and controllers consume `COPY`/`TIMING`; "journey" removed from user-facing copy; Echo CTA fixed to "Open The Letter".
- `npm test` (11 tests) + `npm run content:export` → `demo/data/canonical-content.json`; CI runs the suite; 3 demo parity tests added (demo now 118).
- Close-out record: `docs/04-production-planning/stage-1-narrative-production/1.0-stage-1-completion.md`.

### Phase 2 — experience architecture (same day)

- `future-echo/src/experience/flow.ts` is the app's single navigation contract: fixed scene order (11 scenes incl. `return`), ten chapters with the 2.11 budgets (780 s documented / 815 s full / 480 s judge cut), `LEGAL_TRANSITIONS` + `ENTRY_GUARDS` (fail-closed), `deriveScene` resume ladder, `buildRunReport` pacing. Flow/emotion audits run in the app test suite.
- The experience store is now guarded (returns `false` and leaves the scene unchanged on refusal), records history/dwell, and resumes on boot. A sealed capsule lands on the return visit; `clearJourney()` preserves the lifetime visit counter by design.
- The real Promise scene is wired (placeholder deleted — Stage 7 S7-1 closed); dead shims `letter-generator`, `letter-evaluator`, `capsule-loader`, `FutureScene` removed. Promise/finale holds moved to `content/timing.ts`.
- `npm test` → 22/22; demo suite 118/118; production build green. Browser-verified: fresh → Opening, sealed capsule → Return visit (sealed promise + countdown), Read the ending → Finale, Begin again → Opening (capsule cleared, visits preserved).
- Close-out record: `docs/04-production-planning/stage-2-experience-architecture/2.12-stage-2-completion.md`.

## Recommended next steps (in order)

1. Deploy `future-echo/` (Vercel or any static host — it's a single static route) and put the URL in the root README + Devpost draft. Tag `v1.0.0` for real this time.
2. Port `demo/engine/guardrails.js` + banned-content audit into the app letter/echo path, or delete the claim. Wire or delete `modules/fallback/` — dead safety code is worse than none.
3. Add the remaining minimal app test suite: scene/store/UI coverage (reflection flow end to end in a browser, letter/promise scene logic, identity/fear/becoming derivation in the app stores); the full first-journey walkthrough is still undone. `src/modules/*` is framework-free and testable today with `node --test` or Vitest.
4. ~~Pick one source of truth for copy~~ — done in Stage 1: `future-echo/src/content/` is canonical, `npm run content:export` updates the demo snapshot.
5. Record a 60–120s demo video (script already in `future-echo/docs/DEMO_VIDEO_SCRIPT.md`) and run one real user session; attach notes to Stage 10 instead of asserting emotional QA.
6. Decide on an actual model provider behind the Stage 6 prompt contracts (`demo/engine/prompts.js` already defines the schemas a model must return) — or pitch honestly as a deterministic narrative engine.
