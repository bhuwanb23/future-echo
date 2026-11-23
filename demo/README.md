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

The journey (`experience.html`) is a single page and needs the server, because the engine is loaded as ES modules. Frames work straight from disk.

```bash
cd demo && node --test engine/*.test.mjs scripts/*.test.mjs plan/*.test.mjs   # 64 tests, no DOM needed
cd demo && node --test system/*.test.mjs   # 27 design-system tests
cd demo && node --test screens/*.test.mjs  # 24 screen-registry tests
cd demo && node tools/smoke.mjs            # walks all 16 scenes in headless Chrome
cd demo && node tools/system-smoke.mjs     # loads the FEDS spec page
cd demo && node tools/screens-smoke.mjs    # loads the Stage 4 QA board
```

The smoke test starts its own Chrome against the served page, clicks the real buttons, and fails on any console error, uncaught exception or missing persisted promise. Set `CHROME=` if Chrome is not at the default Windows path.

---

## What's here

| Path | What it is |
|---|---|
| `index.html` | Frame index, grouped by chapter, with visual scale + mood |
| `frames/s00.html … s14.html` | All 15 screens from Phase 4.1 |
| `experience.html` | **Stage 2 playable journey** — the 16-screen flow, one page, real state |
| `scripts/experience-ui.js` | Scene views and wiring for the journey (reads and writes only through the engine) |
| `styles/experience.css` | Journey chrome: scene shell, fracture, worlds, Echo room, letter sheet, capsule |
| `system/` | **Stage 3 design system**: `feds.js` tokens + audits, living spec page, 27 conformance tests |
| `screens/` | **Stage 4 screen registry**: 17 screens, production manifest, QA board, 24 tests |
| `engine/*.js` | Pure ESM experience engine (no DOM): profile, identity, futures, echo, letter, promise, capsule, state machine |
| `engine/engine.test.mjs` | 24 tests over the engine |
| `engine/analytics.test.mjs` | 6 Stage 5.9 tests: event log, KPIs, privacy, cap |
| `engine/intelligence.test.mjs` | 26 Stage 6 tests: prompt contracts, evaluation rubric, guardrails, intensity |

| `engine/prompts.js` | The chained prompt library: system prompt, payload, output schema, validator per engine |
| `engine/evaluate.js` | Stage 6.11 scoring: voice, prediction risk, narrative, personalization, becoming |
| `engine/guardrails.js` | Seven named guardrail categories shared by the Echo and the letter |
| `tools/smoke.mjs` | Headless-Chrome smoke test over the whole journey |
| `components.html` | FEDS v1.0 component library: color, type, buttons, chips, nodes, glass, dialogue, motion tokens |
| `styles/tokens.css` | Design tokens from Stage 3.2 (colors, glows, 8pt spacing, radius, type scale, motion) |
| `styles/base.css` | Layout shell, typography, shared components, demo chrome, reduced-motion rules |
| `scripts/starfield.js` | Layer 1 Cosmic Motion — canvas starfield, depth, twinkle, drift, fade, shrink. Respects `prefers-reduced-motion` and pauses when the tab is hidden. |
| `data/*.json` | Stage 0–1 narrative artifacts as usable data |
| `assets/*.svg` | Export-ready seed art for the signature frames |

---

## The journey (`experience.html`)

Sixteen scenes in one page, in the order Stage 2 specifies: intro, observatory, five reflection screens (dream, fear, path, habit, age bracket), the analysis, the fracture, future selection, Lost Futures, the Echo, the letter, the promise, the capsule, the ending.

What it does that the frames cannot:

- Your answers survive a reload. Reload a completed journey and you land on the Stage 2.9 return visit — one question for the visit number, the sealed promise, and the countdown to the capsule — not the flow again.
- The RESTART button in the chrome clears the profile and starts from the first screen.
- The archetype, the fear theme and the becoming stage are computed from the five inputs, then quoted back in one line — never as numbers.
- The Echo's eight turns respond to the future you chose. Choosing Brave and choosing Waiting produce different conversations from the same inputs.
- `#devToggle` opens the dev panel: machine state, documented and judge-cut budgets, the derived identity (never shown to the user), and the full profile JSON.

## The intelligence layer (`engine/prompts.js`, `evaluate.js`, `guardrails.js`)

Stage 6 defines what the AI thinks. The demo has no model, so the layer is split into the parts that do not need one:

- **Contracts.** Seven prompts (`identity`, `fear`, `becoming`, `future`, `echo`, `letter`, `promise`), each with a system prompt, a payload builder, an output schema and a validator. The authored engines are the reference adapter, so a test can prove the deterministic output is the shape a model would have to return.
- **Evaluation.** Five scores per surface — voice, personalization, prediction risk, narrative, becoming — with thresholds and a `regenerate` flag. This is how the Echo was caught: it scored 0.4 on personalization because it never mentioned the dream, the archetype or the habit.
- **Guardrails.** Seven categories — voice, certainty, instruction, medical, financial, legal, ultimatum — shared by the Echo and the letter, so a rule cannot be enforced in one place and forgotten in the other.

What changed because of it:

