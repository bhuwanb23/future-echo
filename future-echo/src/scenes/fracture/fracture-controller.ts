import { useEffect } from "react";
import { useFractureStore } from "@/stores/fracture-store";
import { fractureDurations } from "@/motion/fracture";

export function useFractureController() {
  const setPhase = useFractureStore((state) => state.setPhase);

  useEffect(() => {
    let cancelled = false;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, ms);
      });

    const run = async () => {
      setPhase("stable");
      await wait(fractureDurations.stable);
      if (cancelled) return;

      setPhase("vibrating");
      await wait(fractureDurations.vibrating);
      if (cancelled) return;

      setPhase("collapsing");
      await wait(fractureDurations.collapsing);
      if (cancelled) return;

      setPhase("singularity");
      await wait(fractureDurations.singularity);
      if (cancelled) return;

      setPhase("fracturing");
      await wait(fractureDurations.fracturing);
      if (cancelled) return;

      setPhase("revealed");
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [setPhase]);
}
