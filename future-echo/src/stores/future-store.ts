import { create } from "zustand";
import type { FutureType } from "@/types/experience";

interface FutureState {
  selectedFuture: FutureType | null;
  selectFuture: (future: FutureType) => void;
  reset: () => void;
}

export const useFutureStore = create<FutureState>((set) => ({
  selectedFuture: null,
  selectFuture: (future) => set({ selectedFuture: future }),
  reset: () => set({ selectedFuture: null }),
}));
