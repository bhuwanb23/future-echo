import * as echo from "./echo";
import * as letters from "./letters";
import * as copy from "./copy";
import * as fragments from "./fragments";
import * as timing from "./timing";
import * as voice from "./voice";

export { quoteExcerpt } from "./quote";
export { echo, letters, copy, fragments, timing, voice };

/**
 * JSON-serializable snapshot of the canonical narrative content.
 *
 * `scripts/export-content.ts` writes this to `demo/data/canonical-content.json`
 * so the prototype has a generated view of the product's copy, and the
 * narrative test suite fails if the snapshot drifts.
 */
export const NARRATIVE_CONTENT = {
  version: "future-echo/narrative-content@1",
  source: "future-echo/src/content",
  rules: {
    headingMaxWords: voice.HEADING_MAX_WORDS,
    letterMinWords: voice.LETTER_MIN_WORDS,
    letterMaxWords: voice.LETTER_MAX_WORDS,
    letterTargetWords: voice.LETTER_TARGET_WORDS,
    letterParts: voice.LETTER_PARTS,
    echoTurnCount: voice.ECHO_TURN_COUNT,
    echoStageOrder: voice.ECHO_STAGE_ORDER,
    bannedWords: voice.BANNED_WORDS,
  },
  echo: {
    opening: echo.ECHO_OPENING,
    dreamTemplate: echo.ECHO_DREAM_TEMPLATE,
    dreamFallback: echo.ECHO_DREAM_FALLBACK,
    archetypeRecognition: echo.ECHO_ARCHETYPE_RECOGNITION,
    fearRecognition: echo.ECHO_FEAR_RECOGNITION,
    futureWisdom: echo.ECHO_FUTURE_WISDOM,
    becoming: echo.ECHO_BECOMING,
    truth: echo.ECHO_TRUTH,
    invitation: echo.ECHO_INVITATION,
    closing: echo.ECHO_CLOSING,
  },
  letters: {
    title: letters.LETTER_TITLE,
    dreamTemplate: letters.LETTER_DREAM_TEMPLATE,
    dreamFallback: letters.LETTER_DREAM_FALLBACK,
    fearQuoteTemplate: letters.LETTER_FEAR_QUOTE_TEMPLATE,
    recognition: letters.LETTER_RECOGNITION,
    archetype: letters.LETTER_ARCHETYPE,
    habit: letters.LETTER_HABIT,
    habitFallback: letters.LETTER_HABIT_FALLBACK,
    fear: letters.LETTER_FEAR,
    truth: letters.LETTER_TRUTH,
    turningPoint: letters.LETTER_TURNING_POINT,
    becoming: letters.LETTER_BECOMING,
    gratitude: letters.LETTER_GRATITUDE,
    gratitudeArchetype: letters.LETTER_GRATITUDE_ARCHETYPE,
    closing: letters.LETTER_CLOSING,
    signature: letters.LETTER_SIGNATURE,
  },
  copy: copy.COPY,
  fragments: {
    memoryFragmentTitles: fragments.MEMORY_FRAGMENT_TITLES,
    forgottenFutureDialogue: fragments.FORGOTTEN_FUTURE_DIALOGUE,
    lightDialogue: fragments.LIGHT_DIALOGUE,
  },
  timing: {
    openingContinueMs: timing.OPENING_CONTINUE_MS,
    echoArrivalMs: timing.ECHO_ARRIVAL_MS,
    echoTurnMs: timing.ECHO_TURN_MS,
    letterReadMarkerMs: timing.LETTER_READ_MARKER_MS,
    promiseStarHoldMs: timing.PROMISE_STAR_HOLD_MS,
    promiseLaunchHoldMs: timing.PROMISE_LAUNCH_HOLD_MS,
    finaleObservatoryMs: timing.FINALE_OBSERVATORY_MS,
    finaleEndingMs: timing.FINALE_ENDING_MS,
    fractureDurations: timing.FRACTURE_DURATIONS,
    waitingDurations: timing.WAITING_DURATIONS,
    waitingPhaseOrder: timing.WAITING_PHASE_ORDER,
  },
} as const;
