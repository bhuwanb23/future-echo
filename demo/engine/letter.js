/* ============================================================
   Future Echo — Module 5: Letter Engine (Stage 2.5 trigger 3, Stage 6.8)
   Eight-part letter, deterministic assembly. The letter is the most
   personalized surface in the product (~80% of the personalization budget).

   Stage 6.8 contract: Recognition → Identity → Fear → Truth → Turning Point
   → Becoming → Hope → Closing, 400–700 words (hard limits 300–900).

   Source: docs/04-production-planning/stage-0-validation/personalization-architecture.md
           docs/06-development/stage-6-ai-intelligence/6.8-letter-intelligence-engine.md
   ============================================================ */

import { FUTURES } from "./futures.js";

export const LETTER_PARTS = [
  "recognition",
  "identity",
  "fear",
  "truth",
  "turningPoint",
  "becoming",
  "hope",
  "closing",
];

export const LETTER_WORDS = { target: [400, 700], min: 300, max: 900 };

const words = (value) => String(value || "").trim().split(/\s+/).filter(Boolean);

const clampText = (value, limit) => {
  const parts = words(value);
  if (!parts.length) return { text: "", truncated: false };
  const truncated = parts.length > limit;
  return { text: parts.slice(0, limit).join(" "), truncated };
};

/** The dream is quoted as the user wrote it, never spliced into a sentence. */
export function dreamQuote(dream, limit = 22) {
  const { text, truncated } = clampText(dream, limit);
  const cleaned = text.replace(/[.!?]+$/, "");
  if (!cleaned) return "something you could not quite name";
  return "“" + cleaned + (truncated ? "…" : "") + "”";
}

const REFLECTION = {
  failure: "You were not afraid of failing. You were afraid of being seen trying, and then failing, in that order.",
  regret: "You called it patience. Some of it was. The rest was postponement with better manners.",
  rejection: "You edited yourself for an audience that was never actually watching.",
  mediocrity: "You were waiting to matter at a scale that would have made you unrecognisable to the people who already love you.",
  uncertainty: "You wanted the ending before the first step. That is not caution. That is a very polite way to stand still.",
  wastedPotential: "The potential was never the problem. It was the waiting for a version of yourself worthy of spending it.",
};

const HABIT_LINE = {
  building: "You were already the kind of person who finished small things on ordinary days, and that is the only part of this that was ever load-bearing.",
  learning: "You kept learning past the point where it would have impressed anyone, which is when it started to matter.",
  reflecting: "You kept telling yourself the truth in private, which is where most of it actually happens.",
  connecting: "You let people see the middle of it, not only the finished part. That is rarer than talent.",
  avoiding: "For a while the waiting looked like strategy. Then it looked like a habit. That was the whole turning point.",
};

const VARIANT = {
  familiar: {
    recognition:
      "What I remember is not the sentence. It is the week afterwards, when you decided that wanting it quietly was enough, and how reasonable that sounded at the time.",
    truthLead: "The lesson arrived slowly, the way most true things do.",
    turningPoint:
      "You kept the life that worked, and I want to be precise about that: it was not cowardice. It was a decision you made once and then stopped making. That is the part I would change if I could send anything back.",
    becoming:
      "I did not become less ambitious. I became more honest about what the ambition was protecting, and the honesty turned out to be the harder work.",
    hope:
      "There is a version of this where the same life is held on purpose, and it feels different in the mornings. Nothing external changes. The decision simply becomes visible to you again, and you make it on a Tuesday, without an audience. That is not a small thing to have chosen.",
    closing:
      "I am not writing to tell you how it ends. I am writing because you are closer than you think, and someone should say so.",
  },
  brave: {
    recognition:
      "What I remember is not the sentence. It is the night you stopped explaining the idea and started clearing space for it, badly, in public, before you felt ready.",
    truthLead: "The lesson was smaller and more useful than the version I expected.",
    turningPoint:
      "It cost more than I told anyone. It also stopped feeling like a performance for the first time in years, and that was the part nobody warned me about, because it does not photograph well.",
    becoming:
      "I stopped needing permission. That was the entire transformation, and it took embarrassingly long, and I would do it again a year earlier if I could.",
    hope:
      "There is a version of this where the work exists and you are still waiting to feel qualified. I know because I lived in it for a while. The door was open the whole time. It was simply quieter than the doubt.",
    closing:
      "I am not writing to promise you an outcome. I am writing because the smallest true thing is available today, and it is not as small as it looks from where you are standing.",
  },
  waiting: {
    recognition:
      "What I remember is not the sentence. It is how carefully you set it down, the way you set down something you fully intend to come back to, and how many times you did not.",
    truthLead: "The lesson did not arrive. It accumulated.",
    turningPoint:
      "Nothing dramatic happened. The days got shorter, and I kept assuming there would be a better week to start, and the weeks were honest with me in a way I was not honest with myself.",
    becoming:
      "I did not become someone else. I became the person who noticed, far too late, that the door had been open the whole time, and that noticing is not the same as walking through it.",
    hope:
      "There is a version of this that is still available. It starts with a date rather than a plan, and it is smaller than the version you have been carrying, which is why you might actually do it.",
    closing:
      "I am not writing to warn you. I am writing because the quiet is not a verdict, and you are allowed to answer it today.",
  },
};

import { bannedCategories } from "./guardrails.js";

export function letterWordCount(letter) {
  return words((letter?.paragraphs || []).join(" ")).length;
}

