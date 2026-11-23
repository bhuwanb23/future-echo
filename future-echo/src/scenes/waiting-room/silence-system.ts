import type { CSSProperties } from "react";
import {
  getSilenceForPhase,
  type SilenceState,
} from "@/modules/future/silence-engine";
import type { WaitingPhase } from "@/types/waiting";

export function getWaitingSilence(phase: WaitingPhase): SilenceState {
  return getSilenceForPhase(phase);
}

export function silenceVariables(silence: SilenceState): CSSProperties {
  return {
    "--waiting-motion": silence.motionMultiplier,
    "--waiting-brightness": silence.brightness,
    "--waiting-density": silence.particleDensity,
  } as CSSProperties;
}
