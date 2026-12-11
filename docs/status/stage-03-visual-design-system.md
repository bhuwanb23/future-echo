# Stage 3 — Visual Design System

**Status:** ⚠️ Two parallel systems. Demo is conformant and tested; the app is not derived from it.

## Exists

- `3.1`–`3.5`, with 3.5 as tie-breaker (radius floor, ink contrast, motion aliasing, hero beats)
- `demo/system/feds.js` — tokens as data, audits, six component builders
- `demo/system/system.test.mjs` — 27 tests including `tokens.css` parity and contrast measurement
- `demo/system/index.html` — living spec page
- App: Tailwind 4 theme in `src/app/globals.css` plus per-component utilities

## Missing work

- [ ] **P1 · L — Bring the app onto the token system.** Components use ad-hoc hexes and arbitrary utilities (`#FFD166`, `text-white/35`, inline gradients, `rounded-full`, one-off durations). `feds.js` is never imported by the product. Either export FEDS as CSS variables consumed by the app, or declare the app theme canonical and delete the conformance claims from the docs. Two sources of truth will keep diverging.
- [ ] **P1 · M — Resolve Material 4 (the Echo room).** 3.5 §7 leaves this open on purpose: the warm palette is local hexes, not tokens. "Stage 5 task: decide the room's palette properly, then promote it." Decide and promote it.
- [ ] **P2 · M — Motion tokens in the app.** Durations are per-component magic numbers (0.6 s, 1.2 s, 1.6 s, 2.8 s, 6 s). 3.5 §4 defines hero sequences as beat timelines (Fracture 14.3 s, Echo 11.2 s, letter 9.8 s). Create one motion module and implement at least the letter reveal and Fracture as beats.
- [ ] **P2 · S — Contrast check in CI.** The demo measures inks against surfaces; the app has no equivalent, and low-opacity body text (`text-white/35` ≈ 3:1 on the void) is used for real copy, including the letter "Quality check" line.

## Definition of done

Exactly one token source, the app builds from it, `text-*`/radius/motion values resolve to tokens, and CI fails on a contrast regression.

## Source docs

`05-design/stage-3-visual-design-system/` (3.1–3.5), `demo/system/`.
