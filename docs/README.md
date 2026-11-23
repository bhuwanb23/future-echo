# Future Echo — Documentation Index

> **Project:** Future Echo
> **Tagline:** Meet the person you're becoming.
> **Hackathon:** Build Your Own Website (Roxten Studios) — Nov 16–25, 2026
> **Status:** Stages 0–6 documented + throwaway demo built from them: frame kit, Stage 2 engine and playable journey, Stage 3 design system, Stage 4 screen registry, Stage 6 prompt contracts, evaluation and guardrails — next: Stage 7 Engineering Execution & Development Planning
> **Last updated:** Nov 23, 2026

---

## Folder Structure (phase-based)

| Folder | Phase / Contents |
|---|---|
| `01-discovery/` | Empathize + Define research (Agents A–E, research tasks F/G/H, opportunity mapping) |
| `02-ideation/` | Ideation spec (Future Echo) + validated tech stack |
| `03-narrative-foundation/` | The 4 Bibles: Narrative, Character (Deep), Story Arc, Experience Design |
| `04-production-planning/` | Master Execution Plan (root) + stage-0/1/2 subfolders (validation, narrative production, experience architecture) |
| `05-design/` | *(Stage 3–4 outputs: art direction, design system, wireframes, high-fi screens)* |
| `06-development/` | Stage 5 Technical Architecture (5.1–5.11) + Stage 6 AI Intelligence Layer (6.1–6.13) |
| `07-launch/` | *(Stage 8–12 outputs: polish, judge engineering, submission, release)* |

`07-launch/` is still a placeholder for the launch phases. New docs should be added to the matching phase folder.

---

## Navigation

### Demo Kit (`../demo/`) — built artifacts

Not documentation: a static, dependency-free demo built *from* the docs to test whether the art direction and screen blueprint survive contact with a browser. No framework, no backend, no AI calls.

| Artifact | What it contains |
|---|---|
| [`demo/index.html`](../demo/index.html) | Frame index with all 15 screens, grouped by chapter |
| [`demo/frames/`](../demo/frames/) | S00–S14 frames (Entry Portal → Final Observatory), full flow navigable |
| [`demo/components.html`](../demo/components.html) | FEDS v1.0 component library: color, type, buttons, chips, nodes, glass, dialogue, motion tokens |
| [`demo/styles/tokens.css`](../demo/styles/tokens.css) | Design tokens transcribed from Phase 3.2 |
| [`demo/styles/base.css`](../demo/styles/base.css) | Layout shell, typography, shared components, reduced-motion rules |
| [`demo/scripts/starfield.js`](../demo/scripts/starfield.js) | Cosmic motion layer: drifting/twinkling starfield with fade + shrink modes |
| [`demo/data/`](../demo/data/) | Stage 0–1 artifacts as data: archetypes, personalization matrix, copy system, Echo dialogue, letter templates |
| [`demo/assets/`](../demo/assets/) | Export-ready seed SVG art: constellation, fracture, capsule |
| [`demo/experience.html`](../demo/experience.html) | **Stage 2 playable journey**: all 16 screens, driven by the engine, state persisted in `localStorage` |
| [`demo/engine/`](../demo/engine/) | **Stage 2 experience engine**: identity, futures, Echo, letter, promise, capsule, state machine, budget + audits (pure ESM, no DOM) |
| [`demo/engine/engine.test.mjs`](../demo/engine/engine.test.mjs) | 23 engine tests: all seven archetypes reachable, four AI triggers, budget and screen-order audits, full journey |
| [`demo/tools/smoke.mjs`](../demo/tools/smoke.mjs) | Headless-Chrome walk of the whole journey; fails on any console error or uncaught exception |
| [`demo/system/`](../demo/system/) | **Stage 3 design system (FEDS v1.0) as code**: tokens, six components, motion tokens, audits |
| [`demo/system/index.html`](../demo/system/index.html) | Living spec: every token, component state and motion rule, with the live conformance verdict |
| [`demo/system/system.test.mjs`](../demo/system/system.test.mjs) | 27 conformance tests: 8pt scale, type scale, WCAG AA contrast, motion ranges, hero beats, tokens.css parity |
| [`demo/screens/`](../demo/screens/) | **Stage 4 screen registry**: 17 screens, 27 assets, build order, risks, milestones — plus the QA board |
| [`demo/screens/index.html`](../demo/screens/index.html) | QA board: every screen beside its frame and journey scene, with a live conformance verdict |
| [`demo/screens/screens.test.mjs`](../demo/screens/screens.test.mjs) | 24 tests: inventory, frame existence, journey wiring, SCREEN_ORDER parity, FEDS type scale, asset paths |
| [`demo/README.md`](../demo/README.md) | What each frame is testing, deliberate omissions, known gaps |

