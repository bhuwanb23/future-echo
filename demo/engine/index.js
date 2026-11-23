/* ============================================================
   Future Echo — Experience Orchestrator
   The only module the UI talks to. Owns the profile, the state machine,
   and the four AI trigger points (Stage 2.5).

   Everything here is deterministic. In the real build the four trigger
   functions call the model; here they read the authored library, which is
   also the Stage 2.8 fallback path. That is deliberate: the fallback is
   exercised on every single run, so it can never rot.
   ============================================================ */

import { createProfile, applyInput, validateProfile, createStorage } from "./profile.js";
import { buildIdentity, identityNarration } from "./identity.js";
import { getFuture, futureConsequences, listFutures } from "./futures.js";
import { buildEcho, auditEchoPlan } from "./echo.js";
import { buildLetter, fallbackLetter, auditLetter } from "./letter.js";
import { suggestPromises, validatePromise, PROMISE_LIMIT } from "./promise.js";
import { capsuleDate, returnVisit, CAPSULE_DAYS } from "./capsule.js";
import { evaluateAll, evaluateLetter } from "./evaluate.js";
import { createAnalytics, EVENTS } from "./analytics.js";
import {
  createMachine,
  advance,
  deriveState,
  checkEnter,
  TransitionError,
  chapterForScreen,
  documentedBudget,
  fullBudget,
  judgeCutBudget,
} from "./experience.js";

/** Stage 2.5 — exactly four generation points. Everything else is authored. */
export const AI_TRIGGERS = [
  {
    id: 1,
    after: "reflection",
    inputs: ["dream", "fear", "path", "habit", "ageBracket"],
    outputs: ["archetype", "fearProfile", "becomingProfile"],
    stored: true,
  },
  {
    id: 2,
    after: "futureSelection",
    inputs: ["archetype", "fear", "futureSelection", "becomingProfile"],
    outputs: ["echoDialogue"],
    stored: true,
  },
  {
    id: 3,
    before: "letter",
    inputs: ["all previous context"],
    outputs: ["letter"],
    stored: true,
  },
  {
    id: 4,
    at: "promise",
    inputs: ["futureSelection", "fear", "dream"],
    outputs: ["promiseSuggestions"],
    stored: false,
  },
];

export class Experience {
  constructor({ profile, storage, now, analytics } = {}) {
    this.storage = storage || createStorage(typeof window !== "undefined" ? window : null);
    this.analytics = analytics || createAnalytics(typeof window !== "undefined" ? window : null, { now: now || (() => new Date()) });
    this.now = now || (() => new Date());
    this.profile = profile || this.storage.load() || createProfile();
    this.fallbacks = [];

    const state = deriveState(this.profile);
    this.machine = { ...createMachine(), state, history: [state] };
    this.storage.save(this.profile);
  }

  /** 5.9: ids and counts only. Never the dream, the fear or the promise text. */
  track(name, props = {}, options = {}) {
    return this.analytics ? this.analytics.record(name, props, options) : null;
  }

  /* ---------------- state ---------------- */

  get state() {
    return this.machine.state;
  }

  chapter(screenId) {
    return chapterForScreen(screenId);
  }

  advance() {
    this.machine = advance(this.machine, this.profile);
    return this.machine.state;
  }

  require(state) {
    if (this.state !== state) {
      throw new TransitionError("out_of_order", "Expected " + state + " but the journey is at " + this.state, {
        expected: state,
        actual: this.state,
      });
    }
  }

  persist() {
    this.storage.save(this.profile);
    return this.profile;
  }

  reset() {
    this.storage.clear();
    this.profile = createProfile();
    this.machine = createMachine();
    this.fallbacks = [];
    return this.profile;
  }

  snapshot() {
    return {
      state: this.state,
      profile: { ...this.profile },
      chapters: {
        documentedBudget: documentedBudget(),
        fullBudget: fullBudget(),
        judgeCut: judgeCutBudget(),
      },
      fallbacks: [...this.fallbacks],
    };
  }

  /* ---------------- reflection (5 inputs) ---------------- */

  input(patch) {
    this.profile = applyInput(this.profile, patch);
    const validation = validateProfile(this.profile);
    this.persist();
    return validation;
  }

  setInput(key, value) {
    return this.input({ [key]: value });
  }

