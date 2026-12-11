# Stage 6 — AI Intelligence

**Status:** ❌ The strongest layer in the repo — and it did not ship. The demo has guardrails, evaluation and fallback; the app has fragments.

## Exists

- `6.1`–`6.13` (philosophy, prompt architecture, seven engines, guardrails, evaluation, fallback)
- Demo: `engine/prompts.js` (seven contracts with validators), `engine/evaluate.js` (five scores + thresholds + `regenerate`), `engine/guardrails.js` (seven categories), `engine/intelligence.test.mjs` (26 tests)
- App: `modules/letters/letter-evaluator.ts` (issue list + score), `modules/letters/rules.ts` (nine forbidden prediction patterns), deterministic engines for identity/fear/future/echo/letter/promise

## Missing work

- [ ] **P0 · M — Guardrails parity.** The app has no equivalent of `guardrails.js`. The Echo has no output validation at all; the letter checks only prediction patterns. Voice rules (no exclamation, no "journey", no AI self-reference), certainty, instruction, medical, financial, legal and ultimatum categories are unenforced in the product.
- [ ] **P0 · M — Fallback chain (6.12).** Level 1 authored library / Level 2 static narrative / Level 3 user-facing notice. The app's `modules/fallback/` was dead code and was removed this session; nothing replaces it. Port the demo's three tiers, or state that generated output cannot fail and delete the fallback claims from the submission docs.
- [ ] **P1 · M — Real evaluation (6.11).** `evaluateLetter` returns `100 − 15 × issues`; there is no five-score rubric, no thresholds, no `regenerate`. It also prints raw issue text into the UI ("Quality check: …"), which is developer copy in a product surface. Move it behind a dev flag and implement the rubric.
- [ ] **P1 · M — Prompt contracts in the app.** If any provider is added later, the seven schemas/validators must exist in `src/` (today they are demo-only). Port them behind a `src/prompts/` module so the contract and the authored adapter are the same shape.
- [ ] **P1 · S — Personalization depth (6.7).** Echo does not quote the dream (dead ternary); the letter asserts identity as a bare label ("You are a creator."). Run the 6.8 rubric against every archetype × fear × future and fix the weakest surface.
- [ ] **P2 · S — Record the provider position.** No key, route, cost or latency budget exists. Either add a provider behind the contracts or make "no model at runtime, fully authored narrative engine" an explicit, defensible claim in the README, Devpost and pitch.

## Definition of done

One shared guardrail module used by Echo and letter, the three-level fallback chain live, a rubric with thresholds gating the letter, prompt contracts in `src/`, and a written provider position.

## Source docs

`06-development/stage-6-ai-intelligence/` (6.1–6.14), `demo/engine/{prompts,evaluate,guardrails}.js`.