Run with `npx serve demo` (or open `demo/index.html` directly). The journey needs a server (ES modules); the engine tests and smoke test run on Node 20+:

```bash
cd demo && node --test engine/*.test.mjs   # 23 engine tests
cd demo && node --test system/*.test.mjs   # 27 design-system tests
cd demo && node --test screens/*.test.mjs  # 24 screen-registry tests
cd demo && node tools/smoke.mjs            # walks all 16 scenes in headless Chrome
cd demo && node tools/system-smoke.mjs     # checks the FEDS spec page
cd demo && node tools/screens-smoke.mjs    # checks the Stage 4 QA board
```

### 01-discovery/
| Document | Purpose |
|---|---|
| [Empathize Research](./01-discovery/empathize-research.md) | Agents A–E findings: hackathon winners, Gen Z complaints, AI gaps, emotional products, UI trends |
| [Define Phase](./01-discovery/define-phase.md) | Opportunity mapping, scoring, concept selection, "Memory × Future" gap |
| [Research Tasks F/G/H](./01-discovery/research-tasks.md) | Decision psychology, memorable websites, immersive web tech |

### 02-ideation/
| Document | Purpose |
|---|---|
| [Ideation — Future Echo](./02-ideation/ideation-future-echo.md) | Full product spec: emotional arc, 7 scenes, visual identity, demo script |
| [Tech Stack & Architecture](./02-ideation/tech-stack.md) | Validated stack, wiring, performance rules, hackathon scope |

### 03-narrative-foundation/
| # | Document | Purpose |
|---|---|---|
| 01 | [Narrative Bible](./03-narrative-foundation/01-narrative-bible.md) | Core theme, message, world rules, symbol system |
| 02 | [Character Bible (Deep)](./03-narrative-foundation/02-character-bible.md) | Traveler, Echo, Silence, Futures — voices, matrix, dialogue framework |
| 03 | [Story Arc Bible](./03-narrative-foundation/03-story-arc-bible.md) | 7 chapters, emotional arc, transitions, narrative objectives |
| 04 | [Experience Design Bible](./03-narrative-foundation/04-experience-design-bible.md) | Visual/motion/sound/interaction language, composition, memory & judge strategy |

### 05-design/
| Document | Purpose |
|---|---|
| [Stage 3 – Visual Design System (folder)](./05-design/stage-3-visual-design-system/) | 5 sub-phase files: art direction, design system, visual blueprint, motion bible, conformance |
| [Stage 4 – UX & Screen Design (folder)](./05-design/stage-4-ux-screen-design/) | 4 sub-phase files: wireframes, high-fi specs, production plan, conformance |

#### Stage 4 sub-phases (`05-design/stage-4-ux-screen-design/`)
| File | Phase |
|---|---|
| [4.1-low-fidelity-wireframes-screen-specifications.md](./05-design/stage-4-ux-screen-design/4.1-low-fidelity-wireframes-screen-specifications.md) | Phase 4.1 — Screen inventory (S00–S14), wireframes, user flow map, inputs/outputs, personalization points, mobile strategy |
| [4.2-high-fidelity-screen-design-specification.md](./05-design/stage-4-ux-screen-design/4.2-high-fidelity-screen-design-specification.md) | Phase 4.2 — High-fidelity screen specs: global frame system, layer hierarchy, S01–S14 layouts/typography/spacing, desktop vs mobile adaptation, design QA checklist |
| [4.3-production-planning-asset-manifest.md](./05-design/stage-4-ux-screen-design/4.3-production-planning-asset-manifest.md) | Phase 4.3 — Production planning & asset manifest: 5 production streams, Figma architecture, asset/audio/AI/motion manifests, component inventory, repo structure, build order, critical path, risk matrix, milestones |
| [4.4-stage-4-contradictions-resolved.md](./05-design/stage-4-ux-screen-design/4.4-stage-4-contradictions-resolved.md) | Phase 4.4 — Tie-breaker for 4.1–4.3: 17 screens, the S04A order bug, chip radius, letter type, S06 duration, component counts, world surfaces, audio gap |

