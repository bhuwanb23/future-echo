# Stage 5 — Technical Architecture

**Status:** ⚠️ Architecture documented and largely implemented. Deployment never performed.

## Exists

- `5.1`–`5.11` (system, scene engine, state, AI orchestration, prompts, persistence, performance, security, analytics, deployment)
- App: Next.js 16 static route, eleven Zustand stores, autosave, procedural audio manager, particle budget, analytics store
- CI added this session: typegen → typecheck → lint → build

## Missing work

- [ ] **P0 · S — Deploy it (5.10).** The plan specifies local → Vercel preview → production. None happened: no project, no URL, no env configuration, no deploy job. A single static route deploys in minutes; everything in Stages 9, 11 and 12 is blocked on it.
- [ ] **P1 · M — Provider interface or an explicit deterministic decision (5.4/5.5).** There is no `src/app/api/*`, no provider adapter, no prompt runtime. The only contracts live in `demo/engine/prompts.js`. Either build the interface (a `generate(engine, payload)` adapter behind the existing engines) or record "deterministic engines are the product" as an architectural decision and remove provider claims.
- [ ] **P1 · M — Scene lifecycle contract (5.2).** `experience-orchestrator.tsx` is a switch plus `AnimatePresence`; there is no guaranteed `previous.exit → next.preload → mount → next.enter`, no supersession handling, no per-scene audio teardown (audio is started from a store effect and keyed on scene string). Port the demo's engine or document the divergence in 5.11.
- [ ] **P2 · M — Versioned persistence (5.6).** Three unversioned keys: `future-echo-progress`, `future-echo-letter`, `future-echo-capsule`. No schema version, no migration, no user-facing recovery on corrupt data beyond a silent `catch`. The demo uses `future-echo.profile.v1` style keys.
- [ ] **P2 · S — Analytics that can answer something (5.9).** `analytics-store` is an in-memory `string[]`; nine events fire, zero KPIs, no persistence, no dev panel. 5.9 defines five events and two emotional KPIs. At minimum compute completion/funnel locally and log to `localStorage`.
- [ ] **P2 · M — Performance budgets (5.7).** Particle budget exists only for the Fracture canvas; there are no measured budgets, no LCP/INP numbers, no gating of audio or 3D on low-end devices.
- [ ] **P2 · S — Security headers (5.8).** `next.config.ts` sets no CSP, HSTS or referrer policy. Input length is clamped in Reflection (`max(200)`), but verify the Echo and letter paths reject oversized input the same way.

## Definition of done

Live URL, a recorded provider decision, a documented and enforced scene contract, versioned storage with migration, measurable analytics, and measured perf against a budget.

## Source docs

`06-development/stage-5-technical-architecture/` (5.1–5.12).