  canAnalyse() {
    return validateProfile(this.profile).ok;
  }

  /* ---------------- trigger 1: identity ---------------- */

  analyse() {
    const validation = validateProfile(this.profile);
    if (!validation.ok) {
      throw new TransitionError(validation.errors[0].code, validation.errors[0].message, {
        errors: validation.errors,
      });
    }

    const identity = buildIdentity(this.profile);
    this.profile.archetype = identity;
    this.profile.fearProfile = identity.fear;
    this.profile.becomingProfile = identity.becoming;

    if (this.state === "REFLECTION") this.machine = { ...this.machine, state: "ANALYSIS", history: [...this.machine.history, "ANALYSIS"] };

    this.track(EVENTS.chapterCompleted, { chapter: "reflection" }, { once: true });
    this.persist();
    return identity;
  }

  /** The only identity output a user reads. No raw values. */
  narration() {
    return this.profile.archetype ? identityNarration(this.profile.archetype, this.profile.habit) : "";
  }

  /* ---------------- trigger 2: futures + echo ---------------- */

  futures() {
    return listFutures();
  }

  chooseFuture(futureId) {
    if (!this.profile.archetype) {
      throw new TransitionError("identity_missing", "Run analysis before choosing a future.");
    }
    const consequences = futureConsequences(futureId, this.profile.archetype);
    if (!consequences) throw new TransitionError("unknown_future", "Unknown future: " + futureId);

    this.profile.futureSelection = futureId;
    this.machine = { ...this.machine, state: "ECHO", history: [...this.machine.history, "FUTURE_EXPERIENCE", "ECHO"] };

    this.track(EVENTS.chapterCompleted, { chapter: "fracture" }, { once: true });
    this.track(EVENTS.futureSelected, { future: futureId }, { once: true });
    this.persist();
    return consequences;
  }

  startEcho() {
    if (!this.profile.futureSelection) {
      throw new TransitionError("future_not_selected", "Choose a future before meeting the Echo.");
    }

    const plan = buildEcho({
      identity: this.profile.archetype,
      futureId: this.profile.futureSelection,
      profile: this.profile,
    });
    const problems = auditEchoPlan(plan);
    if (problems.length) {
      this.fallbacks.push({ module: "echo", problems });
      plan.turns = buildEcho({
        identity: null,
        futureId: this.profile.futureSelection,
        profile: this.profile,
      }).turns;
    }

    this.profile.echoDialogue = plan.turns;
    if (this.state !== "ECHO") this.machine = { ...this.machine, state: "ECHO", history: [...this.machine.history, "ECHO"] };

    this.track(EVENTS.chapterCompleted, { chapter: "waiting" }, { once: true });
    // 5.9 success metric: the user stayed long enough to meet the Echo.
    this.track(EVENTS.reachedEcho, {}, { once: true });
    this.persist();
    return plan;
  }

  /* ---------------- trigger 3: letter ---------------- */

  writeLetter() {
    if (!this.profile.echoDialogue || !this.profile.echoDialogue.length) {
      throw new TransitionError("echo_missing", "The letter requires the conversation.");
    }

    let letter = buildLetter({
      profile: this.profile,
      identity: this.profile.archetype,
      futureId: this.profile.futureSelection,
    });

    // Stage 6.8 "otherwise regenerate" + 6.12 Level 2: if the assembled letter
    // fails its audit or the quality rubric, ship the static narrative instead.
    const audit = auditLetter(letter);
    const evaluation = evaluateLetter(letter, { profile: this.profile, identity: this.profile.archetype });
    if (audit.length || !evaluation.ok) {
      this.fallbacks.push({
        module: "letter",
        level: 2,
        problems: audit,
        quality: { voice: evaluation.voiceScore, personalization: evaluation.personalizationScore },
      });
      letter = fallbackLetter({
        profile: this.profile,
        identity: this.profile.archetype,
        futureId: this.profile.futureSelection,
      });
      letter.fallbackLevel = 2;
    }

    this.profile.letter = letter;
    if (this.state !== "LETTER") this.machine = { ...this.machine, state: "LETTER", history: [...this.machine.history, "LETTER"] };
    this.track(EVENTS.chapterCompleted, { chapter: "echo" }, { once: true });
    this.persist();
    return letter;
  }

