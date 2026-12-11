/**
 * Compatibility surface for the letter rules. The values live in
 * `src/content/voice.ts` so the tests and the evaluator cannot drift apart.
 */
export {
  LETTER_MAX_WORDS as LETTER_WORD_MAX,
  LETTER_MIN_WORDS as LETTER_WORD_MIN,
  FORBIDDEN_PREDICTION_PATTERNS,
} from "@/content/voice";

export {
  LETTER_BECOMING as CANONICAL_BECOMING_BLOCK,
  LETTER_CLOSING as CANONICAL_CLOSING,
} from "@/content/letters";
