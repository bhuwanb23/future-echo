# Research Tasks F, G, H — Findings

> Phase: Define (validation) | Status: Complete

---

## Research Task F — How People Make Major Life Decisions (Psychology)

### 1. Regret Minimization Framework (Jeff Bezos, 1994)
- Project yourself to age 80; ask which choice leaves fewer regrets.
- "I knew that if I failed I wouldn't regret that, but I knew the one thing I might regret is not ever having tried."
- Works for **big, hard-to-reverse** decisions (career change, move, starting something).
- **Future Echo hook:** Stage this as an interactive moment — "At 80, will you regret not taking this path?"

### 2. Mental Time Travel (ScienceDirect 2021; Stephan & Sedikides 2024)
- Mentally traveling to personal past/future connects current self to other time-selves.
- **Personally meaningful** futures influence decisions far more than neutral ones.
- **Elaborated (detailed) futures** > vague futures.
- Temporally **close** futures include different detail types than distant ones.
- Mental time travel serves as **self-affirmation** (boosts self-esteem, coherence, control).
- **Future Echo hook:** Build a rich, elaborated, sensory future self — voice, environment, letter, milestones. Detail = emotional weight.

### 3. Possible Selves Theory (Markus & Nurius)
- Possible selves = images of self in the future (hopes + fears).
- Act as **motivational beacons** — but only if future self feels *relevant to current choices*.
- Three predictions (identity-based motivation, 2023):
  1. If future self isn't on the mind / feels irrelevant → people stay present-focused.
  2. If difficulty feels low-value/low-odds → people stay present-focused.
  3. If future self feels relevant AND difficulty implies value → people shift to future-focused action.
- **Future Echo hook:** The entire UX must make the future self feel *relevant to today's decision*. That's the conversion mechanism.

### 4. Stanford Life Design (Burnett & Evans)
- Reframe problems as design challenges; prototype multiple lives.
- **Odyssey Plan:** three alternate 5-year futures (continue, pivot, wildcard).
- "Good enough" decision-making; bias to action.
- **Future Echo hook:** The "three futures" (Continue / Risk / Do Nothing) maps directly onto the Odyssey Plan.

### 5. Future Authoring Program (Jordan Peterson research)
- Writing about an **ideal future self** → improved grades, reduced dropout, better well-being.
- Narrative identity: who you *choose* to become shapes behavior.
- **Future Echo hook:** The "Letter from Future Self" isn't decoration — it's the intervention. Reading it back is the therapeutic moment.

### 6. Premortems (Gary Klein)
- Imagine it's the future and the decision failed; work backward to why.
- **Future Echo hook:** "Future C: Do Nothing" is essentially a premortem of inaction.

### 7. Self-Continuity Gap (Hershfield research)
- People treat future selves like strangers → under-save, under-invest.
- Vivid future-self imagery increases investment behavior.
- **Future Echo hook:** Make the future self *viscerally continuous* — same voice, same face aged, same values in future tense. Continuity = care.

### Synthesis for Future Echo
The experience must: (a) make future self feel **relevant to today**, (b) be **elaborated and sensory**, (c) offer **three branching futures** (Odyssey Plan), (d) include a **written letter** (Future Authoring), (e) create **self-continuity** (aged self, same voice).

---

## Research Task G — Most Emotionally Powerful Website Experiences

### Apple Product Launches
- "First capture the heart, then capture the mind" — emotional priming before features.
- One idea per scroll — never two.
- Sensory layering: music, lighting, pacing create anticipation.
- Story = users' lives enriched by technology (not specs).
- **Steal:** Open with a *feeling*, not a form. One question per screen. Ambient sound.

### Stripe
- Density without clutter via **rhythm** — alternate layouts, never two identical sections adjacent.
- Hero copy does extraordinary work (one sentence, five jobs).
- Animations replace 1000 words.
- Speed as brand — self-hosted fonts, preloaded CSS, <200ms animations.
- **Steal:** Alternate dark/light, wide/tight, visual/text. Every animation *explains* something.

