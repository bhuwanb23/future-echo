export interface Scene {
  id: string;
  enter: () => void;
  exit: () => void;
}
