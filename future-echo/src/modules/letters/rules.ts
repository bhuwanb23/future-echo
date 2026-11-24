export const LETTER_WORD_MIN = 300;
export const LETTER_WORD_MAX = 900;

export const FORBIDDEN_PREDICTION_PATTERNS = [
  /\byou will\b/i,
  /\byou'll\b/i,
  /\bwill become\b/i,
  /\bguaranteed\b/i,
  /\bcertainly\b/i,
  /\bdefinitely\b/i,
  /\bin \d+ years\b/i,
  /\bsalary\b/i,
  /\bjob\b/i,
];

export const CANONICAL_BECOMING_BLOCK = `Becoming happened quietly.

A choice became a habit.

A habit became a pattern.

A pattern became a belief.

A belief became an identity.`;

export const CANONICAL_CLOSING = `The future is not waiting for you.

It is depending on you.`;