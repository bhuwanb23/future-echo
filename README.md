# Future Echo

**Meet the person you're becoming.**

Future Echo is an interactive narrative experience about identity, fear, becoming, and your future self. You reflect on a dream and a fear, watch your present self assemble as a constellation, step through the Fracture into three possible futures, meet the future self who chose one of them, receive a letter from that future, and leave a promise sealed in a time capsule.

It is not a goal tracker and it is not a chatbot. The narrative is handcrafted; personalization is produced by deterministic engines (identity → fear → becoming → future → Echo → letter → promise) so the same inputs always produce the same, testable experience.

## Repository layout

| Path | What it is |
|---|---|
| [`future-echo/`](future-echo/) | **The product.** Next.js 16 + React 19 + TypeScript + Tailwind CSS 4. Start here to run the experience. |
| [`demo/`](demo/) | Framework-free vanilla-JS prototype that made the design docs falsifiable — 118 passing unit tests, screen registry, design-system spec. Not the product; see its README. |
| [`docs/`](docs/) | The full planning corpus (105 files): discovery, narrative Bibles, Stages 0–7 architecture and AI-intelligence design, plus the phase status backlog. |
| [`STATUS.md`](STATUS.md) | Honest stage-by-stage status: what the build plan promised vs. what exists today, with evidence. Read this before trusting any older "completion" doc. |

## Run it

```bash
cd future-echo
npm install
cp .env.example .env.local   # optional; enables NEXT_PUBLIC_DEMO_MODE
npm run dev                  # http://localhost:3000
```

Checks (also run in CI):

```bash
npm run typecheck   # next typegen + tsc --noEmit
npm test            # narrative content suite
npm run lint
npm run build
```

Set `NEXT_PUBLIC_DEMO_MODE=true` to seed a sample profile (Creator / Brave) on first load — useful for judging demos without typing.

The demo prototype needs no dependencies:

```bash
cd demo && node --test engine/*.test.mjs scripts/*.test.mjs plan/*.test.mjs system/*.test.mjs screens/*.test.mjs
```

## Experience flow

Opening → Observatory → Reflection (dream, fear, path, habit, age) → Constellation → Fracture → Future selection (Familiar / Brave / Waiting) → Waiting Room → Echo → Letter → Promise → Time Capsule → Finale.

## Tech stack

- **App:** Next.js (Turbopack), React 19, TypeScript (strict), Tailwind CSS 4
- **State:** Zustand stores, localStorage autosave/restore
- **Motion/visuals:** Framer Motion, GSAP, Three.js / React Three Fiber (Fracture particles), canvas starfields
- **Audio:** procedural WebAudio scene themes (no audio files to host), persisted volume/mute
- **Engines:** deterministic TypeScript modules in `future-echo/src/modules/` — no model provider required to run

## Documentation

- Product architecture & AI system: [`future-echo/docs/`](future-echo/docs/)
- Submission package (Devpost, judge script, video script, launch checklist): [`future-echo/docs/DEVPOST_SUBMISSION.md`](future-echo/docs/DEVPOST_SUBMISSION.md)
- Design/production planning corpus: [`docs/README.md`](docs/README.md)
- Current status & known gaps: [`STATUS.md`](STATUS.md)

## License

MIT — see [`LICENSE`](LICENSE).
