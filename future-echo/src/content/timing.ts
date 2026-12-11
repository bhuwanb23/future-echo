import type { WaitingPhase } from "@/types/waiting";

/**
 * Stage 1 timing sheet.
 *
 * Every duration the narrative depends on, in one place. Scene code imports
 * these instead of hard-coding milliseconds. The judge-cut figures live in
 * `docs/04-production-planning/stage-2-experience-architecture/2.11`.
 */

export const OPENING_CONTINUE_MS = 4200;

export const ECHO_ARRIVAL_MS = 1200;

/** How long one Echo line holds before the room advances. */
export const ECHO_TURN_MS = 6000;

/** The letter marks itself read after this long, without blocking the user. */
export const LETTER_READ_MARKER_MS = 9000;

/** How long the promise star holds after a valid promise is made. */
export const PROMISE_STAR_HOLD_MS = 6000;

/** How long the capsule launch holds before the finale begins. */
export const PROMISE_LAUNCH_HOLD_MS = 6000;

/** How long the finale observatory holds before the ending lines appear. */
export const FINALE_OBSERVATORY_MS = 4000;

/** How long the finale ending lines hold before the screen rests dark. */
export const FINALE_ENDING_MS = 10000;

export const FRACTURE_DURATIONS = {
  stable: 4000,
  vibrating: 3000,
  collapsing: 4000,
  singularity: 2000,
  fracturing: 7000,
} as const;

export type FracturePhase = keyof typeof FRACTURE_DURATIONS;

export const WAITING_DURATIONS: Record<Exclude<WaitingPhase, "echo">, number> = {
  arrival: 4500,
  unchosen: 7000,
  silence: 5500,
  forgotten: 13000,
  darkest: 3000,
  light: 8000,
};

export const WAITING_PHASE_ORDER: Exclude<WaitingPhase, "echo">[] = [
  "arrival",
  "unchosen",
  "silence",
  "forgotten",
  "darkest",
  "light",
];
