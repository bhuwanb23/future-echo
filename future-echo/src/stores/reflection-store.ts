import { create } from "zustand";

export type ReflectionStep = "dream" | "fear" | "path" | "habit" | "age";

const STEPS: ReflectionStep[] = ["dream", "fear", "path", "habit", "age"];

interface ReflectionState {
  currentStep: ReflectionStep;
  completedSteps: ReflectionStep[];
  next: () => void;
  back: () => void;
  reset: () => void;
}

export const useReflectionStore = create<ReflectionState>((set) => ({
  currentStep: "dream",
  completedSteps: [],
  next: () =>
    set((state) => {
      const index = STEPS.indexOf(state.currentStep);
      if (index >= STEPS.length - 1) return state;

      const nextStep = STEPS[index + 1];
      return {
        currentStep: nextStep,
        completedSteps: [...new Set([...state.completedSteps, state.currentStep])],
      };
    }),
  back: () =>
    set((state) => {
      const index = STEPS.indexOf(state.currentStep);
      if (index <= 0) return state;
      return { currentStep: STEPS[index - 1] };
    }),
  reset: () => set({ currentStep: "dream", completedSteps: [] }),
}));