### Linear
- "The homepage IS the product" — fake-but-functional issue, Slack thread, terminal, playable podcast. Feels alive because it IS the demo.
- Speed as feature — loads instantly, nothing flashes.
- **Steal:** Future self should feel *interactive*, not a static result page. Let user poke timeline, hear voice, open letter.

### Stripe Press "The Scaling Era"
- Spatial data donut — radial dial, scroll sets structure in motion; "standing inside a fusion reactor."
- **Steal:** The "Fork" scene — three futures splitting — should be *spatial and tactile*, not three cards.

### Brooklyn Museum
- Interconnected content paths — object → events → stories → membership.
- **Steal:** After the experience, paths to "go deeper" — save, share, revisit, set capsule date.

### Common Memorable-Website DNA
1. Emotional priming first (Apple)
2. One idea per scroll (Apple)
3. Rhythm/alternation (Stripe)
4. Demo, not description (Linear)
5. Speed as brand (Linear/Stripe)
6. Spatial/tactile motion (Stripe Press)
7. Sensory coherence (Apple events)
8. Copy that does heavy lifting

### Future Echo Design Translation
- Scene 1 (Present Self): dark, minimal, one input, ambient sound → emotional priming
- Scene 2 (Path Gen): particles flowing forward, timeline forming → spatial motion
- Scene 3 (The Fork): massive visual split, three spatial futures → tactile
- Scene 4 (Future Letter): handwritten card, personal → demo of emotion
- Scene 5 (Time Capsule): save + return date → interconnected path

---

## Research Task H — Web Immersive Tech (Hackathon-Feasible)

### Validated Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15/16 App Router + TS | SSR, routing, Vercel deploy |
| Styling | Tailwind CSS v4 (CSS-first @theme) | Fast, consistent |
| Smooth scroll | Lenis 1.3 | Hijacks wheel, smooth position |
| Scroll-driven anim | GSAP 3.13+ + ScrollTrigger | SplitText now free |
| React↔GSAP glue | @gsap/react `useGSAP` | Clean lifecycle |
| 3D | Three.js + @react-three/fiber v9 + Drei | React 19 compatible |
| UI motion | Framer Motion / Motion | Spring physics, layout |
| Audio | Howler.js | BGM + SFX sprites |
| State | Zustand (subscribeWithSelector) | Lightweight |

### Critical Wiring (Lenis ↔ ScrollTrigger)
```js
const lenis = new Lenis({ lerp: 0.1, anchors: true })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
```
Skip Lenis when `prefers-reduced-motion` is set; every GSAP effect checks the same media query.

### Performance Rules (from production studios)
1. **Single canvas** for multiple 3D sections (INK Games) — multiple canvases kill perf
2. **60fps budget** — keep per-frame work out of React render path; use mutable refs
3. **CSS 3D for non-WebGL sections** — fake perspective (cheaper than WebGL)
4. **gsap.matchMedia()** for desktop-only effects
5. **Self-host fonts, preload critical CSS** (Linear) — speed as brand
6. **Reduced-motion fallback** is non-negotiable

### Hackathon-Realistic Scope
- ✅ Lenis + GSAP ScrollTrigger scrollytelling (Scene 1→5)
- ✅ Framer Motion spring animations for UI
- ✅ One R3F scene (particle flow / timeline) — single canvas
- ✅ Howler ambient sound + typing SFX
- ✅ CSS 3D for the Fork split
- ⚠️ Custom shaders — only if teammate has GLSL experience
- ❌ WebGPU — too risky for 24–48h
- ❌ Multi-canvas 3D — perf trap

### Reference Implementations (open-source/documented)
- `MuhammedAlii/high-end` — Next.js 16 + Lenis + GSAP + R3F hero + mobile fallbacks
- `YusefNsar/r3f-webgpu-starter` — full stack reference (R3F v9, GSAP, Lenis, Zustand, Tailwind v4)
- Codrops: INK Games (single canvas), Trionn (GSAP+Three+Lenis+Audio), 3D product grid (shaders), scroll-driven 3D image tube
- Lalvar Mnatsakanyan's blog — Lenis↔ScrollTrigger wiring + reduced-motion pattern
