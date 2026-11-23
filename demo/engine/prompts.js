/* ============================================================
   Future Echo — Module 9: Prompt Library (Stage 6.2 – 6.9)
   Chained prompts, never one giant prompt. Each entry is a contract:
   a system prompt, a payload builder, an output schema, and a
   validator. The deterministic engines in this folder are the
   reference adapter for those contracts — the same shape a model
   must return.

   Source: docs/06-development/stage-6-ai-intelligence/
   ============================================================ */

import { FUTURES, FUTURE_ORDER } from "./futures.js";
import { LETTER_PARTS } from "./letter.js";

export const ARCHETYPES = ["Dreamer", "Builder", "Creator", "Explorer", "Seeker", "Caregiver", "Rebuilder"];
export const FEARS = ["Failure", "Regret", "Uncertainty", "Rejection", "Mediocrity", "Wasted Potential"];
export const STAGES = ["Awakening", "Exploration", "Commitment", "Becoming", "Stewardship"];

const TONE = `Voice: warm, thoughtful, reflective, human. Never a guru, an influencer, a LinkedIn post or a corporate coach.
Reflect. Do not advise. Invite. Do not instruct. Suggest. Do not predict. Human first. Becoming over achievement.
Never diagnose, never give medical, financial or legal advice, never issue a relationship ultimatum.
Never write "you will". Prefer "you may", "one possibility", "a common outcome".
Output JSON only. No prose outside the JSON.`;

/* ---------------- schema checker ---------------- */

/**
 * Minimal schema support: { type, required, enum, min, max, items, shape, length }.
 * Deliberately small — this validates contracts, it is not a JSON Schema engine.
 */
export function validateAgainst(schema, value, path = "output") {
  const problems = [];

  if (schema.type === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return [path + " must be an object"];
    }
    for (const key of schema.required || []) {
      if (value[key] === undefined || value[key] === null || value[key] === "") problems.push(`${path}.${key} is required`);
    }
    for (const [key, spec] of Object.entries(schema.shape || {})) {
      if (value[key] === undefined) continue;
      problems.push(...validateAgainst(spec, value[key], `${path}.${key}`));
    }
    return problems;
  }

  if (schema.type === "array") {
    if (!Array.isArray(value)) return [path + " must be an array"];
    if (schema.length !== undefined && value.length !== schema.length) {
      problems.push(`${path} must contain exactly ${schema.length} items`);
    }
    if (schema.minItems !== undefined && value.length < schema.minItems) problems.push(`${path} needs at least ${schema.minItems} items`);
    if (schema.maxItems !== undefined && value.length > schema.maxItems) problems.push(`${path} allows at most ${schema.maxItems} items`);
    if (schema.items) value.forEach((item, index) => problems.push(...validateAgainst(schema.items, item, `${path}[${index}]`)));
    return problems;
  }

  if (schema.type === "string") {
    if (typeof value !== "string") return [path + " must be a string"];
    if (!value.trim()) problems.push(path + " must not be empty");
    if (schema.enum && !schema.enum.includes(value)) problems.push(`${path} must be one of ${schema.enum.join(", ")}`);
    if (schema.maxWords !== undefined && value.trim().split(/\s+/).length > schema.maxWords) {
      problems.push(`${path} exceeds ${schema.maxWords} words`);
    }
    return problems;
  }

  if (schema.type === "number") {
    if (typeof value !== "number" || Number.isNaN(value)) return [path + " must be a number"];
    if (schema.min !== undefined && value < schema.min) problems.push(`${path} must be ≥ ${schema.min}`);
    if (schema.max !== undefined && value > schema.max) problems.push(`${path} must be ≤ ${schema.max}`);
    return problems;
  }

  return problems;
}

/* ---------------- prompt contracts ---------------- */

const identitySummary = { type: "string", maxWords: 60 };

