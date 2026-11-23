/* ============================================================
   Future Echo — Module 4: Echo Engine (Stage 2.5 trigger 2)
   Builds a dialogue PLAN, not a chat log. Eight turns, authored structure,
   five-stage Echo framework. No bubbles, no assistant voice, no "as an AI".

   Failure behaviour (Stage 2.8): if a line is missing, load the library
   fallback. The user never sees a generation error.
   ============================================================ */

import { dreamQuote } from "./letter.js";

const OPENERS = {
  familiar: "You chose the life that already fits. I am not here to talk you out of it.",
  brave: "You chose the harder one. I remember what that cost, because I paid it.",
  waiting: "You chose to wait. So did I, once, and I remember how reasonable it felt.",
};

/** Recognition names the archetype: a conversation that never says it is generic. */
const RECOGNITION = {
  explorer: "You are an Explorer afraid the door will close before you look through it.",
  builder: "You are a Builder measuring your progress against a finish line nobody drew.",
  creator: "You are a Creator still waiting to feel ready enough to be seen.",
  caregiver: "You are a Caregiver afraid that choosing yourself would cost someone else.",
  seeker: "You are a Seeker waiting for meaning to arrive before you commit to anything.",
  rebuilder: "You are a Rebuilder afraid the restart was the same life with new furniture.",
  dreamer: "You are a Dreamer keeping the dream safe by never testing it.",
};

const PERSPECTIVE = {
  explorer: "The opportunities that changed my life rarely looked important when they arrived.",
  builder: "Nothing changed in one moment. It changed in the ordinary Tuesdays I kept showing up for.",
  creator: "The work that mattered most began when I stopped worrying whether people would approve.",
  caregiver: "The people you showed up for shaped who you became — but so did the version of you who stayed.",
  seeker: "Purpose arrived slowly. Usually disguised as curiosity.",
  rebuilder: "Starting over felt like failure until it became the reason everything improved.",
  dreamer: "The dream never disappeared. It simply waited until I stopped postponing it.",
};

const INVITATION = {
  explorer: "Which door have you already decided is closed?",
  builder: "What would you build if it took five years and nobody clapped?",
  creator: "What is finished enough to show someone this week?",
  caregiver: "Who would you have to disappoint to be honest?",
  seeker: "What have you kept returning to without calling it important?",
  rebuilder: "What would you do differently if this were genuinely the second attempt?",
  dreamer: "What is the smallest version of it you could start this month?",
};

const TRUTH = {
  failure: "Mistakes were survivable. Most of them did not even leave a mark.",
  regret: "Regret is quieter than failure. It compounds in the years you keep calling still time.",
  rejection: "The people who mattered were attracted by the thing I was hiding.",
  mediocrity: "Meaning did not come from scale. It came from specificity.",
  uncertainty: "Clarity did not arrive before movement. It arrived because of it.",
  wastedPotential: "Becoming never finished. That was the good news.",
};

const PUSHBACK = {
  failure: "I'd rather not find out that I can't.",
  regret: "I keep telling myself there's still time.",
  rejection: "What if they're right about me?",
  mediocrity: "Maybe an ordinary life is the honest one.",
  uncertainty: "I need to know it will work first.",
  wastedPotential: "I don't even know if I'm actually good at it.",
};

const DOUBT = "That sounds easier from where you are standing.";

const HABIT_WORD = {
  building: "building",
  learning: "learning",
  reflecting: "telling yourself the truth",
  connecting: "showing up for people",
  avoiding: "waiting",
};

const CLOSE = "I am not asking you to be certain. I am asking you to be specific.";

export const FALLBACK_ECHO = {
  recognition: "You already know what you are avoiding. You have known for a while.",
  perspective: "The thing that changed was not the circumstances. It was how long I was willing to stay uncertain.",
  truth: "Nothing collapsed. It simply kept not happening, which is a slower way of losing something.",
  invitation: "What is the smallest true thing you could do next?",
};

// Guardrails live in guardrails.js so the letter cannot drift from the Echo.
export { BANNED_PATTERNS, hasBannedContent, bannedCategories } from "./guardrails.js";
import { hasBannedContent } from "./guardrails.js";

/**
 * @param {object} input
 * @param {object} input.identity  output of buildIdentity()
 * @param {string} input.futureId
 * @returns {{turns: Array<{speaker: string, text: string, state: string}>, theme: string, question: string, fallbackUsed: string[]}}
 */
export function buildEcho({ identity, futureId, profile } = {}) {
  const archetype = identity?.primary;
  const fear = identity?.fear?.primary;
  const habit = profile?.habit || identity?.habitKey || "building";
  const dream = profile?.dream || "";
  const fallbackUsed = [];

  const pick = (bank, key, fallback) => {
    const line = bank?.[key];
    if (line) return line;
    fallbackUsed.push(key || "unknown");
    return fallback;
  };

  // 6.7 structure: Memory → Recognition → Perspective → Truth → Invitation,
  // with two turns from the user so it reads as a conversation, not a monologue.
  const memory = dream
    ? "You wrote: " + dreamQuote(dream, 10) + " I have kept that sentence."
    : FALLBACK_ECHO.recognition;

  const turns = [
    { speaker: "Echo", text: OPENERS[futureId] || "You came.", state: "speaking" },
    { speaker: "Echo", text: memory, state: "speaking" },
    { speaker: "Echo", text: pick(RECOGNITION, archetype, FALLBACK_ECHO.recognition), state: "speaking" },
    { speaker: "You", text: PUSHBACK[fear] || "I don't know if I believe that.", state: "reflecting" },
    { speaker: "Echo", text: pick(PERSPECTIVE, archetype, FALLBACK_ECHO.perspective), state: "speaking" },
    { speaker: "Echo", text: pick(TRUTH, fear, FALLBACK_ECHO.truth), state: "speaking" },
    { speaker: "You", text: DOUBT, state: "reflecting" },
    { speaker: "Echo", text: pick(INVITATION, archetype, FALLBACK_ECHO.invitation), state: "speaking" },
    {
      speaker: "Echo",
      text:
        "You kept " +
        (HABIT_WORD[habit] || "going") +
        " when it was boring. That is what becoming looks like from the inside.",
      state: "speaking",
    },
  ];

  return {
    turns,
    theme: identity?.fear?.theme || "Becoming",
    question: turns[7].text,
    fallbackUsed,
  };
}

/** Validate a plan before it reaches the screen. Used by tests and the UI. */
export function auditEchoPlan(plan) {
  const problems = [];
  if (!plan || !Array.isArray(plan.turns)) return ["no turns"];
  if (plan.turns.length < 6) problems.push("too short");
  if (plan.turns.length > 10) problems.push("too long for one scene");

  for (const [index, turn] of plan.turns.entries()) {
    if (!["Echo", "You"].includes(turn.speaker)) problems.push("turn " + index + ": unknown speaker");
    if (!turn.text || turn.text.length < 4) problems.push("turn " + index + ": empty line");
    if (hasBannedContent(turn.text)) problems.push("turn " + index + ": banned content");
  }

  if (plan.turns[1] && plan.turns[1].speaker !== "Echo") problems.push("second turn must be Echo");
  if (plan.turns[plan.turns.length - 1].speaker !== "Echo") problems.push("last turn must be Echo");

  return problems;
}
