"use client";

import { useEffect } from "react";
import { createWaitingTimeline } from "@/motion/waiting-timeline";
import { useWaitingStore } from "@/stores/waiting-store";

export function useWaitingTimeline() {
  const setPhase = useWaitingStore((state) => state.setPhase);

  useEffect(() => {
    useWaitingStore.getState().reset();

    const timeline = createWaitingTimeline(setPhase);

    return () => {
      timeline.kill();
    };
  }, [setPhase]);
}
