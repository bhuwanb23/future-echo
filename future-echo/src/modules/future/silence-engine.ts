import type { WaitingPhase } from "@/types/waiting";

export interface SilenceState {
  motionMultiplier: number;
  brightness: number;
  particleDensity: number;
}

type SilenceDepth = "open" | "hushed" | "hollow" | "absent" | "returning";

const silenceStates: Record<SilenceDepth, SilenceState> = {
  open: {
    motionMultiplier: 0.8,
    brightness: 0.82,
    particleDensity: 0.55,
  },
  hushed: {
    motionMultiplier: 0.55,
    brightness: 0.68,
    particleDensity: 0.4,
  },
  hollow: {
    motionMultiplier: 0.35,
    brightness: 0.56,
    particleDensity: 0.28,
  },
  absent: {
    motionMultiplier: 0.2,
    brightness: 0.4,
    particleDensity: 0.18,
  },
  returning: {
    motionMultiplier: 0.75,
    brightness: 1,
    particleDensity: 0.6,
  },
};

const phaseDepth: Record<WaitingPhase, SilenceDepth> = {
  arrival: "open",
  unchosen: "hushed",
  silence: "hollow",
  forgotten: "hollow",
  darkest: "absent",
  light: "returning",
  echo: "returning",
};

export function getSilenceState(depth: SilenceDepth): SilenceState {
  return silenceStates[depth];
}

export function getSilenceForPhase(phase: WaitingPhase): SilenceState {
  return getSilenceState(phaseDepth[phase]);
}
