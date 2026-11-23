"use client";

import { useFutureStore } from "@/stores/future-store";
import { FutureWorld } from "./FutureWorld";

const futures = [
  {
    type: "familiar" as const,
    title: "Familiar",
    description: "Nothing terrible happened.\nNothing extraordinary happened either.",
    color: "#6EE7FF",
    motionLabel: "Slow / Stable / Ordered",
  },
  {
    type: "brave" as const,
    title: "Brave",
    description: "I never became fearless.\nI simply stopped letting fear vote.",
    color: "#FFD166",
    motionLabel: "Energetic / Expanding",
  },
  {
    type: "waiting" as const,
    title: "Waiting",
    description: "Tomorrow became a habit.",
    color: "#6B7280",
    motionLabel: "Minimal / Slow / Fading",
  },
];

export function FutureSelector() {
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const selectFuture = useFutureStore((state) => state.selectFuture);

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {futures.map((future) => (
        <FutureWorld
          key={future.type}
          type={future.type}
          title={future.title}
          description={future.description}
          color={future.color}
          motionLabel={future.motionLabel}
          selected={selectedFuture === future.type}
          dimmed={selectedFuture !== null && selectedFuture !== future.type}
          onSelect={() => selectFuture(future.type)}
        />
      ))}
    </div>
  );
}
