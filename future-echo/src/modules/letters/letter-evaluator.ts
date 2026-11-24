import type { GeneratedLetter, LetterContext } from "@/types/letter";
import { LETTER_WORD_MIN, LETTER_WORD_MAX, FORBIDDEN_PREDICTION_PATTERNS } from "./rules";

export interface LetterEvaluation {
  valid: boolean;
  score: number;
  issues: string[];
  wordCount: number;
}

export function evaluateLetter(letter: GeneratedLetter, context: LetterContext): LetterEvaluation {
  const issues: string[] = [];
  const fullText = Object.values(letter).join("\n\n");
  const words = fullText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  if (wordCount < LETTER_WORD_MIN) issues.push("Letter is too short.");
  if (wordCount > LETTER_WORD_MAX) issues.push("Letter is too long.");

  const lower = fullText.toLowerCase();
  const archetype = context.archetype.toLowerCase();
  const future = context.selectedFuture.toLowerCase();
  const fear = context.fear.toLowerCase().trim();

  if (!lower.includes(archetype)) issues.push("Letter does not reference archetype.");
  if (!lower.includes(future)) issues.push("Letter does not reference selected future.");
  if (fear && !lower.includes(fear.slice(0, Math.min(fear.length, 24)))) {
    // Allow fear-type based references when raw fear text is long.
    if (!lower.includes("fear")) issues.push("Letter does not reference fear.");
  }

  for (const pattern of FORBIDDEN_PREDICTION_PATTERNS) {
    if (pattern.test(fullText)) {
      issues.push(`Forbidden prediction or certainty detected: ${pattern.source}`);
    }
  }

  const score = Math.max(0, 100 - issues.length * 15);
  return {
    valid: issues.length === 0,
    score,
    issues,
    wordCount,
  };
}