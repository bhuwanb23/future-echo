import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useLetterStore } from "@/stores/letter-store";
import { useEchoStore } from "@/stores/echo-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { useExperienceStore } from "@/stores/experience-store";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { DEMO_MODE, demoProfiles } from "@/lib/demo-mode";
import { loadCapsule } from "@/scenes/promise/time-capsule";

/**
 * Stage 2.7 data architecture + Stage 2.9 replay persistence.
 *
 * Keys:
 * - `future-echo-progress` — autosave of the domain stores (existing shape,
 *   plus the visit counter and completion record added here).
 * - `future-echo-capsule` — the sealed capsule (written by the Promise
 *   scene). Read on boot: a sealed capsule means the journey is complete
 *   and resumes on the return visit, never by replaying the flow.
 * - `future-echo-letter` — the kept letter (written by the Letter scene).
 */

const PROGRESS_KEY = "future-echo-progress";
const COMPLETED_VISITS_KEY = "future-echo-completed-visits";
const COMPLETED_CAPSULE_KEY = "future-echo-completed-capsule";

interface SavedProgress {
  selectedFuture: ReturnType<typeof useFutureStore.getState>["selectedFuture"];
  promise: ReturnType<typeof useFutureStore.getState>["promise"];
  archetype: ReturnType<typeof useIdentityStore.getState>["archetype"];
  fearType: ReturnType<typeof useIdentityStore.getState>["fearType"];
  becomingStage: ReturnType<typeof useIdentityStore.getState>["becomingStage"];
  profile: ReturnType<typeof useProfileStore.getState>["profile"];
  letterContext: ReturnType<typeof useLetterStore.getState>["letterContext"];
  completedVisits: number;
}

export function saveProgress() {
  if (typeof window === "undefined") return;
  const data: SavedProgress = {
    selectedFuture: useFutureStore.getState().selectedFuture,
    promise: useFutureStore.getState().promise,
    archetype: useIdentityStore.getState().archetype,
    fearType: useIdentityStore.getState().fearType,
    becomingStage: useIdentityStore.getState().becomingStage,
    profile: useProfileStore.getState().profile,
    letterContext: useLetterStore.getState().letterContext,
    completedVisits: getCompletedVisits(),
  };
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  } catch {
    // Storage full or unavailable: the in-memory session still works.
  }
}

export function getCompletedVisits(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(COMPLETED_VISITS_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
  } catch {
    return 0;
  }
}

/**
 * Record a completed journey exactly once per sealed capsule. Called by
 * the Finale scene on mount; re-mounts must not inflate the visit count.
 */
export function recordCompletion(): number {
  if (typeof window === "undefined") return 0;
  try {
    const capsule = loadCapsule();
    const capsuleId = capsule ? `${capsule.createdAt}|${capsule.promise}` : null;
    if (!capsuleId) return getCompletedVisits();

    if (window.localStorage.getItem(COMPLETED_CAPSULE_KEY) === capsuleId) {
      return getCompletedVisits();
    }

    const next = getCompletedVisits() + 1;
    window.localStorage.setItem(COMPLETED_VISITS_KEY, String(next));
    window.localStorage.setItem(COMPLETED_CAPSULE_KEY, capsuleId);
    return next;
  } catch {
    return getCompletedVisits();
  }
}

/** "Begin again": clear this journey's saved state and restart at opening. */
export function clearJourney() {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(PROGRESS_KEY);
      window.localStorage.removeItem("future-echo-capsule");
      window.localStorage.removeItem("future-echo-letter");
    } catch {
      // Ignore storage failures; in-memory reset below still applies.
    }
  }

  useFutureStore.getState().reset();
  useLetterStore.getState().reset();
  useEchoStore.getState().reset();
  useProfileStore.getState().setProfile({
    dream: "",
    fear: "",
    path: "",
    habit: "",
    ageBracket: "",
  });
  useProfileStore.getState().setConstellationSeed(null);
  useReflectionStore.getState().reset();
  useAnalyticsStore.getState().reset();
  useExperienceStore.getState().resetJourney();
}

export function loadProgress() {
  if (typeof window === "undefined") return;
  const raw = window.localStorage.getItem(PROGRESS_KEY);

  // A sealed capsule is the completion signal (Stage 2.9). If the autosave
  // was never written after sealing, reconstruct the minimal completed
  // journey from the capsule itself so resume can land on the return visit
  // instead of restarting at opening.
  const capsule = loadCapsule();

  if (!raw && DEMO_MODE) {
    const profile = demoProfiles.creator;
    useFutureStore.getState().selectFuture(profile.future);
    useIdentityStore.getState().setIdentity(profile.archetype, profile.fearType, profile.becomingStage);
    useProfileStore.getState().setProfile({
      dream: profile.dream,
      fear: profile.fear,
      path: profile.path,
      habit: profile.habit,
      ageBracket: profile.ageBracket,
    });
    return;
  }

  if (!raw) {
    if (capsule) {
      useFutureStore.getState().selectFuture(
        capsule.future === "familiar" || capsule.future === "brave" || capsule.future === "waiting"
          ? capsule.future
          : "waiting",
      );
      useFutureStore.getState().setPromise({
        text: capsule.promise,
        future: capsule.future,
        createdAt: capsule.createdAt,
        reminderDate: capsule.reminderDate,
        sourceDream: "",
        sourceFear: "",
      });
    }
    return;
  }
  try {
    const data = JSON.parse(raw) as Partial<SavedProgress>;
    if (data.selectedFuture) useFutureStore.getState().selectFuture(data.selectedFuture);
    if (data.promise) useFutureStore.getState().setPromise(data.promise);
    if (capsule && !useFutureStore.getState().promise?.reminderDate) {
      useFutureStore.getState().setPromise({
        text: capsule.promise,
        future: capsule.future,
        createdAt: capsule.createdAt,
        reminderDate: capsule.reminderDate,
        sourceDream: useFutureStore.getState().promise?.sourceDream ?? "",
        sourceFear: useFutureStore.getState().promise?.sourceFear ?? "",
      });
    }
    if (data.archetype || data.fearType || data.becomingStage) {
      useIdentityStore.getState().setIdentity(
        data.archetype ?? "dreamer",
        data.fearType ?? "uncertainty",
        data.becomingStage ?? "awakening",
      );
    }
    if (data.profile) useProfileStore.getState().setProfile(data.profile);
    if (data.letterContext) useLetterStore.getState().setLetterContext(data.letterContext);
  } catch {
    // Ignore corrupt autosave data.
  }
}
