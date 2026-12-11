/**
 * Stage 2 — Experience Architecture (2.1 / 2.3 / 2.6 / 2.11).
 *
 * This module is the app's single source of truth for *where the user is
 * allowed to be*. It ports the demo's `engine/experience.js` shape onto the
 * app's scene ids: a fixed scene order, one chapter per scene, an emotional
 * objective per chapter (2.3), the duration budgets (2.1 / 2.11), entry
 * guards (2.6), and a fail-closed check. The experience store consults this
 * module on every navigation; nothing may jump scenes without going through
 * `checkTransition`.
 *
 * Scene transition contract (2.1 / 5.2, as implemented here):
 *
 *   1. `setScene` validates the move against the legal-transition map and
 *      the entry guards. An illegal or unready move is refused and the
 *      current scene does not change (fail closed).
 *   2. Exactly one scene is mounted at a time. `AnimatePresence mode="wait"`
 *      plays the outgoing scene's `exit` animation to completion before the
 *      incoming scene mounts — there is no overlap. This is the app's
 *      equivalent of the demo engine's `exit → preload → mount → enter`
 *      order: scenes here are React components (the "preload" is the lazy
 *      `dynamic()` import, and "build" is the guard check), so a scene that
 *      fails its guard never unmounts the working one.
 *   3. On mount, the scene's own effect runs its `enter` behaviour (timers,
 *      audio, generated content). The store records entry time and history
 *      at this point, so measured dwell covers enter → exit, not the
 *      transition animation.
 *   4. Leaving a scene is the scene's unmount cleanup (clearing its timers
 *      and stopping its audio) — the app's `exit`.
 *
 * The demo engine guarantees the same ordering with explicit hooks
 * (`demo/scripts/scene-engine.js`); the two contracts differ in mechanism,
 * not in observable guarantees.
 */

/** Every navigable scene id in the app, in journey order. */
export const SCENE_ORDER = [
  "opening",
  "observatory",
  "reflection",
  "constellation",
  "fracture",
  "waiting-room",
  "echo",
  "letter",
  "promise",
  "finale",
  "return",
] as const;

export type SceneId = (typeof SCENE_ORDER)[number];

/** The ten scenes of the first journey. `return` is the Stage 2.9 replay scene. */
export const JOURNEY_SCENES = SCENE_ORDER.slice(0, 10) as readonly SceneId[];

export interface Chapter {
  id: string;
  title: string;
  scene: SceneId;
  /** Stage 2.3 emotional objective. No two adjacent chapters may share one. */
  emotion: string;
  /** Documented budget in seconds (2.1 table). */
  budgetSeconds: number;
  /** Judge-cut budget in seconds (2.11). */
  judgeCutSeconds: number;
}

/**
 * One chapter per scene. Budgets and judge-cut figures are the 2.11
 * tie-breaker values; `documentedBudget()` (780 s) excludes the ending
 * chapter exactly as 2.1's table does, and `fullBudget()` (815 s) adds it.
 */
export const CHAPTERS: readonly Chapter[] = [
  { id: "intro", title: "Intro", scene: "opening", emotion: "Curiosity", budgetSeconds: 45, judgeCutSeconds: 20 },
  { id: "observatory", title: "Observatory", scene: "observatory", emotion: "Wonder", budgetSeconds: 60, judgeCutSeconds: 30 },
  { id: "reflection", title: "Reflection", scene: "reflection", emotion: "Recognition", budgetSeconds: 90, judgeCutSeconds: 65 },
  { id: "weight", title: "The Weight You Carry", scene: "constellation", emotion: "Vulnerability", budgetSeconds: 45, judgeCutSeconds: 25 },
  { id: "fracture", title: "The Fracture", scene: "fracture", emotion: "Awe", budgetSeconds: 90, judgeCutSeconds: 50 },
  { id: "waiting", title: "Lost Futures", scene: "waiting-room", emotion: "Reflection", budgetSeconds: 90, judgeCutSeconds: 45 },
  { id: "echo", title: "The Echo", scene: "echo", emotion: "Connection", budgetSeconds: 180, judgeCutSeconds: 120 },
  { id: "letter", title: "The Letter", scene: "letter", emotion: "Meaning", budgetSeconds: 120, judgeCutSeconds: 70 },
  { id: "promise", title: "The Promise", scene: "promise", emotion: "Agency", budgetSeconds: 60, judgeCutSeconds: 30 },
  { id: "ending", title: "Ending", scene: "finale", emotion: "Hope", budgetSeconds: 35, judgeCutSeconds: 25 },
];

export const ENDING_BUDGET_SECONDS = 35;

export function documentedBudget(): number {
  return CHAPTERS.filter((chapter) => chapter.id !== "ending").reduce(
    (sum, chapter) => sum + chapter.budgetSeconds,
    0,
  );
}