- The **letter** was 104 words with an ungrammatical dream interpolation. It is now eight parts, 401–444 words, quotes the dream instead of splicing it, and passes the 6.8 rubric.
- The **Echo** is nine turns with a memory that quotes the user's own words and a recognition that names the archetype.
- The **promise** engine now rejects goals: "I will become successful" fails, "I will talk to one potential customer" passes.

The dev panel (`#devToggle`) shows the live scores.

## The scene engine (`scripts/scene-engine.js`)

Stage 5.2 and 7.3 implemented: a scene owns view, motion, audio, actions and transition, and the engine guarantees `previous.exit → next.preload → mount → next.enter`. Covered by `scripts/scene-engine.test.mjs` (6 tests).

## The plan module (`plan/`)

Stage 7 as data: repository, folders, scenes, stores, sprints, build order, exit criteria and the canonical demo script. `plan/plan.test.mjs` (2 tests) proves the plan is consistent and that the canonical demo runs end to end through the engine.

## The screen registry (`screens/`)

Stage 4 describes 17 screens and a production plan. `screens/` is that description as data, checked against what actually exists.

| File | What it holds |
|---|---|
| `specs.js` | Every screen: goal, purpose, inputs, outputs, components, states, personalization, typography, responsive rule, screenshot rank, priority, five QA tests |
| `manifest.js` | 5 streams, 6 Figma pages, 27 assets with real statuses, 53-component inventory, build order, critical path, risks, milestones |
| `index.html` | QA board: inventory table, per-screen specs, production plan, asset manifest, live verdict |
| `screens.test.mjs` | 24 tests, including that every claimed frame file exists and every screen maps to a scene the journey renders |

What the registry caught:

- The engine ordered **S04A between S04 and S05** — suffix order. The journey, Stage 2.2 and 2.11 all put age after habit. Fixed, with a regression test.
- 4.1 counts 15 screens, Stage 2 needs 16, and 4.2 invents S10A. Resolved as **16 navigable + 1 inset**.
- 4.2's chip radius (18px) and letter body (22px) both break the Stage 3 system; both now use the token scale.
- S04A is the only screen with no frame — recorded, not hidden.

## The design system (`system/`)

Stage 3 describes an interface in four documents. `system/` is that interface as code, and the only place its numbers exist.

| File | What it holds |
|---|---|
| `feds.js` | Tokens (3 surfaces, 5 meaning colours, 3 ink levels, 8pt scale, 6 type steps, radii, grid, 5 motion tokens) plus the audits and the six component builders |
| `index.html` | Living spec: swatches with measured contrast, type specimens, all six components in every state, motion tokens you can watch, hero sequences rendered as beat timelines |
| `system.test.mjs` | 27 tests. Includes a parity check: if `styles/tokens.css` and `feds.js` disagree on any value, the suite fails |
| `system.css` | Spec page only — every value is a `var()` |

What the audits already caught:

- `--ink-3` at 0.44 alpha was **2.62:1** — below WCAG AA everywhere it was used. Now 0.72 (5.43:1).
- `--r-sm` was 18px, under the documented 20px panel floor.
- 3.2's four motion names and 3.4's five ranges disagreed; the five ranges win and 3.2's names are aliases.
- The Fracture is documented at 12–18s, longer than any motion token — so heroes are beat timelines, each beat inside a token.

Open in the browser while the folder is served: **`/system/index.html`**.

## Stage 2 engine

The journey is built on `engine/`, a deterministic, framework-free implementation of Stage 2's architecture. It has no DOM code and no network calls: the UI asks it what happened, never the reverse.

| Module | Stage 2 source | What it decides |
|---|---|---|
| `profile.js` | 2.2, 2.7 | Five inputs, validation, clamping, `localStorage` scope |
| `identity.js` | 2.2, 2.4 | Archetype, fear profile, becoming profile, the single narration line |
| `futures.js` | 2.1, 2.3 | Three futures and the two that were not chosen (Lost Futures) |
| `echo.js` | 2.5 | Eight-turn Echo plan, plus the banned-content and length audits |
| `letter.js` | 2.5 | Five-paragraph letter and its audit |
| `promise.js` | 2.5 | Three suggestions, validation, the saved promise |
| `capsule.js` | 2.9 | Sealed capsule, return visits, replay states |
| `experience.js` | 2.1, 2.3, 2.6 | `SCREEN_ORDER` (16), `CHAPTERS`, the state machine, guards, budgets, audits |
| `index.js` | 2.5, 2.6 | The `Experience` class: the four AI triggers and the fallback path |

Two properties matter for a demo:

- **Deterministic.** The same five inputs always produce the same archetype, Echo and letter. Nothing is random, so the journey can be tested and shown twice.
- **The fallback is the demo.** Everything the Echo and the letter say is authored copy resolved from the content library — the Stage 2.8 path. The demo therefore proves the fallback path on every run, rather than only in failure.
- **The Echo cannot give advice.** Stage 5.8's prohibitions are enforced in `hasBannedContent()`: future certainty, job instructions and relationship instructions are rejected, alongside exclamation marks, the word "journey" and AI self-reference.

Budget figures follow Stage 2.11: documented 780s, full 815s, judge cut 480s. `auditEmotions()` and `auditFlow()` fail if the documents' own rules stop holding.

```bash
cd demo && node --test engine/*.test.mjs
```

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
