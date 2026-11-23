# Tech Stack & Architecture

> Phase: Technical planning | Status: Validated (no code yet)

---

## Validated Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15/16 App Router + TS | SSR, routing, Vercel deploy |
| Styling | Tailwind CSS v4 (CSS-first @theme) | Fast, consistent |
| Smooth scroll | Lenis 1.3 | Hijacks wheel, smooth position |
| Scroll-driven anim | GSAP 3.13+ + ScrollTrigger | SplitText now free (was paid) |
| React↔GSAP glue | @gsap/react `useGSAP` | Clean lifecycle |
| 3D | Three.js + @react-three/fiber v9 + Drei | React 19 compatible |
| UI motion | Framer Motion / Motion | Spring physics, layout |
| Audio | Howler.js | BGM + SFX sprites |
| State | Zustand (subscribeWithSelector) | Lightweight |

---

## Critical Wiring — Lenis ↔ ScrollTrigger

```js
const lenis = new Lenis({ lerp: 0.1, anchors: true })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
```

- Skip Lenis when `prefers-reduced-motion` is set
- Every GSAP effect checks the same media query

---

## Performance Rules (from production studios)

1. **Single canvas** for multiple 3D sections (INK Games) — multiple canvases kill perf; browsers limit WebGL contexts
2. **60fps budget** — keep per-frame work out of React render path; use mutable refs
3. **CSS 3D for non-WebGL sections** — fake perspective with rotation + inner translate (cheaper than WebGL)
4. **gsap.matchMedia()** for desktop-only effects
5. **Self-host fonts, preload critical CSS** (Linear's approach) — speed as brand
6. **Reduced-motion fallback** is non-negotiable (accessibility + perf)

---

## Hackathon-Realistic Scope

### Build (✅)
- Lenis + GSAP ScrollTrigger scrollytelling (Scene 1→7)
- Framer Motion spring animations for UI (cards, letter reveal)
- One R3F scene (particle flow / timeline) — single canvas
- Howler ambient sound + typing SFX
- CSS 3D for the Fork split

### Maybe (⚠️ — only if teammate has experience)
- Custom shaders via glslify pipeline

### Skip (❌ — too risky for 24–48h)
- WebGPU (cutting edge, unproven in hackathon)
- Multi-canvas 3D (perf trap)

---

## Reference Implementations (open-source / documented)

| Resource | What It Is |
|---|---|
| `MuhammedAlii/high-end` | Next.js 16 + Lenis + GSAP + R3F hero + mobile fallbacks (production-ready template) |
| `YusefNsar/r3f-webgpu-starter` | Full stack reference: R3F v9, GSAP, Lenis, Zustand, Tailwind v4 |
| Codrops — INK Games | Single canvas for multiple 3D sections |
| Codrops — Trionn | GSAP + Three.js + Lenis + Web Audio coordination |
| Codrops — 3D Product Grid | Custom shaders via glslify pipeline |
| Codrops — Scroll-Driven 3D Image Tube | R3F + shaders + inertial motion |
| Lalvar Mnatsakanyan's blog | Lenis↔ScrollTrigger wiring + reduced-motion pattern |
| dev.to — "Build an award Winning 3D Website" | Next.js + Three.js + GSAP + Lenis tutorial |

---

## Scene → Tech Mapping

| Scene | Tech |
|---|---|
| 1 The Mirror | Framer Motion fade-in, Howler ambient, single input |
| 2 Present Self Map | Framer Motion node animation, SVG constellation |
| 3 The Fork | GSAP ScrollTrigger + CSS 3D split (or R3F single canvas) |
| 4 Meet Future Self | Framer Motion room reveal, typewriter text |
| 5 Letter | Framer Motion card flip, staggered text |
| 6 Regret Mirror | GSAP age slider, ScrollTrigger scrub |
| 7 Time Capsule | Form + localStorage + shareable link generation |
