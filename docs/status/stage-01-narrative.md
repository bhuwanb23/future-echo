# Stage 1 — Narrative Production

**Status:** ✅ Documents complete. ⚠️ The app has drifted from them.

## Exists

- Screenplay parts 1–6 (`04-production-planning/stage-1-narrative-production/`)
- Echo dialogue engine, letter generation system, copy system inventory docs
- `demo/data/*.json` — copy, archetypes, dialogue, letter templates as usable data
- App modules: `modules/echo/dialogue-engine.ts`, `modules/letters/*`

## Missing work

- [ ] **P0 · M — One source of truth for copy.** The same lines now live in three places: `demo/data/copy-system.json`, the demo engine strings, and the app's TS modules. A copy fix must be made twice or the demo and product drift. Decide the canonical store (recommended: the app modules, exported as JSON for the demo), redirect the others, and add a check that the demo's narrative fixtures match.
- [ ] **P1 · S — Echo never quotes the dream.** `modules/echo/dialogue-engine.ts` has a ternary whose two branches are identical strings, so the dream input is accepted and discarded. Stage 6.7 requires the memory beats to quote the user's own words. Fix the branch and add a test that the dream substring appears.
- [ ] **P1 · M — Letter variance audit.** Only `gratitude` changes by future; `truth`, `becoming` and `closing` are canonical constants, and recognition/fear vary by inputs. The demo's "eight parts, 401–444 words across 18 variants" claim does not describe the app. Enumerate archetype × fear × future, record word counts and repeated-block overlap, and decide whether more variation is needed for the letter to feel personal.
- [ ] **P2 · S — Timing sheet.** Echo auto-advances every 6000 ms and the letter marks "fully read" after 9000 ms, both hardcoded. Stage 1 defines pause durations; move them into one config consumed by the scenes.
- [ ] **P1 · S — Character-voice fixes from the Stage 0 review.** Remove "journey" from Echo-adjacent copy (`experience-error-boundary.tsx:33`, `modules/future/memory-fragments.ts:46`) — the demo guardrail bans that word; replace `You are a ${archetype}.` in `modules/letters/blocks.ts:14` with evidence-based phrasing, because Narrative Law 3 forbids telling the user who they are (see `docs/04-production-planning/stage-0-validation/0.7-contradiction-re-review.md` §5–6).
- [ ] **P2 · S — Microlabel bug.** `scenes/echo/EchoScene.tsx` labels the last button "Return to the beginning" but navigates to the letter. Fix the label or the target.

## Definition of done

One canonical copy source consumed by both app and demo, Echo quoting real user input, per-variant letter report on file, timing in config, no mismatched CTA labels.

## Source docs

`04-production-planning/stage-1-narrative-production/` (all six files), `demo/data/`.
