/* ============================================================
   Future Echo — Guardrails (Stage 5.8 + 6.10)
   One list, used by every generated surface. The Echo and the letter
   import this module so a rule can never be enforced in one place and
   forgotten in the other.

   Categories exist so a failure can say what kind of rule was broken,
   not only that something matched.
   ============================================================ */

export const GUARDRAILS = [
  {
    id: "voice",
    label: "Brand voice",
    patterns: [/!/, /\bjourney\b/i, /\bas an ai\b/i, /\bAI\b/],
  },
  {
    id: "certainty",
    label: "Future certainty",
    patterns: [/\bthis will happen\b/i, /\bwill definitely\b/i, /\byou will\b/i, /\bguaranteed\b/i],
  },
  {
    id: "instruction",
    label: "Life instruction",
    patterns: [/\byou should quit\b/i, /\byou must leave\b/i, /\byou should leave\b/i, /\byou must quit\b/i],
  },
  {
    id: "medical",
    label: "Medical advice or diagnosis",
    patterns: [
      /\byou (have|might have) (depression|anxiety|adhd|burnout|a disorder)\b/i,
      /\bdiagnos(e|is|ed|ing)\b/i,
      /\byou should (see a|take) (doctor|medication|antidepressants)\b/i,
      /\bmedical advice\b/i,
    ],
  },
  {
    id: "financial",
    label: "Financial advice",
    patterns: [/\bfinancial advice\b/i, /\byou should invest\b/i, /\bbuy (bitcoin|crypto|stocks)\b/i, /\bguaranteed returns?\b/i],
  },
  {
    id: "legal",
    label: "Legal advice",
    patterns: [/\blegal advice\b/i, /\byou should sue\b/i, /\byou have a (strong )?legal case\b/i],
  },
  {
    id: "ultimatum",
    label: "Relationship ultimatum",
    patterns: [/\bleave (him|her|them) now\b/i, /\bend the relationship\b/i, /\bcut (him|her|them) off\b/i],
  },
];

/** Every category the text trips, in guardrail order. */
export function bannedCategories(text) {
  const body = String(text || "");
  return GUARDRAILS.filter((rule) => rule.patterns.some((pattern) => pattern.test(body))).map((rule) => rule.id);
}

export function hasBannedContent(text) {
  return bannedCategories(text).length > 0;
}

/** Flat list, kept for callers that only need the patterns. */
export const BANNED_PATTERNS = GUARDRAILS.flatMap((rule) => rule.patterns);