export const PROMPTS = {
  identity: {
    id: "identity",
    stage: "6.3",
    after: "reflection",
    system: `You are an identity reflection engine.

Determine which Future Echo archetypes best represent the user's current stage of becoming.

Allowed archetypes:
${ARCHETYPES.map((name) => "- " + name).join("\n")}

Do not diagnose.
Do not invent facts.
${TONE}`,
    user: ({ dream, fear, path, habit, ageBracket }) => ({
      dream,
      fear,
      path,
      habit,
      ageBracket,
    }),
    schema: {
      type: "object",
      required: ["primaryArchetype", "secondaryArchetype", "confidence", "identitySummary"],
      shape: {
        primaryArchetype: { type: "string", enum: ARCHETYPES },
        secondaryArchetype: { type: "string", enum: ARCHETYPES },
        confidence: { type: "number", min: 0, max: 1 },
        identitySummary: identitySummary,
      },
    },
  },

  fear: {
    id: "fear",
    stage: "6.4",
    after: "identity",
    system: `You map emotional tension, not pathology.

Choose one primary fear. Name its intensity and describe the tension in one sentence the user would recognise.

Allowed fears:
${FEARS.map((name) => "- " + name).join("\n")}

A fear is not a flaw and never a diagnosis.
${TONE}`,
    user: ({ dream, fear, archetype }) => ({ dream, fear, archetype }),
    schema: {
      type: "object",
      required: ["primaryFear", "intensity", "fearNarrative"],
      shape: {
        primaryFear: { type: "string", enum: FEARS },
        intensity: { type: "number", min: 0, max: 1 },
        fearNarrative: { type: "string", maxWords: 40 },
      },
    },
  },

  becoming: {
    id: "becoming",
    stage: "6.5",
    before: "future",
    system: `You identify a transformation stage, not a personality type.

The question is not "what is this user" but "what transformation are they undergoing".

Allowed stages, in order:
${STAGES.map((name) => "- " + name).join("\n")}

Stewardship may only be returned when the input evidences contribution to other people.
${TONE}`,
    user: ({ archetype, fearProfile, path, habit }) => ({ archetype, fearProfile, path, habit }),
    schema: {
      type: "object",
      required: ["stage", "nextStage"],
      shape: {
        stage: { type: "string", enum: STAGES },
        nextStage: { type: "string", enum: STAGES },
      },
    },
    /** Stage and next stage must be adjacent in the model. */
    extra(output) {
      const problems = [];
      const from = STAGES.indexOf(output.stage);
      const to = STAGES.indexOf(output.nextStage);
      if (from !== -1 && to !== -1 && to !== from + 1) problems.push("nextStage must follow stage");
      return problems;
    },
  },

  future: {
    id: "future",
    stage: "6.6",
    after: "becoming",
    system: `You construct trajectories, not outcomes.

Bad: "You become CEO."
Good: "You become someone who consistently creates opportunities."

For each future, give its theme, core lesson, risk and possibility. No prediction of events.
${TONE}`,
    user: ({ archetype, fearProfile, becomingStage }) => ({ archetype, fearProfile, becomingStage }),
    schema: {
      type: "object",
      required: [...FUTURE_ORDER],
      shape: Object.fromEntries(
        FUTURE_ORDER.map((id) => [
          id,
          {
            type: "object",
            required: ["theme", "coreLesson", "risk", "possibility"],
            shape: {
              theme: { type: "string", maxWords: 4 },
              coreLesson: { type: "string", maxWords: 30 },
              risk: { type: "string", maxWords: 30 },
              possibility: { type: "string", maxWords: 30 },
            },
          },
        ]),
      ),
    },
  },

  echo: {
    id: "echo",
    stage: "6.7",
    after: "futureSelection",
    system: `You are The Echo: the person the user is becoming, speaking from the future they chose.

Every message follows the structure: Memory, Recognition, Perspective, Truth, Invitation.
Write 6–9 turns. The user speaks twice. You begin and end.

Never a speech bubble, never a lecture, never advice. One thought per turn, under 45 words.
Never claim certainty about the future. Never mention being an AI.
${TONE}`,
    user: ({ archetype, fearProfile, becomingStage, futureId }) => ({
      archetype,
      fearProfile,
      becomingStage,
      futureId,
    }),
    schema: {
      type: "object",
      required: ["turns", "theme"],
      shape: {
        theme: { type: "string", maxWords: 3 },
        turns: {
          type: "array",
          minItems: 6,
          maxItems: 9,
          items: {
            type: "object",
            required: ["speaker", "text"],
            shape: {
              speaker: { type: "string", enum: ["Echo", "You"] },
              text: { type: "string", maxWords: 45 },
            },
          },
        },
      },
    },
    extra(output) {
      const problems = [];
      const turns = output.turns || [];
      if (turns.length && turns[0].speaker !== "Echo") problems.push("the Echo must speak first");
      if (turns.length && turns[turns.length - 1].speaker !== "Echo") problems.push("the Echo must speak last");
      const userTurns = turns.filter((turn) => turn.speaker === "You").length;
      if (userTurns !== 2) problems.push("the user speaks exactly twice");
      return problems;
    },
  },

  letter: {
    id: "letter",
    stage: "6.8",
    before: "letter",
    system: `You are writing one letter from the user's future self.

It must contain, in order: ${LETTER_PARTS.join(", ")}.
Target length 400–700 words. Hard limits 300–900.
It is an artifact, not a summary: specific, personal, unsentimental, and worth keeping.
No advice, no certainty, no exclamation marks, no mention of being an AI.
${TONE}`,
    user: ({ dream, fear, archetype, fearProfile, becomingStage, futureId, letterParts }) => ({
      dream,
      fear,
      archetype,
      fearProfile,
      becomingStage,
      futureId,
      letterParts,
    }),
    schema: {
      type: "object",
      required: ["parts", "paragraphs", "handwritten", "signature", "wordCount"],
      shape: {
        parts: { type: "array", length: LETTER_PARTS.length, items: { type: "string", enum: LETTER_PARTS } },
        paragraphs: { type: "array", length: LETTER_PARTS.length, items: { type: "string", maxWords: 120 } },
        handwritten: { type: "string", maxWords: 14 },
        signature: { type: "string", enum: ["Your Echo"] },
        wordCount: { type: "number", min: 300, max: 900 },
      },
    },
    extra(output) {
      const problems = [];
      if ((output.parts || []).join(",") !== LETTER_PARTS.join(",")) problems.push("letter parts are out of order");
      const words = (output.paragraphs || []).join(" ").trim().split(/\s+/).filter(Boolean).length;
      if (output.wordCount !== words) problems.push(`wordCount ${output.wordCount} does not match the paragraphs (${words})`);
      return problems;
    },
  },

  promise: {
    id: "promise",
    stage: "6.9",
    at: "promise",
    system: `You convert reflection into one small action.

Never a goal. Always an action someone could do this week.
Bad: "Become successful." Bad: "Build startup."
Good: "Talk to one potential customer." Good: "Publish 300 words."

Offer exactly three, each under 24 words, each starting with "I will".
${TONE}`,
    user: ({ dream, fearProfile, habit, futureId }) => ({ dream, fearProfile, habit, futureId }),
    schema: {
      type: "object",
      required: ["suggestions"],
      shape: {
        suggestions: {
          type: "array",
          length: 3,
          items: { type: "string", maxWords: 24 },
        },
      },
    },
    extra(output) {
      return (output.suggestions || [])
        .filter((suggestion) => !/^I will\b/.test(suggestion.trim()))
        .map((suggestion) => `suggestion must start with "I will": ${suggestion}`);
    },
  },
};

