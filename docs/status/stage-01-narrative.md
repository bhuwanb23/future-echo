# Stage 1 — Narrative Production

**Status:** ✅ Done. The product authors every narrative string in one store, the Echo quotes the user's own words, and 11 tests enforce the rules in CI.

**Close-out record:** [`1.0-stage-1-completion.md`](../04-production-planning/stage-1-narrative-production/1.0-stage-1-completion.md) (copy inventory, letter variant report, verification, residual items).

## Exists

- Screenplay parts 1–6 (`04-production-planning/stage-1-narrative-production/`)
- Echo dialogue engine, letter generation system, copy system inventory docs
- `demo/data/*.json` — copy, archetypes, dialogue, letter templates as usable data
- **Canonical narrative store:** `future-echo/src/content/{voice,quote,echo,letters,copy,fragments,timing,index}.ts`
- **App engines consume it:** `modules/echo/dialogue-engine.ts`, `modules/letters/*`, every scene's copy
- **Generated snapshot:** `demo/data/canonical-content.json` (`npm run content:export`)
- **Tests:** `future-echo/src/content/content.test.ts` (11), `demo/engine/narrative-parity.test.mjs` (3)

## Missing work

- [x] **P0 · M — One source of truth for copy.** `src/content/` is canonical; scenes render `COPY.*`, engines read authored blocks, and the export script writes the demo snapshot. The app-side copy no longer exists twice. The demo runtime stays frozen (archive), but its suite now checks the snapshot contract and the banned-word rules.
- [x] **P1 · S — Echo never quotes the dream.** Rebuilt as nine turns in the canonical order. Turn 2 wraps `quoteExcerpt(dream)` in quotation marks; empty input falls back to authored copy; ids are deterministic. Tested across all 630 profile combinations.
- [x] **P1 · M — Letter variance audit.** Eight authored blocks; recognition varies by stage, identity by archetype + habit + quoted dream, fear by type + quoted fear, turning point/gratitude by future, gratitude also by archetype. All 630 combinations are valid and 405–437 words; report in the close-out record.
- [x] **P2 · S — Timing sheet.** Opening, Echo arrival/cadence, letter read marker, Fracture and Waiting Room phases live in `content/timing.ts`; `motion/*` re-exports them.
- [x] **P1 · S — Character-voice fixes.** "journey" removed from the error boundary and the memory fragment title ("Untaken Path"); `You are a ${archetype}.` removed. `content/voice.ts` holds the ban lists and the tests walk every authored string.
- [x] **P2 · S — Microlabel bug.** The Echo's final CTA is "Open The Letter" and reaches the letter.

## Definition of done

One canonical copy source consumed by the app, Echo quoting real user input, per-variant letter report on file, timing in config, no mismatched CTA labels. ✅ — with one deliberate exception: the archived demo engine is not rewired to the snapshot; its tests enforce parity instead (see close-out §5).

## Residual (not Stage 1)

Guardrails/rubric → Stage 6. Echo pacing control and promise wiring → Stage 7. Browser visual QA → Stage 8/10.

## Source docs

`04-production-planning/stage-1-narrative-production/` (all files, plus `1.0-stage-1-completion.md`), `demo/data/`.