export function auditLetter(letter) {
  const problems = [];
  const text = (letter?.paragraphs || []).join("\n") + "\n" + (letter?.handwritten || "");

  for (const category of bannedCategories(text)) problems.push("banned content: " + category);

  const paragraphs = letter?.paragraphs || [];
  if (!paragraphs.length) problems.push("no paragraphs");
  if (paragraphs.length !== LETTER_PARTS.length) {
    problems.push(`letter must have ${LETTER_PARTS.length} paragraphs, has ${paragraphs.length}`);
  }
  if (letter?.parts && letter.parts.join(",") !== LETTER_PARTS.join(",")) {
    problems.push("letter parts do not match the 6.8 structure");
  }
  if (!letter?.handwritten) problems.push("no handwritten line");
  if (letter?.signature !== "Your Echo") problems.push("signature must be 'Your Echo'");

  const count = letterWordCount(letter);
  if (count < LETTER_WORDS.min) problems.push(`letter is ${count} words, below the 300-word minimum`);
  if (count > LETTER_WORDS.max) problems.push(`letter is ${count} words, above the 900-word maximum`);
  if (count < LETTER_WORDS.target[0] || count > LETTER_WORDS.target[1]) {
    problems.push(`letter is ${count} words, outside the 400–700 target`);
  }

  // Lead-ins that end without a colon read as a splice once the next sentence starts.
  for (const paragraph of paragraphs) {
    if (paragraph.length > 620) problems.push("paragraph too long");
    if (/\bwanted\s+[A-Z“]/.test(paragraph)) problems.push("dream spliced into a sentence");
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
  const variantKey = VARIANT[futureId] ? futureId : "familiar";
  const variant = VARIANT[variantKey];
  const future = FUTURES[variantKey];
  const fearKey = identity?.fear?.primary || "regret";
  const habit = profile?.habit || "reflecting";
  const archetype = identity?.label || "Builder";
  const stageName = identity?.stage?.name || "Becoming";

  const identityParagraph =
    "The way you kept " +
    (habit === "building" ? "building" : habit === "avoiding" ? "waiting" : habit) +
    " told me more than the dream did. Anyone can want a studio. " +
    (HABIT_LINE[habit] || HABIT_LINE.reflecting) +
    " Whatever you would have called it, the pattern was already there: show up, finish the small thing, keep going after it stopped being interesting. " +
    archetype +
    " was the word I would have used, though I did not have it then. I did not know any of that at the time. I thought the wanting was the whole story.";

  const fearParagraph =
    (REFLECTION[fearKey] || REFLECTION.regret) +
    " The fear was accurate about the stakes and wrong about the timeline. I am not telling you this to be unkind. I am telling you because I spent years being kind about it instead.";

  const paragraphs = [
    "You wrote: " + dreamQuote(profile?.dream) + ". I have read that sentence more times than you have. " + variant.recognition,
    identityParagraph,
    fearParagraph,
    variant.truthLead + " " + future.coreLesson + " So this is not the lesson. It is the evidence that it arrived late for me and early for you.",
    variant.turningPoint,
    variant.becoming +
      " By the time I understood this, I had been calling it " +
      stageName.toLowerCase() +
      " for a while. It looked like nothing from the outside, which is why I nearly missed it.",
    variant.hope,
    variant.closing +
      " You do not have to answer this today. You only have to notice that it was written to someone who was already moving.",
  ];

  return {
    variant: variantKey,
    futureName: future.name,
    parts: [...LETTER_PARTS],
    date: "Written from the future you chose",
    salutation: "You,",
    paragraphs,
    handwritten: {
      familiar: "Name one thing you are keeping out of habit.",
      brave: "Keep the small promise. The large one is built out of it.",
      waiting: "Pick the date. Not the plan.",
    }[variantKey],
    signature: "Your Echo",
    wordCount: words(paragraphs.join(" ")).length,
    meta: {
      archetype: identity?.primary || null,
      fear: fearKey,
      theme: identity?.fear?.theme || null,
      stage: identity?.stage?.name || null,
    },
  };
}

/** Stage 6.12 Level 2 fallback: static narrative, same shape, still complete. */
export function fallbackLetter({ profile, identity, futureId } = {}) {
  const letter = buildLetter({ profile, identity, futureId });
  const variant = VARIANT[letter.variant];
  const fearKey = identity?.fear?.primary || "regret";

  return {
    ...letter,
    paragraphs: [
      "You wrote: " + dreamQuote(profile?.dream) + ". I remember the version of you that wrote it down, and how much easier it was to write than to start. I have kept it.",
      "What I noticed was not the idea. It was the way you kept it close, and how much attention it took from you quietly. " +
        (HABIT_LINE[profile?.habit] || HABIT_LINE.reflecting) +
        " That pattern was the evidence, and it showed up long before any of this felt like progress. I did not know any of that at the time. There was never a version of you who was not already doing it.",
      (REFLECTION[fearKey] || REFLECTION.regret) +
        " That was the actual obstacle. It was never the circumstances, and some part of you already knew that. It was the only thing standing between you and the first step. I am not telling you this to be unkind.",
      variant.truthLead +
        " " +
        FUTURES[letter.variant].coreLesson +
        " So this is not the lesson. It is the evidence that it arrived late for me and early for you. That is the only thing I would send back if I could.",
      variant.turningPoint,
      variant.becoming + " I would not trade the ordinariness of it for a better story.",
      variant.hope + " The version of you reading this is already closer than the one I was writing to.",
      variant.closing +
        " You do not have to answer this today. I am writing because someone should have said so sooner.",
    ],
    fallback: true,
  };
}
