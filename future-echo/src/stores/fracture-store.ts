import { create } from "zustand";

export type FracturePhase =
  | "stable"
  | "vibrating"
  | "collapsing"
  | "singularity"
  | "fracturing"
  | "revealed"
  | "selected";

interface FractureState {
  phase: FracturePhase;
  setPhase: (phase: FracturePhase) => void;
  reset: () => void;
}

export const useFractureStore = create<FractureState>((set) => ({
  phase: "stable",
  setPhase: (phase) => set({ phase }),
  reset: () => set({ phase: "stable" }),
}));