#### Stage 3 sub-phases (`05-design/stage-3-visual-design-system/`)
| File | Phase |
|---|---|
| [3.1-art-direction-visual-worldbuilding.md](./05-design/stage-3-visual-design-system/3.1-art-direction-visual-worldbuilding.md) | Phase 3.1 — Art direction: visual north star, 3 design pillars, 5 visual realms, material/camera/lighting/typography/motion languages, signature frames, red flags, art direction lock |
| [3.2-design-system-interface-language.md](./05-design/stage-3-visual-design-system/3.2-design-system-interface-language.md) | Phase 3.2 — Design system: grid, spacing (8pt), typography scale, color/glow tokens, glassmorphism, shape language, 6 components, interaction/motion tokens, accessibility, responsive, signature components |
| [3.3-scene-by-scene-visual-blueprint.md](./05-design/stage-3-visual-design-system/3.3-scene-by-scene-visual-blueprint.md) | Phase 3.3 — Scene-by-scene visual blueprint: cinematic storyboard, global visual structure, 17 screens (O-01 to 7.5), 5 locked Devpost screenshots, visual production audit |
| [3.4-motion-language-choreography-bible.md](./05-design/stage-3-visual-design-system/3.4-motion-language-choreography-bible.md) | Phase 3.4 — Motion language & choreography bible: 4 motion states, motion hierarchy, scroll choreography, particle/star behavior, Fracture/Echo/Letter choreography, motion tokens, performance budgets, signature motion moments |
| [3.5-stage-3-conformance-and-contradictions.md](./05-design/stage-3-visual-design-system/3.5-stage-3-conformance-and-contradictions.md) | Phase 3.5 — Tie-breaker for 3.1–3.4: radius floor, AA contrast failure, the two motion vocabularies, hero beats, cinematic spacing, palette ownership, Material 4 gap |

### 04-production-planning/
| Document | Purpose |
|---|---|
| [Master Execution Plan](./04-production-planning/master-execution-plan.md) | Stages 0–12 production plan, recommended execution order (kept at folder root) |
| [Stage 0 – Validation (folder)](./04-production-planning/stage-0-validation/) | 4 sub-phase files |
| [Stage 1 – Narrative Production (folder)](./04-production-planning/stage-1-narrative-production/) | Screenplay parts I–VI + dialogue engine + letter system + copy system |
| [Stage 2 – Experience Architecture (folder)](./04-production-planning/stage-2-experience-architecture/) | 11 sub-phase files |

#### Stage 0 sub-phases (`04-production-planning/stage-0-validation/`)
| File | Phase |
|---|---|
| [contradiction-review.md](./04-production-planning/stage-0-validation/contradiction-review.md) | Stage 0.1 — v1.0 critical audit |
| [personalization-architecture.md](./04-production-planning/stage-0-validation/personalization-architecture.md) | Stage 0.2A — 10-layer cognitive engine |
| [becoming-architecture.md](./04-production-planning/stage-0-validation/becoming-architecture.md) | Stage 0.2B — Transformation engine |
| [scope-lock-product-blueprint.md](./04-production-planning/stage-0-validation/scope-lock-product-blueprint.md) | Stage 0.3 — Scope lock & product blueprint |

#### Stage 1 sub-phases (`04-production-planning/stage-1-narrative-production/`)
| File | Phase |
|---|---|
| [screenplay-part1.md](./04-production-planning/stage-1-narrative-production/screenplay-part1.md) | Stage 1.1 Part I — Opening, Ch1, Ch2 (incl. 2.5) |
| [screenplay-part2.md](./04-production-planning/stage-1-narrative-production/screenplay-part2.md) | Stage 1.1 Part II — Ch3 The Fracture |
| [screenplay-part3.md](./04-production-planning/stage-1-narrative-production/screenplay-part3.md) | Stage 1.1 Part III — Ch4 The Lost Futures |
| [screenplay-part4.md](./04-production-planning/stage-1-narrative-production/screenplay-part4.md) | Stage 1.1 Part IV — Ch5 The Echo |
| [screenplay-part5.md](./04-production-planning/stage-1-narrative-production/screenplay-part5.md) | Stage 1.1 Part V — Ch6 The Letter |
| [screenplay-part6.md](./04-production-planning/stage-1-narrative-production/screenplay-part6.md) | Stage 1.1 Part VI — Ch7 The Promise |
| [echo-dialogue-engine.md](./04-production-planning/stage-1-narrative-production/echo-dialogue-engine.md) | Stage 1.2 — Dialogue engine & asset library |
| [letter-generation-system.md](./04-production-planning/stage-1-narrative-production/letter-generation-system.md) | Stage 1.3 — Letter generation system |
| [copy-system-content-inventory.md](./04-production-planning/stage-1-narrative-production/copy-system-content-inventory.md) | Stage 1.4 — Copy system & content inventory |