  /** 5.9 letter read completion: called when the user leaves the letter. */
  markLetterRead() {
    if (!this.profile.letter) return null;
    this.track(EVENTS.letterRead, {}, { once: true });
    this.track(EVENTS.chapterCompleted, { chapter: "letter" }, { once: true });
    return this.analytics ? this.analytics.summary() : null;
  }

  /* ---------------- trigger 4: promise ---------------- */

  suggestPromises() {
    return suggestPromises({
      identity: this.profile.archetype,
      futureId: this.profile.futureSelection,
    });
  }

  makePromise(text) {
    if (!this.profile.letter) throw new TransitionError("letter_missing", "Make a promise after reading the letter.");
    const check = validatePromise(text);
    if (!check.ok) throw new TransitionError(check.code, check.message);

    this.profile.promise = check.value;
    if (this.state !== "PROMISE") this.machine = { ...this.machine, state: "PROMISE", history: [...this.machine.history, "PROMISE"] };
    this.track(EVENTS.promiseSubmitted, {}, { once: true });
    this.track(EVENTS.chapterCompleted, { chapter: "promise" }, { once: true });
    this.persist();
    return check.value;
  }

  /* ---------------- capsule + completion ---------------- */

  seal(days) {
    if (!this.profile.promise) throw new TransitionError("promise_missing", "Seal a promise before the capsule.");
    if (!CAPSULE_DAYS.includes(Number(days))) {
      throw new TransitionError("invalid_date", "Choose 30, 90 or 365 days.");
    }

    this.profile.capsuleDate = capsuleDate(Number(days), this.now());
    if (this.state !== "CAPSULE") this.machine = { ...this.machine, state: "CAPSULE", history: [...this.machine.history, "CAPSULE"] };
    this.track(EVENTS.capsuleCreated, { days: Number(days) }, { once: true });
    this.track(EVENTS.chapterCompleted, { chapter: "capsule" }, { once: true });
    this.persist();
    return this.profile.capsuleDate;
  }

  complete() {
    const check = checkEnter("COMPLETE", this.profile);
    if (!check.ok) throw new TransitionError(check.code, check.message);

    this.profile.completedAt = this.now().toISOString();
    this.profile.visits = Number(this.profile.visits || 0) + 1;
    this.machine = { ...this.machine, state: "COMPLETE", history: [...this.machine.history, "COMPLETE"] };
    this.track(EVENTS.chapterCompleted, { chapter: "ending" }, { once: true });
    this.persist();
    return this.profile;
  }

  returnVisit() {
    return returnVisit(this.profile, this.now());
  }

  /* ---------------- Stage 6.12 fallback notice ---------------- */

  /**
   * The copy the UI shows when a regeneration actually happened.
   * Returns null on the happy path so the notice never appears in demo.
   */
  fallbackNotice() {
    if (!this.fallbacks.length) return null;
    const last = this.fallbacks[this.fallbacks.length - 1];
    return {
      module: last.module,
      level: last.level || 1,
      copy:
        last.module === "letter"
          ? "A simpler version of this letter was sent."
          : "A quieter version of this moment was used.",
    };
  }

  /* ---------------- Stage 6.11 quality gate ---------------- */

  /**
   * Scores what was generated, against the same rubric the tests use.
   * The letter is gated at generation time (writeLetter), so a failing
   * letter is already replaced before it reaches this report.
   */
  quality() {
    return evaluateAll({
      letter: this.profile.letter,
      echo: this.profile.echoDialogue ? { turns: this.profile.echoDialogue } : null,
      promise: this.profile.promise || null,
      context: { profile: this.profile, identity: this.profile.archetype },
    });
  }

  /* ---------------- derived helpers for the UI ---------------- */

  consequences() {
    return this.profile.futureSelection
      ? futureConsequences(this.profile.futureSelection, this.profile.archetype)
      : null;
  }

  future() {
    return getFuture(this.profile.futureSelection);
  }

  static resume(options) {
    return new Experience(options);
  }
}

export {
  createProfile,
  validateProfile,
  createStorage,
  PROMISE_LIMIT,
  CAPSULE_DAYS,
  TransitionError,
  documentedBudget,
  fullBudget,
  judgeCutBudget,
};
