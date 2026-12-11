/**
 * Stage 2.9 — Replay / return-visit model.
 *
 * Ported from `demo/engine/capsule.js`. Visit 1 is the first journey; later
 * visits ask one question, never the whole flow again. The model is pure —
 * storage (visit counter, capsule record) lives in `lib/autosave.ts` and
 * `scenes/promise/time-capsule.ts`.
 */

export const CAPSULE_DAYS = [30, 90, 365] as const;

export interface VisitInfo {
  name: string;
  question: string;
}

export const VISITS: Readonly<Record<number, VisitInfo>> = {
  1: {
    name: "Potential",
    question: "What did you promise, and what did you actually do?",
  },
  2: {
    name: "Progress",
    question: "What changed since the letter?",
  },
  3: {
    name: "Transformation",
    question: "What are you becoming now?",
  },
  4: {
    name: "Legacy",
    question: "Who benefits from who you have become?",
  },
};

export type ReturnMode = "first-journey" | "return" | "early-return";

export interface ReturnVisit {
  visit: number;
  name: string;
  question: string;
  capsuleReady: boolean;
  daysUntilCapsule: number | null;
  mode: ReturnMode;
}

export function daysUntil(isoDate: string | null | undefined, now: Date = new Date()): number | null {
  if (!isoDate) return null;
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) return null;
  return Math.ceil((target - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function isCapsuleReady(
  capsuleDateValue: string | null | undefined,
  now: Date = new Date(),
): boolean {
  const days = daysUntil(capsuleDateValue, now);
  return days !== null && days <= 0;
}

/**
 * The visit a returning user is on. `completedVisits` is how many journeys
 * have been completed (persisted); the current visit is the next one,
 * capped at Legacy (4), matching the demo model.
 */
export function returnVisit(
  completedVisits: number,
  capsuleReminderDate: string | null | undefined,
  now: Date = new Date(),
): ReturnVisit {
  const visits = Number.isFinite(completedVisits) ? Math.max(0, Math.floor(completedVisits)) : 0;
  const next = Math.min(visits + 1, 4);
  const ready = isCapsuleReady(capsuleReminderDate, now);

  return {
    visit: next,
    name: VISITS[next].name,
    question: VISITS[next].question,
    capsuleReady: ready,
    daysUntilCapsule: daysUntil(capsuleReminderDate, now),
    mode: next === 1 ? "first-journey" : ready ? "return" : "early-return",
  };
}

/** The countdown line shown beside the sealed promise. */
export function countdownText(visit: ReturnVisit): string {
  const days = visit.daysUntilCapsule;
  if (days === null) return "Your capsule is sealed.";
  if (days > 0) return `${days} day${days === 1 ? "" : "s"} until your capsule opens.`;
  return "Your capsule is ready to open.";
}
