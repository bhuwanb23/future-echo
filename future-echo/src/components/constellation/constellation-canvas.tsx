import type { ConstellationNode } from "@/types/constellation";
import { ConstellationConnection } from "./constellation-connection";
import { ConstellationNode as NodeView } from "./constellation-node";

interface CanvasNode extends ConstellationNode {
  color: string;
  size: number;
}

interface ConstellationCanvasProps {
  nodes: CanvasNode[];
}

const connections = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
] as const;

export function ConstellationCanvas({ nodes }: ConstellationCanvasProps) {
  return (
    <div className="relative mx-auto h-[520px] w-full max-w-3xl">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="-260 -260 520 520"
        aria-hidden="true"
      >
        {connections.map(([from, to], index) => {
          const start = nodes[from];
          const end = nodes[to];
          if (!start || !end) return null;

          return (
            <ConstellationConnection
              key={`${start.id}-${end.id}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              delay={2 + index * 0.15}
            />
          );
        })}
      </svg>

      {nodes.map((node, index) => (
        <NodeView
          key={node.id}
          label={node.label}
          x={node.x}
          y={node.y}
          color={node.color}
          size={node.size}
          delay={index * 0.5}
        />
      ))}
    </div>
  );
}