export function fullBudget(): number {
  return CHAPTERS.reduce((sum, chapter) => sum + chapter.budgetSeconds, 0);
}

export function judgeCutBudget(): number {
  return CHAPTERS.reduce((sum, chapter) => sum + chapter.judgeCutSeconds, 0);
}

export function chapterForScene(scene: SceneId): Chapter | null {
  return CHAPTERS.find((chapter) => chapter.scene === scene) ?? null;
}

/** Stage 2.3 rule: no consecutive chapters share an emotional objective. */
export function auditEmotions(): string[] {
  const problems: string[] = [];
  for (let index = 1; index < CHAPTERS.length; index += 1) {
    if (CHAPTERS[index].emotion === CHAPTERS[index - 1].emotion) {
      problems.push(`consecutive chapters share emotion: ${CHAPTERS[index].title}`);
    }
  }
  return problems;
}

/** Flow integrity: every journey scene is mapped exactly once, in order. */
export function auditFlow(): string[] {
  const problems: string[] = [];
  const mapped = CHAPTERS.map((chapter) => chapter.scene);

  for (const scene of JOURNEY_SCENES) {
    if (!mapped.includes(scene)) problems.push(`unmapped scene: ${scene}`);
  }
  const seen = new Set<string>();
  for (const scene of mapped) {
    if (seen.has(scene)) problems.push(`duplicate scene: ${scene}`);
    seen.add(scene);
  }
  for (let index = 0; index < mapped.length; index += 1) {
    if (mapped[index] !== JOURNEY_SCENES[index]) {
      problems.push(`chapter order mismatch at ${index}: ${mapped[index]} (expected ${JOURNEY_SCENES[index]})`);
    }
  }
  for (const chapter of CHAPTERS) {
    if (!SCENE_ORDER.includes(chapter.scene)) problems.push(`chapter with unknown scene: ${chapter.id}`);
    if (chapter.budgetSeconds <= 0) problems.push(`chapter with no budget: ${chapter.id}`);
  }
  return problems;
}

/* ------------------------------------------------------------------ */
/* Legal transitions (2.6) — the only moves `setScene` may make.       */
/* ------------------------------------------------------------------ */

/**
 * Forward moves follow `SCENE_ORDER`. The extra edges are the ones the UI
 * legitimately uses: back-navigation within reflection/constellation,
 * `finale → return` and `return → finale` (2.9), and the reset edges back
 * to `opening`. Everything else is refused.
 */
export const LEGAL_TRANSITIONS: Readonly<Record<SceneId, readonly string[]>> = {
  opening: ["observatory"],
  observatory: ["reflection"],
  reflection: ["observatory", "constellation"],
  constellation: ["reflection", "fracture"],
  fracture: ["waiting-room"],
  "waiting-room": ["echo"],
  echo: ["letter"],
  letter: ["promise"],
  promise: ["finale"],
  finale: ["return", "opening"],
  return: ["finale", "opening"],
};

export function isLegalTransition(from: SceneId, to: string): boolean {
  return (LEGAL_TRANSITIONS[from] ?? []).includes(to);
}

/* ------------------------------------------------------------------ */
/* Entry guards (2.6) — a scene may only be entered once the journey   */
/* state it depends on exists. Mirrors `GUARDS` in the demo engine.    */
/* ------------------------------------------------------------------ */

export interface JourneyState {
  /** Five reflection inputs are present (vision, fear, path, habit, age). */
  reflectionComplete: boolean;
  /** Identity has been derived (archetype assigned). */
  identityDerived: boolean;
  /** A future has been chosen. */
  futureSelected: boolean;
  /** The Echo conversation has been generated/completed. */
  echoComplete: boolean;
  /** The letter has been generated. */
  letterGenerated: boolean;
  /** A valid promise has been made. */
  promiseMade: boolean;
  /** The time capsule has been sealed. */
  capsuleSealed: boolean;
}

export interface GuardResult {
  ok: boolean;
  code?: string;
  message?: string;
}

const pass: GuardResult = { ok: true };
const fail = (code: string, message: string): GuardResult => ({ ok: false, code, message });

export const ENTRY_GUARDS: Readonly<
  Record<SceneId, (state: JourneyState) => GuardResult>
> = {
  opening: () => pass,
  observatory: () => pass,
  reflection: () => pass,
  constellation: (state) =>
    state.reflectionComplete
      ? pass
      : fail("reflection_incomplete", "All five inputs are required before the constellation can form."),
  fracture: (state) =>
    state.identityDerived
      ? pass
      : fail("identity_missing", "Identity must be derived before a future can be shown."),
  "waiting-room": (state) =>
    state.futureSelected
      ? pass
      : fail("future_not_selected", "Choose a future first."),
  echo: (state) =>
    state.futureSelected
      ? pass
      : fail("future_not_selected", "The Echo only appears after a future is chosen."),
  letter: (state) =>
    state.echoComplete
      ? pass
      : fail("echo_missing", "The letter is written after the conversation, never before."),
  promise: (state) =>
    state.letterGenerated
      ? pass
      : fail("letter_missing", "No letter, no promise."),
  finale: (state) =>
    state.capsuleSealed
      ? pass
      : fail("capsule_missing", "The capsule must be sealed before the ending."),
  // The return visit is only meaningful once a capsule exists (2.9).
  return: (state) =>
    state.capsuleSealed
      ? pass
      : fail("capsule_missing", "There is no sealed capsule to return to yet."),
};

