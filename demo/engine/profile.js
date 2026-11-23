/* ============================================================
   Future Echo — Profile (Stage 2.2 / 2.7)
   Exactly five inputs. Never more. Everything else is derived.
   ============================================================ */

export const PATHS = ["student", "professional", "builder", "creator", "explorer"];
export const HABITS = ["building", "learning", "reflecting", "connecting", "avoiding"];
export const AGE_BRACKETS = ["18-24", "25-34", "35-49", "50+"];

export const LIMITS = { dream: { min: 10, max: 200 }, fear: { min: 10, max: 200 } };

export const PROFILE_VERSION = 1;

export function createProfile() {
  return {
    version: PROFILE_VERSION,

    // --- the five inputs (Stage 2.2) ---
    dream: "",
    fear: "",
    path: "",
    habit: "",
    ageBracket: "",

    // --- derived, never shown as raw values (Stage 2.2) ---
    archetype: null,
    fearProfile: null,
    becomingProfile: null,

    // --- experience state (Stage 2.7) ---
    futureSelection: "",
    echoDialogue: [],
    letter: null,
    promise: "",
    capsuleDate: "",

    // --- replay (Stage 2.9) ---
    visits: 0,
    createdAt: null,
    completedAt: null,
  };
}

export function validateProfile(profile) {
  const errors = [];

  const dream = String(profile.dream || "").trim();
  const fear = String(profile.fear || "").trim();

  if (dream.length < LIMITS.dream.min) {
    errors.push({ field: "dream", code: "too_short", message: "Dream needs at least 10 characters." });
  }
  if (dream.length > LIMITS.dream.max) {
    errors.push({ field: "dream", code: "too_long", message: "Dream cannot exceed 200 characters." });
  }
  if (fear.length < LIMITS.fear.min) {
    errors.push({ field: "fear", code: "too_short", message: "Fear needs at least 10 characters." });
  }
  if (fear.length > LIMITS.fear.max) {
    errors.push({ field: "fear", code: "too_long", message: "Fear cannot exceed 200 characters." });
  }
  if (!PATHS.includes(profile.path)) {
    errors.push({ field: "path", code: "invalid_option", message: "Choose one path." });
  }
  if (!HABITS.includes(profile.habit)) {
    errors.push({ field: "habit", code: "invalid_option", message: "Choose one habit." });
  }
  if (!AGE_BRACKETS.includes(profile.ageBracket)) {
    errors.push({ field: "ageBracket", code: "invalid_option", message: "Choose one age bracket." });
  }

  return { ok: errors.length === 0, errors };
}

export function applyInput(profile, patch) {
  const next = { ...profile };
  for (const key of ["dream", "fear", "path", "habit", "ageBracket"]) {
    if (key in patch) next[key] = typeof patch[key] === "string" ? patch[key] : String(patch[key] ?? "");
  }
  next.dream = next.dream.slice(0, LIMITS.dream.max);
  next.fear = next.fear.slice(0, LIMITS.fear.max);
  return next;
}

export function isReflectionComplete(profile) {
  return validateProfile(profile).ok;
}

/**
 * Storage adapter. Uses localStorage when available, otherwise an in-memory
 * map so the engine is testable under Node.
 */
export function createStorage(scope) {
  const key = "future-echo.profile.v1";
  let memory = null;

  const bucket = scope && typeof scope.localStorage !== "undefined" ? scope.localStorage : null;

  return {
    save(profile) {
      const payload = JSON.stringify({ ...profile, savedAt: new Date().toISOString() });
      if (bucket) {
        try {
          bucket.setItem(key, payload);
        } catch (error) {
          memory = payload;
        }
      } else {
        memory = payload;
      }
    },
    load() {
      let raw = null;
      if (bucket) {
        try {
          raw = bucket.getItem(key);
        } catch (error) {
          raw = null;
        }
      }
      if (!raw) raw = memory;
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.version !== PROFILE_VERSION) return null;
        return { ...createProfile(), ...parsed };
      } catch (error) {
        return null;
      }
    },
    clear() {
      memory = null;
      if (bucket) {
        try {
          bucket.removeItem(key);
        } catch (error) {
          /* ignore */
        }
      }
    },
  };
}