#### Stage 2 sub-phases (`04-production-planning/stage-2-experience-architecture/`)
| File | Phase |
|---|---|
| [2.1-experience-flow-architecture.md](./04-production-planning/stage-2-experience-architecture/2.1-experience-flow-architecture.md) | Experience flow, master user journey, duration budget |
| [2.2-information-architecture.md](./04-production-planning/stage-2-experience-architecture/2.2-information-architecture.md) | 5 inputs, derived data |
| [2.3-emotion-architecture.md](./04-production-planning/stage-2-experience-architecture/2.3-emotion-architecture.md) | Emotional timeline, no-consecutive-same-emotion rule |
| [2.4-personalization-orchestration.md](./04-production-planning/stage-2-experience-architecture/2.4-personalization-orchestration.md) | Static vs personalized vs deep personalization |
| [2.5-ai-experience-architecture.md](./04-production-planning/stage-2-experience-architecture/2.5-ai-experience-architecture.md) | 4 AI triggers, AI never generates authored narrative |
| [2.6-state-architecture.md](./04-production-planning/stage-2-experience-architecture/2.6-state-architecture.md) | Core states, global audio/motion/save states |
| [2.7-data-architecture.md](./04-production-planning/stage-2-experience-architecture/2.7-data-architecture.md) | User profile object, local-first persistence |
| [2.8-failure-fallback-architecture.md](./04-production-planning/stage-2-experience-architecture/2.8-failure-fallback-architecture.md) | AI/letter/audio/motion/mobile fallbacks |
| [2.9-replay-architecture.md](./04-production-planning/stage-2-experience-architecture/2.9-replay-architecture.md) | 4 return visits: potential/progress/transformation/legacy |
| [2.10-production-blueprint.md](./04-production-planning/stage-2-experience-architecture/2.10-production-blueprint.md) | 7 engineering modules, 4 architectural risks, completion status |
| [2.11-stage-2-contradictions-resolved.md](./04-production-planning/stage-2-experience-architecture/2.11-stage-2-contradictions-resolved.md) | Tie-breaker for 2.1–2.10: budget arithmetic, the fifth input, the ending chapter, the archetype set |

### 06-development/
| Document | Purpose |
|---|---|
| [Stage 5 – Technical Architecture (folder)](./06-development/stage-5-technical-architecture/) | 11 sub-phase files: system, scenes, state, AI, prompts, persistence, performance, security, analytics, deployment, conformance |

#### Stage 5 sub-phases (`06-development/stage-5-technical-architecture/`)
| File | Phase |
|---|---|
| [5.1-system-architecture.md](./06-development/stage-5-technical-architecture/5.1-system-architecture.md) | System architecture: engineering principles, orchestrator, frontend stack, why this architecture |
| [5.2-scene-engine-architecture.md](./06-development/stage-5-technical-architecture/5.2-scene-engine-architecture.md) | Scene contract, scene registry, orchestrator responsibilities and pseudo-flow |
| [5.3-state-management-architecture.md](./06-development/stage-5-technical-architecture/5.3-state-management-architecture.md) | Zustand rationale, four stores, persistence scope |
| [5.4-ai-orchestration-architecture.md](./06-development/stage-5-technical-architecture/5.4-ai-orchestration-architecture.md) | The AI-never-controls-navigation rule, pipeline, four trigger points |
| [5.5-prompt-engineering-architecture.md](./06-development/stage-5-technical-architecture/5.5-prompt-engineering-architecture.md) | Layered prompts A–E and their outputs |
| [5.6-persistence-architecture.md](./06-development/stage-5-technical-architecture/5.6-persistence-architecture.md) | localStorage schema, Supabase tables, capsule strategy |
| [5.7-performance-architecture.md](./06-development/stage-5-technical-architecture/5.7-performance-architecture.md) | FPS and load targets, single canvas, scene-based loading, particle budgets |
| [5.8-security-privacy-architecture.md](./06-development/stage-5-technical-architecture/5.8-security-privacy-architecture.md) | Minimum data, input sanitisation, AI safety layer, Echo prohibitions |
| [5.9-analytics-architecture.md](./06-development/stage-5-technical-architecture/5.9-analytics-architecture.md) | Five tracked events, emotional KPI system |
| [5.10-deployment-architecture.md](./06-development/stage-5-technical-architecture/5.10-deployment-architecture.md) | Environments, AI hosting options, milestones E1–E6, readiness audit |
| [5.11-stage-5-contradictions-resolved.md](./06-development/stage-5-technical-architecture/5.11-stage-5-contradictions-resolved.md) | Tie-breaker: five-field payload, ageBracket naming, stage model, one persisted record, budgets, enforced Echo safety |

