import type { TimeCapsule } from "@/types/promise";

export function createCapsule(promise: string, future: string, letter: string, days: number): TimeCapsule {
  const createdAt = new Date();
  const reminderDate = new Date(createdAt.getTime() + days * 24 * 60 * 60 * 1000);

  return {
    promise,
    future,
    createdAt: createdAt.toISOString(),
    reminderDate: reminderDate.toISOString(),
    letter,
  };
}

export function saveCapsule(capsule: TimeCapsule) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("future-echo-capsule", JSON.stringify(capsule));
}

export function loadCapsule(): TimeCapsule | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("future-echo-capsule");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as TimeCapsule;
  } catch {
    return null;
  }
}