/* ============================================================
   Future Echo — Module 2: Identity Engine (Stage 2.2 / 2.5 trigger 1)
   Pure, deterministic, no network. Same input → same identity.

   Sources:
   - docs/04-production-planning/stage-0-validation/personalization-architecture.md
   - docs/04-production-planning/stage-0-validation/becoming-architecture.md
   - demo/data/archetypes.json (content library)
   ============================================================ */

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/** Stage 6.4: intensity is a tier, not a number to display. */
export const FEAR_TIERS = [
  { id: "steady", min: 0, max: 0.55, meaning: "The fear is present but not driving." },
  { id: "present", min: 0.55, max: 0.75, meaning: "The fear shapes decisions at the edges." },
  { id: "acute", min: 0.75, max: 1, meaning: "The fear is steering; start with the smallest step." },
];

export const ACUTE_COMPLETION = 0.75;

export function fearIntensity(identity) {
  const value = Number(identity?.fear?.confidence?.[identity.fear.primary] || 0) / 100;
  const ratio = clamp(Number.isFinite(value) ? value : 0, 0, 1);
  const tier = ratio >= ACUTE_COMPLETION ? "acute" : ratio >= 0.55 ? "present" : "steady";
  return {
    value: Number(ratio.toFixed(2)),
    tier,
    meaning: FEAR_TIERS.find((entry) => entry.id === tier).meaning,
  };
}

/** Match a stem at a word start: "build" hits "building" and "builder", never "startup" for "art". */
function countHits(text, stems) {
  let hits = 0;
  for (const stem of stems) {
    const escaped = stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp("\\b" + escaped).test(text)) hits += 1;
  }
  return hits;
}

/* ---------------- Archetypes ---------------- */

export const ARCHETYPE_SIGNALS = {
  explorer: ["travel", "world", "explore", "adventure", "abroad", "discover", "wander", "country", "countries", "nomad", "see more", "freedom"],
  builder: ["build", "startup", "company", "business", "launch", "ship", "product", "career", "engineer", "founder", "scale", "lead", "freelance", "grow"],
  creator: ["write", "writing", "design", "art", "music", "film", "paint", "content", "story", "novel", "create", "studio", "portfolio", "photograph", "draw", "video", "game"],
  caregiver: ["family", "help", "care", "teach", "community", "people", "support", "parent", "volunteer", "heal", "friends", "kids", "children"],
  seeker: ["meaning", "purpose", "why", "truth", "understand", "philosophy", "identity", "spiritual", "question", "alive", "exist"],
  rebuilder: ["again", "restart", "start over", "change", "recover", "leave", "quit", "new chapter", "rebuild", "second chance", "back", "burnout"],
  dreamer: ["someday", "dream", "imagine", "one day", "hope", "wish", "ideal", "possible", "maybe", "eventually", "vision"],
};

export const ARCHETYPE_LABELS = {
  explorer: "Explorer",
  builder: "Builder",
  creator: "Creator",
  caregiver: "Caregiver",
  seeker: "Seeker",
  rebuilder: "Rebuilder",
  dreamer: "Dreamer",
};

const PATH_AFFINITY = {
  student: ["explorer", "seeker"],
  professional: ["builder", "rebuilder"],
  builder: ["builder", "creator"],
  creator: ["creator", "dreamer"],
  explorer: ["explorer", "seeker"],
};

const HABIT_AFFINITY = {
  building: ["builder"],
  learning: ["seeker"],
  reflecting: ["seeker", "creator"],
  connecting: ["caregiver"],
  avoiding: ["dreamer", "rebuilder"],
};

// Max attainable raw score: 20 base + 45 (3 hits) + 12 (path) + 10 (habit) = 87.
const ARCHETYPE_MAX = 87;

export function classifyArchetype({ dream = "", fear = "", path = "", habit = "" } = {}) {
  const text = (dream + " " + fear).toLowerCase();
  const raw = {};

  for (const id of Object.keys(ARCHETYPE_SIGNALS)) {
    const hits = countHits(text, ARCHETYPE_SIGNALS[id]);
    let score = 20 + Math.min(hits, 3) * 15;

    const pathAffinity = PATH_AFFINITY[path] || [];
    if (pathAffinity[0] === id) score += 12;
    else if (pathAffinity[1] === id) score += 6;

    const habitAffinity = HABIT_AFFINITY[habit] || [];
    if (habitAffinity[0] === id) score += 10;
    else if (habitAffinity[1] === id) score += 5;

    raw[id] = score;
  }

  const ranked = Object.entries(raw).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const scores = {};
  for (const [id, score] of ranked) scores[id] = clamp(Math.round((score / ARCHETYPE_MAX) * 100), 0, 100);

  return {
    primary: ranked[0][0],
    secondary: ranked[1][0],
    scores,
  };
}

