import type { PromiseStar } from "@/types/promise";
import type { FutureType } from "@/types/experience";

const colorByFuture: Record<FutureType, string> = {
  familiar: "#6EE7FF",
  brave: "#FFD166",
  waiting: "#C084FC",
};

export function createPromiseStar(promise: string, future: FutureType | null): PromiseStar {
  return {
    id: `promise-star-${Date.now()}`,
    promise,
    brightness: 1,
    color: colorByFuture[future ?? "waiting"],
    createdAt: new Date().toISOString(),
  };
}