import { create } from "zustand";
import {
  checkTransition,
  deriveScene,
  type JourneyState,
  type SceneId,
} from "@/experience/flow";
import { useProfileStore } from "@/stores/profile-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useFutureStore } from "@/stores/future-store";
import { useEchoStore } from "@/stores/echo-store";
import { useLetterStore } from "@/stores/letter-store";

/**
 * Stage 2.6 state architecture: one guarded navigation store.
 *
 * `setScene` is fail-closed — it consults the legal-transition map and the
 * destination's entry guard (`src/experience/flow.ts`) and refuses the move
 * (returning `false`, current scene unchanged) when either fails. There is
 * no unguarded scene setter. The store also records navigation history and
 * per-scene dwell time, which feed the Stage 2.11 pacing report.
 */

export interface TransitionRejection {
  from: SceneId;
  to: string;
  code: string;
  message: string;
}

interface ExperienceState {
  currentScene: SceneId;
  history: SceneId[];
  visitedScenes: SceneId[];
  startedAt: number | null;
  enteredAt: number | null;
  dwellMs: Partial<Record<SceneId, number>>;
  lastRejection: TransitionRejection | null;

  /** Returns true when the move was applied, false when it was refused. */
  setScene: (scene: string) => boolean;
  /** Resume support: jump to the furthest legal scene for saved progress. */
  resume: (options?: { capsuleSealed?: boolean }) => SceneId;
  resetJourney: () => void;
}

/**
 * Reads the journey state the guards depend on from the domain stores.
 * Kept in the experience store (not the flow module) so `flow.ts` stays
 * pure and unit-testable.
 */
export function readJourneyState(
  options: { capsuleSealed?: boolean } = {},
): JourneyState {
  const profile = useProfileStore.getState().profile;
  const identity = useIdentityStore.getState();
  const future = useFutureStore.getState();
  const echo = useEchoStore.getState();
  const letter = useLetterStore.getState();

  const reflectionComplete = Boolean(
    profile &&
      profile.dream.trim().length >= 10 &&
      profile.fear.trim().length >= 1 &&
      profile.path.trim().length > 0 &&
      profile.habit.trim().length > 0 &&
      profile.ageBracket.trim().length > 0,
  );

  const capsuleSealed =
    options.capsuleSealed ??
    Boolean(future.promise?.reminderDate && future.promise.text.trim().length > 0);

  return {
    reflectionComplete,
    identityDerived: Boolean(identity.archetype),
    futureSelected: Boolean(future.selectedFuture),
    echoComplete:
      echo.dialogue.length > 0 &&
      (echo.runtimeState === "LETTER_TRANSITION" || echo.currentIndex >= echo.dialogue.length - 1),
    letterGenerated: Boolean(letter.letterContext),
    promiseMade: Boolean(future.promise && future.promise.text.trim().length >= 8),
    capsuleSealed,
  };
}

function now(): number {
  return typeof performance !== "undefined" ? performance.now() : Date.now();
}

export const useExperienceStore = create<ExperienceState>((set, get) => ({
  currentScene: "opening",
  history: ["opening"],
  visitedScenes: ["opening"],
  startedAt: null,
  enteredAt: null,
  dwellMs: {},
  lastRejection: null,

  setScene: (scene) => {
    const state = get();
    const result = checkTransition(state.currentScene, scene, readJourneyState());
    if (!result.ok) {
      set({
        lastRejection: {
          from: state.currentScene,
          to: scene,
          code: result.code ?? "rejected",
          message: result.message ?? "Transition rejected.",
        },
      });
      return false;
    }

    const at = now();
    const dwellMs = { ...state.dwellMs };
    if (state.enteredAt !== null) {
      dwellMs[state.currentScene] =
        (dwellMs[state.currentScene] ?? 0) + Math.max(0, at - state.enteredAt);
    }

    const next = scene as SceneId;
    set({
      currentScene: next,
      history: [...state.history, next],
      visitedScenes: state.visitedScenes.includes(next)
        ? state.visitedScenes
        : [...state.visitedScenes, next],
      startedAt: state.startedAt ?? at,
      enteredAt: at,
      dwellMs,
      lastRejection: null,
    });
    return true;
  },

  resume: (options) => {
    const target = deriveScene(readJourneyState(options));
    const state = get();
    if (target === state.currentScene) return target;

    // Boot resume is a restore, not a user navigation: it must land on the
    // derived scene even though it may not be a legal edge from `opening`.
    const at = now();
    set({
      currentScene: target,
      history: [target],
      visitedScenes: [target],
      startedAt: at,
      enteredAt: at,
      lastRejection: null,
    });
    return target;
  },

  resetJourney: () => {
    set({
      currentScene: "opening",
      history: ["opening"],
      visitedScenes: ["opening"],
      startedAt: null,
      enteredAt: null,
      dwellMs: {},
      lastRejection: null,
    });
  },
}));