/* ---------------- Fear ---------------- */

export const FEAR_SIGNALS = {
  failure: ["fail", "failing", "failure", "lose", "losing", "loss", "mistake", "embarrass", "fall"],
  regret: ["regret", "missed", "never tried", "too late", "waste my life", "someday", "postpone", "years", "never"],
  rejection: ["reject", "judge", "judged", "not enough", "weird", "alone", "fit in", "approval", "disappoint", "seen"],
  mediocrity: ["ordinary", "mediocre", "average", "nothing", "invisible", "forgettable", "pointless", "meaningless"],
  uncertainty: ["risk", "uncertain", "unsure", "unclear", "scary", "unpredictable", "guarantee", "control", "safe"],
  wastedPotential: ["potential", "talent", "wasted", "should have", "capable", "half", "unused", "gifted", "settle"],
};

// `translation` is shown as its own sentence. `phrase` is the noun form used
// mid-sentence in narration, so no first-person pronoun gets lowercased.
export const FEAR_LIBRARY = {
  failure: { label: "Failure", translation: "I might try and lose.", phrase: "trying and losing", theme: "Courage", message: "Mistakes are survivable." },
  regret: { label: "Regret", translation: "I may never try.", phrase: "never trying", theme: "Action", message: "Inaction has consequences." },
  rejection: { label: "Rejection", translation: "I won't be accepted.", phrase: "not being accepted", theme: "Authenticity", message: "Authenticity attracts alignment." },
  mediocrity: { label: "Mediocrity", translation: "My life may not matter.", phrase: "not mattering", theme: "Contribution", message: "Small actions compound meaning." },
  uncertainty: { label: "Uncertainty", translation: "I need guarantees.", phrase: "needing guarantees", theme: "Trust", message: "Clarity follows movement." },
  wastedPotential: { label: "Wasted Potential", translation: "I'll never become who I could.", phrase: "never becoming who you could", theme: "Becoming", message: "Becoming is ongoing." },
};

const ARCHETYPE_FEAR_PRIOR = {
  explorer: "regret",
  builder: "mediocrity",
  creator: "rejection",
  caregiver: "rejection",
  seeker: "wastedPotential",
  rebuilder: "failure",
  dreamer: "regret",
};

export function analyseFear({ dream = "", fear = "", archetype = "dreamer" } = {}) {
  const text = (fear + " " + dream).toLowerCase();
  const confidence = {};

  for (const id of Object.keys(FEAR_SIGNALS)) {
    const hits = countHits(text, FEAR_SIGNALS[id]);
    const prior = ARCHETYPE_FEAR_PRIOR[archetype] === id ? 8 : 0;
    confidence[id] = clamp(18 + hits * 22 + prior, 0, 92);
  }

  const ranked = Object.entries(confidence).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const primary = ranked[0][0];

  // Evidence can be thin (a user writes something the lexicon misses).
  // Lift the best guess to a readable minimum rather than returning noise.
  if (confidence[primary] < 52) confidence[primary] = 52;

  return {
    primary,
    label: FEAR_LIBRARY[primary].label,
    translation: FEAR_LIBRARY[primary].translation,
    phrase: FEAR_LIBRARY[primary].phrase,
    theme: FEAR_LIBRARY[primary].theme,
    message: FEAR_LIBRARY[primary].message,
    confidence,
  };
}

/* ---------------- Becoming ---------------- */

const PATH_AGENCY = { student: 4, professional: 8, builder: 14, creator: 10, explorer: 6 };
const HABIT_AGENCY = { building: 12, learning: 6, reflecting: 4, connecting: 8, avoiding: -18 };
const PATH_COURAGE = { student: 2, professional: 4, builder: 8, creator: 8, explorer: 8 };
const HABIT_COURAGE = { building: 10, learning: 4, reflecting: 2, connecting: 6, avoiding: -14 };
const FEAR_COURAGE = { failure: 6, regret: 12, rejection: 8, mediocrity: 6, uncertainty: -6, wastedPotential: 10 };
const HABIT_ALIGNMENT = { building: 4, learning: 6, reflecting: 10, connecting: 4, avoiding: -10 };
const PATH_ALIGNMENT = { student: 4, professional: 2, builder: 2, creator: 4, explorer: 2 };

