# Stage 11 — Hackathon Submission Package

**Status:** ⚠️ Written, but not submittable: no URL, no tag, no video.

## Exists

- `DEVPOST_SUBMISSION.md` — pitch, problem, solution, innovation, screenshot list
- `PRESENTATION_DECK.md`, `JUDGE_SCRIPT.md`, `DEMO_VIDEO_SCRIPT.md`
- Root README, LICENSE, STATUS, CONTRIBUTING, CODE_OF_CONDUCT (added/verified this session)

## Missing work

- [ ] **P0 · S — Deployed URL.** Devpost cannot be completed without one. See Stage 5. Deploy, then put the link in the root README, `DEVPOST_SUBMISSION.md` and the GitHub repo "About" field.
- [ ] **P0 · S — `v1.0.0` tag and release.** An earlier commit claims a tag that does not exist (`git tag -l` is empty). Tag the release only after the Promise/Capsule fix and the deploy, then publish a GitHub release from `RELEASE_NOTES.md`.
- [ ] **P1 · S — Video link and assets.** Devpost requires the video; the script exists, the recording does not (Stage 9).
- [ ] **P1 · S — Complete the Devpost fields.** Built-with list must match `package.json` (drop removed deps), team/author details, "try it out" instructions verified on a clean machine (`git clone` → `npm ci` → `npm run build` → start), and the demo-mode note.
- [ ] **P1 · S — State the deterministic-engine position in the submission.** The pitch implies AI generation; the shipped product is authored engines with no model. Say it plainly ("no model at runtime; the narrative engine is deterministic and the fallback is the demo") so the technical judge does not discover it as a gap.
- [ ] **P1 · S — Fix the "AI-powered" claim.** Lead with the three-part statement: handcrafted narrative, deterministic multi-stage personalization engine, no model at request time. "AI-powered" as the opening claim is unsupported by the build and contradicts the in-world fiction that the Echo is not an AI (`0.7-contradiction-re-review.md` §12).
- [ ] **P2 · S — Judge-facing repository polish.** Pin the two or three files worth reading (`STATUS.md`, `docs/status/README.md`, `src/modules/`), verify all relative links resolve, and confirm the repo has a description, topics and a screenshot in the About panel.

## Definition of done

Submission draft is complete and internally consistent, the URL loads for an anonymous visitor, the tag matches the release notes, and the video is linked.

## Source docs

Master plan Stage 11, `future-echo/docs/DEVPOST_SUBMISSION.md`.
