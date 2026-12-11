# Stage 9 — Judge Experience Engineering

**Status:** ⚠️ The written package is strong. The visual assets are thin and partly stale.

## Exists

- `future-echo/docs/JUDGE_SCRIPT.md`, `DEVPOST_SUBMISSION.md`, `DEMO_VIDEO_SCRIPT.md`, `PRESENTATION_DECK.md`, `STAGE_10_JUDGE_STRATEGY.md`
- Seven screenshots in `future-echo/public/screenshots/` (duplicates removed this session)

## Missing work

- [ ] **P0 · M — Record the demo video.** Only a script exists. Master plan 11.2 asks for 60–120 s. This is the single most-referenced artifact in every submission template and it cannot be produced honestly until the Promise/capsule flow is reachable (Stage 7) — record after that fix.
- [ ] **P1 · S — Re-capture screenshots from the current build.** The existing PNGs are named `sprint-8.x` and include promise-star and letter frames that may not match the current code (the shipped Promise scene is currently the placeholder). Capture from the fixed build at a consistent viewport, then update `DEVPOST_SUBMISSION.md`'s screenshot list.
- [ ] **P1 · S — Cover image and social card.** No OG image or cover asset exists; `layout.tsx` sets title and description only. Add `opengraph-image` and a 1200×630 cover for the Devpost header.
- [ ] **P1 · M — Demo jump and pacing affordances (J1–J3 from the Stage 0 audit).** A `?demo=1&scene=<name>` deep link that seeds the canonical profile, a Waiting Room skip, and per-line Echo advancement. Without them a live 30-second demo is not viable (26.7 s of unavoidable time leaves 3.3 s of slack) and a 2-minute run works only as a demo-mode speedrun with no narration (`0.5-judge-journey-audit.md` §2–3, §6).
- [ ] **P2 · S — Timed judge paths.** 30 s / 2 min / 5 min walkthroughs with exact screens per beat (shared with Stage 0). The judge strategy names the moments; it does not time them.
- [ ] **P2 · S — Accessibility of the demo path.** The judge flow should work keyboard-only and without sound, since judges often click through muted.

## Definition of done

A recorded video, a fresh screenshot set from the shipped build, an OG/cover image, and three timed paths that a stranger can follow.

## Source docs

Master plan Stages 9 and 11, `future-echo/docs/STAGE_10_JUDGE_STRATEGY.md`.
