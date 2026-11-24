"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { FracturePhase } from "@/stores/fracture-store";

import { getParticleBudget } from "@/lib/particle-budget";

const COUNT = getParticleBudget();
const clusters = [
  [0, 1.5, 0],
  [-1.5, 0, 0],
  [1.5, 0, 0],
  [0, -1.5, 0],
] as const;

type ParticleBuffers = {
  base: Float32Array;
  positions: Float32Array;
  targets: Float32Array;
};

function createBasePositions() {
  const positions = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const cluster = clusters[i % clusters.length];
    const radius = 0.35 * Math.random();
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = cluster[0] + radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = cluster[1] + radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = cluster[2] + radius * Math.cos(phi);
  }
  return positions;
}

function Particles({ phase }: { phase: FracturePhase }) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const buffersRef = useRef<ParticleBuffers | null>(null);

  useEffect(() => {
    const base = createBasePositions();
    const positions = base.slice();
    const targets = base.slice();
    buffersRef.current = { base, positions, targets };

    const geometry = geometryRef.current;
    if (geometry) {
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    }
  }, []);

  useEffect(() => {
    const buffers = buffersRef.current;
    if (!buffers) return;

    const { base, targets } = buffers;

    if (phase === "stable" || phase === "vibrating") {
      targets.set(base);
    } else if (phase === "collapsing" || phase === "singularity") {
      targets.fill(0);
    } else {
      for (let i = 0; i < COUNT; i++) {
        const group = i % 3;
        const spread = 0.45;
        targets[i * 3] = (group - 1) * 2.6 + (Math.random() - 0.5) * spread;
        targets[i * 3 + 1] = (Math.random() - 0.5) * 2.2;
        targets[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
      }
    }
  }, [phase]);

  useFrame(() => {
    const points = pointsRef.current;
    const buffers = buffersRef.current;
    if (!points || !buffers) return;

    const { positions, targets } = buffers;
    const speed = phase === "collapsing" ? 0.06 : 0.045;
    for (let i = 0; i < positions.length; i++) {
      positions[i] += (targets[i] - positions[i]) * speed;
      if (phase === "vibrating") {
        positions[i] += (Math.random() - 0.5) * 0.015;
      }
    }

    const attribute = points.geometry.getAttribute("position") as THREE.BufferAttribute;
    attribute.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef} />
      <pointsMaterial
        size={0.03}
        color="#ffffff"
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export function FractureCanvas({ phase }: { phase: FracturePhase }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      className="absolute inset-0"
    >
      <color attach="background" args={["#000000"]} />
      <ambientLight intensity={0.4} />
      <Particles phase={phase} />
    </Canvas>
  );
}
