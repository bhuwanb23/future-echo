# Future Echo — Demo Kit

Static, throwaway-but-arguable frames. **This is not the product.** No build step, no framework, no backend. The purpose is to make the design docs falsifiable: to see whether the art direction, the screen blueprint, and the narrative systems actually survive contact with a browser.

Source of truth stays in `../docs/`. If a frame disagrees with a document, the document wins.

---

## Run it

Open `index.html` directly, or serve the folder:

```bash
npx serve demo
# or
python -m http.server 8080 --directory demo
```

No dependencies. Fonts load from Fontshare/Google with system fallbacks; the demo still reads correctly offline.

---

## What's here

| Path | What it is |
|---|---|
| `index.html` | Frame index, grouped by chapter, with visual scale + mood |
| `frames/s00.html … s14.html` | All 15 screens from Phase 4.1 |
| `components.html` | FEDS v1.0 component library: color, type, buttons, chips, nodes, glass, dialogue, motion tokens |
| `styles/tokens.css` | Design tokens from Stage 3.2 (colors, glows, 8pt spacing, radius, type scale, motion) |
| `styles/base.css` | Layout shell, typography, shared components, demo chrome, reduced-motion rules |
| `scripts/starfield.js` | Layer 1 Cosmic Motion — canvas starfield, depth, twinkle, drift, fade, shrink. Respects `prefers-reduced-motion` and pauses when the tab is hidden. |
| `data/*.json` | Stage 0–1 narrative artifacts as usable data |
| `assets/*.svg` | Export-ready seed art for the signature frames |

---

## Stage 0 & Stage 1 artifacts (data)

| File | Comes from | What it holds |
|---|---|---|
| `data/personalization-matrix.json` | Stage 0.2A | The four identity inputs → axes → archetype routing |
| `data/archetypes.json` | Stage 0.2A / Stage 1 | Archetype definitions with core tension, Echo voice, drift risk |
| `data/copy-system.json` | Stage 1.6 | Every line of interface copy, keyed by screen ID |
| `data/echo-dialogue.json` | Stage 1.4 | Echo lines by beat and archetype, with delivery notes |
| `data/letter-templates.json` | Stage 1.5 | Letter structure with slots, variants per future, and voice rules |

These are the files a future scene component would import. They are deliberately plain JSON so they can be diffed.

---

## What each frame is testing

- **S00 / S01** — Does restraint read as confidence, or as emptiness?
- **S02 / S03** — Can one star carry a whole input screen without UI furniture?
- **S04 / S05** — Do chips stay narrative objects instead of form controls?
- **S06** — Is the constellation legible as an identity, not a network diagram?
- **S07** — Does the fracture earn the word "signature" with pure light?
- **S08** — Are three futures distinguishable without cards or labels doing the work?
- **S09** — Does emptiness feel like loss rather than bad contrast?
- **S10** — Does the room feel human after five cosmic screens?
- **S11** — Would someone screenshot this letter?
- **S12 / S13** — Do typing and sealing feel like creation rather than submission?
- **S14** — Does it end hopeful without a single exclamation mark?

---

## Deliberate omissions

- No AI calls, no storage, no routing beyond anchor links.
- No 3D/R3F. The particle and depth behaviour is faked in 2D to judge composition.
- No audio. The audio manifest is in `../docs/05-design/stage-4-ux-screen-design/4.3-production-planning-asset-manifest.md`.
- No mobile-specific frames; mobile rules are implemented responsively inside each frame instead.

---

## Known gaps

- Clash Display loads from CDN; offline it falls back to Sora/Segoe UI and the hero metrics shift.
- S07 uses CSS light bands rather than the real depth field, so it under-represents the final motion budget.
- S10's Echo is a silhouette block-out, not a composited figure.
- S06 assembly animation is time-based, not scroll-driven.

Each of these is a build task in Stage 4.3's Build Order, not a design change.
