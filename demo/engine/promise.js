/* ============================================================
   Future Echo — Module 6: Promise Engine (Stage 2.5 trigger 4)
   Suggestions only. The user writes the promise; the engine lowers the
   cost of starting one.

   Reality anchor rule (Stage 0.2B): never "change your life", always
   "one action that makes this future slightly more likely".
   ============================================================ */

import { PROMISE_SEEDS } from "./futures.js";
import { fearIntensity } from "./identity.js";

export const WEEKLY_ACTION = {
  explorer: "I will reach out to one new person this week.",
  builder: "I will apply to three opportunities this week.",
  creator: "I will publish one thing this week.",
  caregiver: "I will have one conversation where I am the one being cared for.",
  seeker: "I will write down one question I am actually living with.",
  rebuilder: "I will take one step that only makes sense in the new life.",
  dreamer: "I will start one unfinished project this week.",
};

export const PROMISE_LIMIT = { min: 8, max: 120 };

export function validatePromise(text) {
  const value = String(text || "").trim();
  if (value.length < PROMISE_LIMIT.min) {
    return { ok: false, code: "too_short", message: "A promise needs at least 8 characters." };
  }
  if (value.length > PROMISE_LIMIT.max) {
    return { ok: false, code: "too_long", message: "Keep it under 120 characters." };
  }
  return { ok: true, value };
}

/**
 * Three suggestions, never more. First two come from the future, the third
 * is the archetype's reality anchor. Deduped, length-capped, deterministic.
 */
export function suggestPromises({ identity, futureId } = {}) {
  const futureSeeds = PROMISE_SEEDS[futureId] || PROMISE_SEEDS.brave;
  const anchor = WEEKLY_ACTION[identity?.primary] || "I will do one small thing this week.";

  const candidates = [futureSeeds[0], futureSeeds[1], anchor].filter(Boolean);

  // 6.4: at acute intensity the smallest step leads. Same three suggestions,
  // ordered by cost, so the first thing read is the cheapest thing to do.
  const intensity = fearIntensity(identity);
  if (intensity.tier === "acute") {
    candidates.sort((a, b) => a.length - b.length);
  }

  const seen = new Set();
  const suggestions = [];

  for (const candidate of candidates) {
    const cleaned = candidate.trim().replace(/\.+$/, ".").slice(0, PROMISE_LIMIT.max);
    if (seen.has(cleaned.toLowerCase())) continue;
    seen.add(cleaned.toLowerCase());
    suggestions.push(cleaned);
    if (suggestions.length === 3) break;
  }

  return suggestions;
}