### 06-development/ — Stage 6
| Document | Purpose |
|---|---|
| [Stage 6 – AI Intelligence Layer (folder)](./06-development/stage-6-ai-intelligence/) | 13 sub-phase files: philosophy, prompt architecture, seven engines, safety, evaluation, fallback, conformance |

#### Stage 6 sub-phases (`06-development/stage-6-ai-intelligence/`)
| File | Phase |
|---|---|
| [6.1-intelligence-philosophy.md](./06-development/stage-6-ai-intelligence/6.1-intelligence-philosophy.md) | Narrative reflection engine, not an advisor; "a possible future", never "your future" |
| [6.2-prompt-architecture.md](./06-development/stage-6-ai-intelligence/6.2-prompt-architecture.md) | Chained prompts, the four-part contract shape, chain invariants |
| [6.3-identity-analysis-engine.md](./06-development/stage-6-ai-intelligence/6.3-identity-analysis-engine.md) | Five-input payload, seven archetypes, confidence, system prompt |
| [6.4-fear-intelligence-engine.md](./06-development/stage-6-ai-intelligence/6.4-fear-intelligence-engine.md) | Six fear categories, intensity, what intensity affects |
| [6.5-becoming-intelligence-engine.md](./06-development/stage-6-ai-intelligence/6.5-becoming-intelligence-engine.md) | Five stages, adjacent nextStage, transformation not personality |
| [6.6-future-construction-engine.md](./06-development/stage-6-ai-intelligence/6.6-future-construction-engine.md) | Trajectories not outcomes; theme, coreLesson, risk, possibility |
| [6.7-echo-intelligence-engine.md](./06-development/stage-6-ai-intelligence/6.7-echo-intelligence-engine.md) | Memory → Recognition → Perspective → Truth → Invitation, temperature 0.7 |
| [6.8-letter-intelligence-engine.md](./06-development/stage-6-ai-intelligence/6.8-letter-intelligence-engine.md) | Eight parts, 400–700 words, 300–900 hard limits, letter rubric |
| [6.9-promise-intelligence-engine.md](./06-development/stage-6-ai-intelligence/6.9-promise-intelligence-engine.md) | Micro-actions, not goals; dream + fear + habit + future |
| [6.10-safety-and-guardrails.md](./06-development/stage-6-ai-intelligence/6.10-safety-and-guardrails.md) | Forbidden topics, predictions and style; approved tone |
| [6.11-evaluation-and-quality.md](./06-development/stage-6-ai-intelligence/6.11-evaluation-and-quality.md) | Five quality tests, thresholds, evaluation schema |
| [6.12-fallback-architecture.md](./06-development/stage-6-ai-intelligence/6.12-fallback-architecture.md) | Cached templates, static narrative, cost architecture |
| [6.13-stage-6-contradictions-resolved.md](./06-development/stage-6-ai-intelligence/6.13-stage-6-contradictions-resolved.md) | Tie-breaker: five-field payload, confidence scales, the Echo rewrite, the 104-word letter, rubric mapping |

---

## Quick Reference

- **Product:** Future Echo — experiential self-development platform
- **Core hook:** Meet the person you're becoming before it's too late to become them.
- **Emotional driver:** Future self-continuity
- **Category:** Experiential self-development (not chatbot, not productivity app, not career advisor)
- **Target outcome:** A judge remembers the *feeling* 30 minutes later
- **Tech stack:** Next.js + GSAP + Lenis + Framer Motion + React Three Fiber
- **Design style:** Calm futuristic scrollytelling
- **Duration:** 13 minutes on the documented path, 8 minutes on the judge cut (see [2.11](./04-production-planning/stage-2-experience-architecture/2.11-stage-2-contradictions-resolved.md))

### Judge Scoring Weights (from Define phase)
| Factor | Weight |
|---|---|
| Emotional Impact | 30% |
| Visual Memorability | 25% |
| Clear Story | 20% |
| Utility | 15% |
| Technology | 10% |

### Key Insight
Technology is not the differentiator. The experience is. Judges reward how a project *felt*, not what it was built with.
