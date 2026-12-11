# Stage 8 — Experience Polish

**Status:** ⚠️ Prototype-level polish. Motion is generic, and the audio manifest is entirely unimplemented.

## Exists

- Procedural WebAudio themes per scene (`audio/themes.ts`, `audio/echo-theme.ts`, `audio/waiting-room.ts`, `audio/ui-sounds.ts`)
- Framer Motion transitions and reveals; GSAP waiting timeline; Three.js particle Fracture
- `lib/particle-budget.ts` device-scaled particle ceiling
- Reduced-motion CSS block in `globals.css`; one scene uses `useReducedMotion`

## Missing work

- [ ] **P1 · L — Audio assets or an amended manifest.** 4.3 lists seven audio assets (B01–B07: observatory, reflection, fracture impact, waiting room, Echo theme, letter theme, ending). The repo contains **zero** audio files; everything is synthesised oscillators. Decide: commission/source the loops, or amend 4.3 to "procedural audio" and judge the result honestly. Either way nobody has listened to a full mix.
- [ ] **P1 · M — Hero sequences as timelines.** 3.5 §4 defines beat tables (Fracture 14.3 s across 8 beats, Echo 11.2 s, letter 9.8 s, star 6.6 s). The app uses single transitions (0.6–1.6 s), so the signature moments read as fades. Implement at least Fracture and the letter unfold as beat timelines.
- [ ] **P2 · M — Low-end performance pass.** Particle counts are budgeted, but there is no measurement on a mid-range phone, no quality fallback if the 3D canvas drops frames, and no gating of audio start on reduced-motion or data-saver.
- [ ] **P2 · S — Loading, empty and error states.** "Preparing your letter…" is the only placeholder. Add skeletons or graceful states for each scene, and make the error boundary's recovery path restart the flow cleanly.
- [ ] **P2 · S — Reduced-motion coverage.** Global CSS collapses CSS animation, but canvas particles, auto-advancing dialogue and Framer Motion transitions are unaffected in most scenes. Audit scene by scene.
- [ ] **P2 · S — Print/export polish.** `Export / Print` calls `window.print()` with a print stylesheet that hides buttons; check the letter renders fully across page breaks.

## Definition of done

An audio decision with assets or an amended manifest, hero sequences implemented as timelines, one measured low-end run, and reduced-motion respected in every scene.

## Source docs

`05-design/stage-4-ux-screen-design/4.3-production-planning-asset-manifest.md` (Categories B, D), `05-design/stage-3-visual-design-system/3.4` and `3.5` §4.
