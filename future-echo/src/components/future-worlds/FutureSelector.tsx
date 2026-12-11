"use client";

import { useFutureStore } from "@/stores/future-store";
import { FutureWorld } from "./FutureWorld";
import { COPY } from "@/content/copy";

const futures = [
  { type: "familiar" as const, color: "#6EE7FF", ...COPY.futures.familiar },
  { type: "brave" as const, color: "#FFD166", ...COPY.futures.brave },
  { type: "waiting" as const, color: "#6B7280", ...COPY.futures.waiting },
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