export function checkEnter(scene: string, state: JourneyState): GuardResult {
  const guard = ENTRY_GUARDS[scene as SceneId];
  if (!guard) {
    return fail("unknown_scene", `Unknown scene: ${scene}`);
  }
  return guard(state);
}

export interface TransitionResult {
  ok: boolean;
  code?: string;
  message?: string;
}

/**
 * Fail-closed transition check. A move is allowed only when it is a legal
 * edge from the current scene **and** the destination's entry guard passes.
 * The one exception: `finale → opening` and `return → opening` are the
 * "begin again" reset edges — resetting clears journey state first, so the
 * guard is not consulted (the store handles the reset before re-checking).
 */
export function checkTransition(
  from: SceneId,
  to: string,
  state: JourneyState,
): TransitionResult {
  if (!(SCENE_ORDER as readonly string[]).includes(to)) {
    return { ok: false, code: "unknown_scene", message: `Unknown scene: ${to}` };
  }
  if (to === "opening" && (from === "finale" || from === "return")) {
    return { ok: true };
  }
  if (!isLegalTransition(from, to)) {
    return {
      ok: false,
      code: "illegal_transition",
      message: `Cannot move from ${from} to ${to}.`,
    };
  }
  const guard = checkEnter(to, state);
  if (!guard.ok) {
    return { ok: false, code: guard.code, message: guard.message };
  }
  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Resume derivation (2.6 / 2.7) — furthest legal scene for saved     */
/* progress. A completed journey resumes on the return visit (2.9).   */
/* ------------------------------------------------------------------ */

export function deriveScene(state: JourneyState): SceneId {
  if (state.capsuleSealed) return "return";
  if (state.promiseMade) return "promise";
  if (state.echoComplete) return "letter";
  if (state.futureSelected) return "echo";
  if (state.identityDerived) return "fracture";
  if (state.reflectionComplete) return "constellation";
  return "opening";
}

export function progressFor(scene: SceneId): number {
  const index = (SCENE_ORDER as readonly string[]).indexOf(scene);
  if (index === -1) return 0;
  const journeyIndex = Math.min(index, JOURNEY_SCENES.length - 1);
  return Math.round((journeyIndex / (JOURNEY_SCENES.length - 1)) * 100);
}

/* ------------------------------------------------------------------ */
/* Pacing (2.11) — measured dwell per scene vs the documented and     */
/* judge-cut budgets. `dwellMs` is recorded by the experience store.  */
/* ------------------------------------------------------------------ */

export interface ScenePacing {
  scene: SceneId;
  chapter: string;
  emotion: string;
  /** Total time spent in this scene during the run, seconds. */
  measuredSeconds: number;
  budgetSeconds: number;
  judgeCutSeconds: number;
  overBudget: boolean;
  overJudgeCut: boolean;
}

export interface RunReport {
  scenes: ScenePacing[];
  measuredSeconds: number;
  documentedBudgetSeconds: number;
  fullBudgetSeconds: number;
  judgeCutBudgetSeconds: number;
  withinJudgeCut: boolean;
}

export function buildRunReport(dwellMs: Partial<Record<SceneId, number>>): RunReport {
  const scenes: ScenePacing[] = CHAPTERS.map((chapter) => {
    const measuredSeconds = Math.round(((dwellMs[chapter.scene] ?? 0) / 1000) * 10) / 10;
    return {
      scene: chapter.scene,
      chapter: chapter.title,
      emotion: chapter.emotion,
      measuredSeconds,
      budgetSeconds: chapter.budgetSeconds,
      judgeCutSeconds: chapter.judgeCutSeconds,
      overBudget: measuredSeconds > chapter.budgetSeconds,
      overJudgeCut: measuredSeconds > chapter.judgeCutSeconds,
    };
  });

  const measuredSeconds =
    Math.round(scenes.reduce((sum, scene) => sum + scene.measuredSeconds, 0) * 10) / 10;
  const judge = judgeCutBudget();

  return {
    scenes,
    measuredSeconds,
    documentedBudgetSeconds: documentedBudget(),
    fullBudgetSeconds: fullBudget(),
    judgeCutBudgetSeconds: judge,
    withinJudgeCut: measuredSeconds <= judge,
  };
}
