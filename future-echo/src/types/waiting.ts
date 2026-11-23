export type WaitingPhase =
  | "arrival"
  | "unchosen"
  | "silence"
  | "forgotten"
  | "darkest"
  | "light"
  | "echo";

export interface MemoryFragmentPosition {
  x: number;
  y: number;
}

export interface MemoryFragmentData {
  id: string;
  title: string;
  opacity: number;
  position: MemoryFragmentPosition;
  lifetime: number;
}
