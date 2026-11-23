export interface ConstellationNode {
  id: string;
  label: string;

  x: number;
  y: number;

  type: "dream" | "fear" | "habit" | "path";
}
