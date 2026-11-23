/* ============================================================
   Future Echo — Module 3: Future Engine (Stage 2.4 / 2.5 trigger 2)
   Three futures. Never generated at random. Authored narrative simulations.

   Rule from Stage 0.2A: these are not predictions. Every surface that
   shows a future must keep that framing.
   ============================================================ */

export const FUTURES = {
  familiar: {
    id: "familiar",
    name: "The Familiar Future",
    short: "Familiar",
    tag: "Familiar road",
    title: "The one that makes sense",
    body: "Safe, legible, already approved by everyone who loves you.",
    color: "#6EE7FF",
    motion: "stable",
    question: "What happens if life continues normally?",
    // Stage 6.6 contract: a trajectory, never an outcome.
    theme: "Continuity",
    coreLesson: "Stability is a decision you keep making, not a place you arrive at.",
    risk: "A life that is legible to everyone else and quiet to you.",
    possibility: "A steadier version of the same wanting, held on purpose.",
    outputs: ["career stability", "predictability", "comfort", "tradeoffs"],
    room: "library",
    roomLine: "A library that was catalogued before you arrived.",
    visualMetaphor: "light that holds its shape",
    letterVariant: "familiar",
  },
  brave: {
    id: "brave",
    name: "The Brave Future",
    short: "Brave",
    tag: "Brave road",
    title: "The one you keep circling",
    body: "Uncertain, alive, and impossible to explain at dinner.",
    color: "#FFD166",
    motion: "active",
    question: "What happens if courage increases?",
    theme: "Courage",
    coreLesson: "The work gets easier to face once it is small enough to start today.",
    risk: "Motion mistaken for direction, and other people's discomfort read as evidence.",
    possibility: "A body of work that could only have been made by you.",
    outputs: ["growth", "new opportunities", "transformation"],
    room: "studio",
    roomLine: "A studio with unfinished work still on the walls.",
    visualMetaphor: "cracks that open outward",
    letterVariant: "brave",
  },
  waiting: {
    id: "waiting",
    name: "The Waiting Future",
    short: "Waiting",
    tag: "Waiting room",
    title: "The one you postponed",
    body: "Still open. Getting quieter every year.",
    color: "#6B7280",
    motion: "minimal",
    question: "What happens if postponement wins?",
    theme: "Postponement",
    coreLesson: "The future does not close. It gets quieter, which is harder to notice.",
    risk: "Competence in everything except the one thing that mattered.",
    possibility: "A door that stayed open the whole time, and a date you finally picked.",
    outputs: ["gradual stagnation", "missed opportunities", "reduced agency"],
    room: "minimal",
    roomLine: "A room with one chair and a window you stopped looking through.",
    visualMetaphor: "stars leaving no trace",
    letterVariant: "waiting",
  },
};

export const FUTURE_ORDER = ["familiar", "brave", "waiting"];

export function getFuture(id) {
  return FUTURES[id] || null;
}

export function listFutures() {
  return FUTURE_ORDER.map((id) => FUTURES[id]);
}

/** What the choice actually changes (Stage 0.2A consequence engine). */
export function futureConsequences(futureId, identity) {
  const future = getFuture(futureId);
  if (!future) return null;

  return {
    future,
    room: future.room,
    roomLine: future.roomLine,
    dialogueTheme: identity?.fear?.theme || "Becoming",
    letterVariant: future.letterVariant,
    visualMetaphor: future.visualMetaphor,
    promiseSeeds: PROMISE_SEEDS[futureId] || [],
  };
}

export const PROMISE_SEEDS = {
  familiar: [
    "I will keep this life on purpose, not by default.",
    "I will name one thing I am keeping out of habit.",
    "I will make one small change I can defend.",
  ],
  brave: [
    "I will begin before I feel ready.",
    "I will do the thing I cannot explain yet.",
    "I will let one person see the unfinished work.",
  ],
  waiting: [
    "I will pick a date, not a plan.",
    "I will start the smallest version this week.",
    "I will stop waiting to feel qualified.",
  ],
};
