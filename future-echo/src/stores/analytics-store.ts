import { create } from "zustand";

interface AnalyticsState {
  events: string[];
  track: (event: string) => void;
  reset: () => void;
}

export const useAnalyticsStore = create<AnalyticsState>((set) => ({
  events: [],
  track: (event) =>
    set((state) => ({
      events: [...state.events, event],
    })),
  reset: () => set({ events: [] }),
}));