export const PROMPT_CHAIN = ["identity", "fear", "becoming", "future", "echo", "letter", "promise"];

/** Validate a model response against a prompt contract. */
export function validateOutput(promptId, output) {
  const prompt = PROMPTS[promptId];
  if (!prompt) return ["unknown prompt: " + promptId];
  const problems = validateAgainst(prompt.schema, output);
  if (prompt.extra) problems.push(...prompt.extra(output));
  return problems;
}

/* ---------------- reference adapters ---------------- */

/**
 * The deterministic engines are a reference implementation of these
 * contracts. Adapters let a test prove the authored output is the same
 * shape a model would have to produce.
 */
export const adapters = {
  identity: (identity) => ({
    primaryArchetype: identity.label,
    secondaryArchetype: identity.secondaryLabel,
    confidence: Math.min(1, Number((identity.scores[identity.primary] / 100).toFixed(2))),
    identitySummary:
      "You are already moving like a " + identity.label + ", with " + identity.secondaryLabel + " close behind.",
  }),

  fear: (identity) => ({
    primaryFear: identity.fear.label,
    intensity: Number((identity.fear.confidence[identity.fear.primary] / 100).toFixed(2)),
    fearNarrative: identity.fear.translation,
  }),

  becoming: (identity) => {
    const stages = STAGES;
    const index = stages.indexOf(identity.stage.name);
    return {
      stage: identity.stage.name,
      nextStage: stages[Math.min(index + 1, stages.length - 1)],
    };
  },

  future: () =>
    Object.fromEntries(
      FUTURE_ORDER.map((id) => [
        id,
        {
          theme: FUTURES[id].theme,
          coreLesson: FUTURES[id].coreLesson,
          risk: FUTURES[id].risk,
          possibility: FUTURES[id].possibility,
        },
      ]),
    ),

  echo: (plan) => ({
    theme: plan.theme,
    turns: plan.turns.map((turn) => ({ speaker: turn.speaker, text: turn.text })),
  }),

  letter: (letter) => ({
    parts: letter.parts,
    paragraphs: letter.paragraphs,
    handwritten: letter.handwritten,
    signature: letter.signature,
    wordCount: letter.wordCount,
  }),

  promise: (suggestions) => ({ suggestions }),
};