function dreamSpecificity(dream) {
  const words = dream.trim().split(/\s+/).filter(Boolean);
  let score = 0;
  if (words.length >= 6) score += 3;
  if (words.length >= 12) score += 3;
  if (/\d/.test(dream)) score += 2; // a concrete detail: "by 30", "three days a week"
  return score;
}

function lexiconOverlap(dream, archetype) {
  const text = dream.toLowerCase();
  const stems = ARCHETYPE_SIGNALS[archetype] || [];
  if (!stems.length) return 0;
  const hits = countHits(text, stems);
  return clamp(hits / stems.length, 0, 1);
}

export function buildBecomingProfile({ dream = "", path = "", habit = "", archetype = "dreamer", fearPrimary = "regret" } = {}) {
  const specificity = dreamSpecificity(dream);
  const overlap = lexiconOverlap(dream, archetype);

  const agency = clamp(
    45 + (PATH_AGENCY[path] || 0) + (HABIT_AGENCY[habit] || 0) + specificity - (fearPrimary === "uncertainty" ? 4 : 0),
    0,
    100,
  );

  const courage = clamp(
    40 + (PATH_COURAGE[path] || 0) + (HABIT_COURAGE[habit] || 0) + (FEAR_COURAGE[fearPrimary] || 0) + Math.round(specificity / 2),
    0,
    100,
  );

  const alignment = clamp(
    50 + (HABIT_ALIGNMENT[habit] || 0) + (PATH_ALIGNMENT[path] || 0) + Math.round(overlap * 20) - (fearPrimary === "uncertainty" ? 6 : 0),
    0,
    100,
  );

  const silence = clamp(
    28 + (habit === "avoiding" ? 34 : 0) + (fearPrimary === "uncertainty" ? 14 : 0) + (agency < 50 ? 10 : 0),
    0,
    100,
  );

  return {
    agency,
    courage,
    alignment,
    silence,
    stage: evolutionStage({ agency, courage, alignment, habit }),
  };
}

export const EVOLUTION_STAGES = {
  1: { name: "Awakening", need: "Awareness" },
  2: { name: "Exploration", need: "Permission" },
  3: { name: "Commitment", need: "Consistency" },
  4: { name: "Becoming", need: "Momentum" },
  5: { name: "Stewardship", need: "Contribution" },
};

/**
 * Stage is inferred, never asked. Stage 5 (Stewardship) is out of reach by
 * design: five inputs cannot evidence contribution to others. Writing to a
 * stage we cannot measure would make the personalization dishonest.
 */
export function evolutionStage({ agency, courage, alignment, habit }) {
  if (habit === "avoiding") return 1;
  if (agency < 45) return 2;
  if (courage < 55 || alignment < 55) return 2;
  if (agency < 62 || courage < 68) return 3;
  return 4;
}

/* ---------------- Composition ---------------- */

export const BECOMING_PRINCIPLE =
  "People do not become who they dream about. They become who they repeatedly practice being.";

export function buildIdentity(profile) {
  const archetype = classifyArchetype(profile);
  const fear = analyseFear({ dream: profile.dream, fear: profile.fear, archetype: archetype.primary });
  const becoming = buildBecomingProfile({
    dream: profile.dream,
    path: profile.path,
    habit: profile.habit,
    archetype: archetype.primary,
    fearPrimary: fear.primary,
  });

  return {
    primary: archetype.primary,
    secondary: archetype.secondary,
    label: ARCHETYPE_LABELS[archetype.primary],
    secondaryLabel: ARCHETYPE_LABELS[archetype.secondary],
    scores: archetype.scores,
    habitKey: profile.habit,
    pathKey: profile.path,
    fear,
    becoming,
    stage: EVOLUTION_STAGES[becoming.stage],
    principle: BECOMING_PRINCIPLE,
  };
}

/**
 * The only identity output the user ever reads. No percentages, no labels
 * presented as diagnosis (Stage 2.2: "User never sees raw values").
 */
export function identityNarration(identity, habit) {
  const habitPhrase = {
    building: "someone who builds before they feel ready",
    learning: "someone who keeps learning out loud",
    reflecting: "someone who thinks until the thought is clean",
    connecting: "someone who moves through other people",
    avoiding: "someone who has been waiting for a better moment",
  }[habit || identity.habitKey] || "someone still deciding";

  return (
    "You are already moving like a " + identity.label + " — " + habitPhrase + ". " +
    "Underneath it: the fear of " + identity.fear.phrase + "."
  );
}
