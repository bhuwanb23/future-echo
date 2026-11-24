import { create } from "zustand";
import type { FutureType } from "@/types/experience";
import type { PromiseData } from "@/types/promise";

interface FutureState {
  selectedFuture: FutureType | null;
  promise: PromiseData | null;
  selectFuture: (future: FutureType) => void;
  setPromise: (promise: PromiseData) => void;
  reset: () => void;
}

export const useFutureStore = create<FutureState>((set) => ({
  selectedFuture: null,
  promise: null,
  selectFuture: (future) => set({ selectedFuture: future }),
  setPromise: (promise) => set({ promise }),
  reset: () => set({ selectedFuture: null, promise: null }),
}));