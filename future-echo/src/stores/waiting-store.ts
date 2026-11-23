import { create } from "zustand";
import type { WaitingPhase } from "@/types/waiting";

interface WaitingState {
  phase: WaitingPhase;
  setPhase: (phase: WaitingPhase) => void;
  reset: () => void;
}

export const useWaitingStore = create<WaitingState>((set) => ({
  phase: "arrival",
  setPhase: (phase) => set({ phase }),
  reset: () => set({ phase: "arrival" }),
}));
