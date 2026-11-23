import gsap from "gsap";
import type { WaitingPhase } from "@/types/waiting";

export const waitingDurations: Record<Exclude<WaitingPhase, "echo">, number> = {
  arrival: 4500,
  unchosen: 7000,
  silence: 5500,
  forgotten: 13000,
  darkest: 3000,
  light: 8000,
};

export const waitingPhaseOrder: Exclude<WaitingPhase, "echo">[] = [
  "arrival",
  "unchosen",
  "silence",
  "forgotten",
  "darkest",
  "light",
];

export const waitingCaptions: Partial<Record<WaitingPhase, string>> = {
  arrival: "Every choice leaves a room behind.",
  unchosen: "Not every possibility becomes a life.",
  silence: "Nothing here is angry. Nothing here is waiting for an apology.",
};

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
