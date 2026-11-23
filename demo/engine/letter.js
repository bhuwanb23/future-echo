/* ============================================================
   Future Echo — Module 5: Letter Engine (Stage 2.5 trigger 3)
   Six-slot skeleton, deterministic assembly. The letter is the most
   personalized surface in the product (~80% of the personalization budget).

   Source: docs/04-production-planning/stage-0-validation/personalization-architecture.md
   ============================================================ */

import { FUTURES } from "./futures.js";

const clampText = (value, words) => {
  const parts = String(value || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  const slice = parts.slice(0, words).join(" ");
  return parts.length > words ? slice + "…" : slice;
};

const OPENINGS = {
  familiar:
    "You wrote that you wanted {dream}. I remember the week you decided that wanting it quietly was enough, and how reasonable that sounded at the time.",
  brave:
    "You wrote that you wanted {dream}. I remember the night you stopped describing it and started clearing space for it, badly, in public, before you were ready.",
  waiting:
    "You wrote that you wanted {dream}. I remember you setting it down carefully, the way you set down something you fully intend to come back to.",
};

const REFLECTION = {
  failure: "You were not afraid of failing. You were afraid of being seen trying, and then failing, in that order.",
  regret: "You called it patience. Some of it was. The rest was postponement with better manners.",
  rejection: "You edited yourself for an audience that was never actually watching.",
  mediocrity: "You were waiting to matter at a scale that would have made you unrecognisable to the people who already love you.",
  uncertainty: "You wanted the ending before the first step. That is not caution. That is a very polite way to stand still.",
  wastedPotential: "The potential was never the problem. It was the waiting for a version of yourself worthy of spending it.",
};

const HABIT_PARAGRAPH = {
  building: "The practice was never glamorous. It was a Tuesday, then another Tuesday, and then it was a body of work.",
  learning: "You kept learning past the point where it would have impressed anyone, which is when it started to matter.",
  reflecting: "You kept telling yourself the truth in private. That is where most of it happens.",
  connecting: "You let people see the middle of it, not only the finished part. That is rarer than talent.",
  avoiding: "For a while the waiting looked like strategy. Then it looked like a habit. That was the whole turning point.",
};

const VARIANT = {
  familiar: {
    turningPoint:
      "You kept the life that worked. What surprised me was how much of it was a decision I made once and then stopped making.",
    becoming:
      "I did not become less ambitious. I became more honest about what the ambition was protecting.",
    handwritten: "Name one thing you are keeping out of habit.",
  },
  brave: {
    turningPoint:
      "It cost more than I told anyone. It also stopped feeling like a performance for the first time in years.",
    becoming:
      "I stopped needing permission. That was the entire transformation, and it took embarrassingly long.",
    handwritten: "Keep the small promise. The large one is built out of it.",
  },
  waiting: {
    turningPoint:
      "Nothing dramatic happened. The days simply got shorter, and I kept assuming there would be a better week to start.",
    becoming:
      "I did not become someone else. I became the person who noticed, far too late, that the door was open the whole time.",
    handwritten: "Pick the date. Not the plan.",
  },
};

const BANNED = [/!/, /\bjourney\b/i, /\bas an ai\b/i];

export function auditLetter(letter) {
  const problems = [];
  const text = (letter?.paragraphs || []).join("\n") + "\n" + (letter?.handwritten || "");

  for (const pattern of BANNED) {
    if (pattern.test(text)) problems.push("banned content: " + pattern);
  }
  if (!letter?.paragraphs?.length) problems.push("no paragraphs");
  if (letter?.paragraphs?.length > 6) problems.push("too many paragraphs");
  if (!letter?.handwritten) problems.push("no handwritten line");
  if (letter?.signature !== "Your Echo") problems.push("signature must be 'Your Echo'");

  for (const paragraph of letter?.paragraphs || []) {
    if (paragraph.length > 420) problems.push("paragraph too long");
  }

  return problems;
}

/**
 * @param {object} input
 * @param {object} input.profile  the five inputs
 * @param {object} input.identity output of buildIdentity()
 * @param {string} input.futureId
 */
export function buildLetter({ profile, identity, futureId } = {}) {
  const variant = VARIANT[futureId] ? futureId : "familiar";
  const future = FUTURES[variant];
  const fearKey = identity?.fear?.primary || "regret";
  const dreamFragment = clampText(profile?.dream, 9);

  const opening = OPENINGS[variant].replace("{dream}", dreamFragment || "something you could not quite name");

  const paragraphs = [
    opening,
    REFLECTION[fearKey] || REFLECTION.regret,
    HABIT_PARAGRAPH[profile?.habit] || HABIT_PARAGRAPH.reflecting,
    VARIANT[variant].turningPoint,
    VARIANT[variant].becoming,
  ];

  return {
    variant,
    futureName: future.name,
    date: "Written from the future you chose",
    salutation: "You,",
    paragraphs,
    handwritten: VARIANT[variant].handwritten,
    signature: "Your Echo",
    meta: {
      archetype: identity?.primary || null,
      fear: fearKey,
      theme: identity?.fear?.theme || null,
    },
  };
}

/** Stage 2.8 fallback: template letter, no generation, same shape. */
export function fallbackLetter({ profile, identity, futureId } = {}) {
  const letter = buildLetter({ profile, identity, futureId });
  return {
    ...letter,
    paragraphs: [
      "I remember the version of you that wrote this down, and how much easier it was to write than to start.",
      REFLECTION[identity?.fear?.primary] || REFLECTION.regret,
      HABIT_PARAGRAPH[profile?.habit] || HABIT_PARAGRAPH.reflecting,
      VARIANT[letter.variant].turningPoint,
      VARIANT[letter.variant].becoming,
    ],
    fallback: true,
  };
}
