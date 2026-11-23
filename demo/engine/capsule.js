/* ============================================================
   Future Echo — Module 7: Capsule Engine (Stage 2.7 / 2.9)
   Local-first storage of the commitment, plus the return-visit model.
   ============================================================ */

export const CAPSULE_DAYS = [30, 90, 365];

export const VISITS = {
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

export function capsuleDate(days, now = new Date()) {
  const allowed = CAPSULE_DAYS.includes(Number(days)) ? Number(days) : 30;
  const date = new Date(now.getTime());
  date.setDate(date.getDate() + allowed);
  return date.toISOString();
}

export function daysUntil(isoDate, now = new Date()) {
  if (!isoDate) return null;
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) return null;
  return Math.ceil((target - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function isCapsuleReady(capsuleDateValue, now = new Date()) {
  const days = daysUntil(capsuleDateValue, now);
  return days !== null && days <= 0;
}

/**
 * Return-visit model (Stage 2.9). Visit 1 is the first journey; later visits
 * ask one question, never the whole flow again.
 */
export function returnVisit(profile, now = new Date()) {
  const visits = Number(profile?.visits || 0);
  const next = Math.min(visits + 1, 4);
  const ready = isCapsuleReady(profile?.capsuleDate, now);

  return {
    visit: next,
    name: VISITS[next].name,
    question: VISITS[next].question,
    capsuleReady: ready,
    daysUntilCapsule: daysUntil(profile?.capsuleDate, now),
    mode: next === 1 ? "first-journey" : ready ? "return" : "early-return",
  };
}

/** Stage 2.8: capsule storage failure must not lose the promise. */
export function capsuleSnapshot(profile) {
  return {
    promise: profile?.promise || "",
    future: profile?.futureSelection || "",
    capsuleDate: profile?.capsuleDate || "",
    letter: profile?.letter || null,
    savedAt: new Date().toISOString(),
  };
}
