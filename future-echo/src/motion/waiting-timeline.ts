import gsap from "gsap";
import type { WaitingPhase } from "@/types/waiting";
import { COPY } from "@/content/copy";
import {
  WAITING_DURATIONS,
  WAITING_PHASE_ORDER,
} from "@/content/timing";

export const waitingDurations = WAITING_DURATIONS;

export const waitingPhaseOrder = WAITING_PHASE_ORDER;

export const waitingCaptions: Partial<Record<WaitingPhase, string>> =
  COPY.waiting.captions;

export function createWaitingTimeline(
  onPhase: (phase: WaitingPhase) => void,
) {
  let elapsed = 0;

  const timeline = gsap.timeline({
    onComplete: () => onPhase("echo"),
  });

  waitingPhaseOrder.forEach((phase) => {
    timeline.call(() => onPhase(phase), [], elapsed);

    const duration = waitingDurations[phase] / 1000;
    timeline.to({}, { duration }, elapsed);
    elapsed += duration;
  });

  return timeline;
}

export const waitingTimelineTotal = Object.values(waitingDurations).reduce(
  (total, duration) => total + duration,
  0,
);
