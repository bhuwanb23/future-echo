# Status Backlog — Phase by Phase

This folder turns [`../../STATUS.md`](../../STATUS.md) into a work queue. `STATUS.md` is the snapshot ("where we are"); these files are the backlog ("what is missing, one phase at a time").

One file per stage of the [Master Execution Plan](../04-production-planning/master-execution-plan.md). Work proceeds one file at a time; when an item is finished, tick it here and update the corresponding row in `STATUS.md`.

## How to use a phase file

Every phase file has the same shape:

- **Status** — one line, honest.
- **Exists** — evidence with paths, so nobody re-builds what is already there.
- **Missing work** — checkboxes, each with a priority and a size.
- **Definition of done** — the bar for calling the phase closed.
- **Source docs** — where the requirement is written.

Priority: **P0** blocks shipping or is actively broken · **P1** needed for the submission to be credible · **P2** polish or documentation debt.
Size: **S** under a day · **M** one to three days · **L** more than three days.

## The phases

| Stage | File | Status | Blocking issue |
|---|---|---|---|
| 0 | [Validation & Scope](stage-00-validation.md) | ⚠️ Analysis done, gate conditional | Tier A 7/9 — re-run gate now that the flow is reachable |
| 1 | [Narrative Production](stage-01-narrative.md) | ✅ Done | Canonical `src/content`, nine-turn Echo, 630-variant letters; demo runtime frozen |
| 2 | [Experience Architecture](stage-02-experience-architecture.md) | ✅ Done | Full flow reachable; return visit + fail-closed guards; 22 app tests |
| 3 | [Visual Design System](stage-03-visual-design-system.md) | ⚠️ Parallel systems | App uses ad-hoc tokens, not FEDS |
| 4 | [UX & Screen Design](stage-04-ux-screen-design.md) | ⚠️ Prototype only | No Figma artifact, no mobile pass |
| 5 | [Technical Architecture](stage-05-technical-architecture.md) | ⚠️ Partial | Never deployed |
| 6 | [AI Intelligence](stage-06-ai-intelligence.md) | ❌ Regressed in app | Guardrails and fallbacks absent from the shipped app |
| 7 | [Development](stage-07-development.md) | ⚠️ Built | Promise scene wired (Phase 2); scene/store/UI tests still thin |
| 8 | [Polish](stage-08-polish.md) | ⚠️ Procedural only | Zero audio assets vs 7 in the manifest |
| 9 | [Judge Experience](stage-09-judge-experience.md) | ⚠️ Text done | No video, stale screenshots |
| 10 | [Evaluation & Testing](stage-10-evaluation-testing.md) | ❌ Asserted | No app tests, no a11y run, no user sessions |
| 11 | [Submission Package](stage-11-submission.md) | ⚠️ Draft | No URL, no tag, no video link |
| 12 | [Release Gate](stage-12-release-gate.md) | ❌ Not run | No red-team or judge simulation record |

## Recommended working order

Dependencies decide the order, not the stage numbers:

1. ~~**Stage 7 blocker first — make the full journey reachable**~~ — done in Phase 2: the real Promise scene is wired, the placeholder deleted, and Promise → Capsule → Finale is browser-verified.
2. ~~**Stage 2 guards + return visit**~~ — done in Phase 2 (`src/experience/flow.ts`, `ReturnScene`); see `2.12-stage-2-completion.md`.
3. **Stage 5 deployment** — a live URL unblocks Stage 9, 11 and 12 at once.
4. **Stage 6 guardrails + fallbacks** — the submission claims safety and fallback behaviour that the shipped app does not have.
5. **Stage 10 tests and accessibility** — the smallest honest evidence base before submission.
6. ~~**Stage 1 copy source of truth**~~ — done: edit `future-echo/src/content/` and run `npm run content:export`.
7. Stages 3, 4, 8, 9, 11, 12 — polish and packaging, once the experience is trustworthy.

Stage 0's analysis is complete; its gate re-runs automatically now that the flow is reachable. Stage 2 is closed; the remaining full first-journey browser walkthrough is tracked under Stage 10.

## Rule

A phase is not "done" because a document says it is. It is done when the checkboxes are empty and the evidence path still resolves in the current build.
