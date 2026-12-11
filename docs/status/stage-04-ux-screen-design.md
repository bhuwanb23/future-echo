# Stage 4 — UX & Screen Design

**Status:** ⚠️ Prototype artifacts only. No Figma file, no mobile design pass.

## Exists

- `4.1` wireframes, `4.2` high-fidelity specs, `4.3` asset manifest and production plan, `4.4` contradictions
- `demo/frames/s00.html` … `s14.html` — 15 HTML frames
- `demo/screens/` — 17-screen registry, manifest, QA board, 24 tests
- Responsive rules implemented inline in the frames; the app uses 24 breakpoint utilities across scenes

## Missing work

- [ ] **P1 · M — Decide the artifact of record.** 4.3 requires one Figma file with six pages. None exists; the HTML frames are the real artifact. Either build the Figma file for judging/presentation value, or amend 4.3 to name the frames + living spec as canonical. Do not leave both claims standing.
- [ ] **P1 · M — Mobile hi-fi pass.** 4.1/4.3 plan a full mobile screen set. The app is responsive by utility classes but has never been designed or checked on a phone. At minimum: verify the Reflection inputs, the futures grid and the letter on a 375 px viewport.
- [ ] **P2 · S — S04A frame.** The age-bracket screen is the one screen with no frame; the demo registry records this honestly. Add the frame or write it into 4.4 as an accepted exception.
- [ ] **P2 · S — Map doc screens to app scenes.** The docs count 16 navigable screens + 1 inset; the app has 10 scene components (reflection steps live inside one scene). Write the mapping table so "screen" means the same thing in both, and label the reflection sub-steps with their S-IDs.
- [ ] **P2 · S — Component inventory reconciliation.** 4.3 expects ~53 components; the app has 30-ish files under `components/` plus inline markup. Record what exists rather than implying the inventory is complete.

## Definition of done

One named design artifact, a mobile pass with screenshots, every documented screen mapped to a rendered app view, and the inventory reconciled.

## Source docs

`05-design/stage-4-ux-screen-design/` (4.1–4.4), `demo/screens/`, `demo/frames/`.
