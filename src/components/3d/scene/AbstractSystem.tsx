"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

type Vec3 = [number, number, number];
type Zone = "code" | "systems" | "intelligence";

function readTokens(): Record<Zone | "sun", string> {
  const styles =
    typeof window === "undefined" ? null : getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) =>
    styles?.getPropertyValue(name).trim() || fallback;
  return {
    code: pick("--terra", "#ce6635"),
    systems: pick("--raspberry", "#c8407a"),
    intelligence: pick("--indigo", "#5b63d3"),
    sun: pick("--sun", "#f4d98a"),
  };
}

const NODES_A: Vec3[] = [
  [-2.4, 1.1, 0],
  [0.2, 1.5, -0.8],
  [2.4, 0.9, 0.3],
  [-1.6, -0.8, 0.8],
  [1.3, -1.4, -0.4],
  [3.0, -0.2, -1.1],
];

const ZONES_A: Zone[] = ["code", "systems", "intelligence", "code", "systems", "intelligence"];

const LINES_A: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [1, 4],
  [2, 4],
  [5, 2],
];

const NODES_B: Vec3[] = [
  [-1.7, 1.0, 0],
  [0.5, 0.5, 0],
  [1.9, -0.7, 0],
];

const ZONES_B: Zone[] = ["code", "systems", "intelligence"];

const LINES_B: Array<[number, number]> = [
  [0, 1],
  [1, 2],
];

function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return pointer;
}

function PaperNode({
  point,
  phase,
  color,
  hot,
  sunHighlight,
}: {
  point: Vec3;
  phase: number;
  color: string;
  hot: boolean;
  sunHighlight?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const reduced = useReducedMotion();

  useFrame(({ clock }) => {
    if (!ref.current || reduced) return;
    const t = clock.getElapsedTime();
    const s = 1 + Math.sin(t * 1.1 + phase) * 0.09;
    ref.current.scale.setScalar(s);
  });

  return (
    <group position={point}>
      <mesh ref={ref}>
        <boxGeometry args={[hot ? 0.38 : 0.3, hot ? 0.26 : 0.2, 0.03]} />
        <meshBasicMaterial color={color} transparent opacity={hot ? 0.95 : 0.85} />
      </mesh>
      <mesh>
        <boxGeometry args={[hot ? 0.46 : 0.38, hot ? 0.34 : 0.28, 0.012]} />
        <meshBasicMaterial color={color} transparent opacity={0.22} />
      </mesh>
      {sunHighlight && (
        <mesh position={[0.26, 0.22, 0.02]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color={sunHighlight} />
        </mesh>
      )}
    </group>
  );
}

/**
 * An abstract digital system: matte paper "interface cards" connected by
 * soft lines that flow through three zones — Code (terracotta),
 * Systems (raspberry), Intelligence (indigo) — with tiny sun highlights
 * on active nodes.
 */
export function AbstractSystem({ compact }: { compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pointer = usePointer();
  const reduced = useReducedMotion();

  const tokens = useMemo(() => readTokens(), []);
  const zones = useMemo<Zone[]>(() => (compact ? ZONES_B : ZONES_A), [compact]);
  const nodes = useMemo<Vec3[]>(() => (compact ? NODES_B : NODES_A), [compact]);
  const lines = useMemo<Array<[number, number]>>(
    () => (compact ? LINES_B : LINES_A),
    [compact]
  );

  useFrame(({ clock }) => {
    if (reduced || !group.current || !ring.current) return;

    const t = clock.getElapsedTime();

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.current.y * 0.12,
      0.04
    );
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.current.x * 0.22,
      0.04
    );

    ring.current.rotation.z = t * 0.1;
  });

  return (
    <group ref={group}>
      {nodes.map((point, i) => (
        <PaperNode
          key={i}
          point={point}
          phase={i * 0.9}
          color={tokens[zones[i] ?? "code"]}
          hot={i % 2 === 0}
          sunHighlight={i % 3 === 0 ? tokens.sun : undefined}
        />
      ))}

      {lines.map(([a, b], i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([...nodes[a], ...nodes[b]]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={tokens[zones[a] ?? "code"]}
            transparent
            opacity={0.45}
          />
        </line>
      ))}

      <mesh ref={ring} rotation={[-1.2, 0, 0]}>
        <torusGeometry args={[2.6, 0.008, 8, 72]} />
        <meshBasicMaterial color={tokens.intelligence} transparent opacity={0.3} />
      </mesh>

      {!compact && (
        <mesh rotation={[1.05, 0.4, 0]}>
          <boxGeometry args={[3.8, 0.008, 0.008]} />
          <meshBasicMaterial color={tokens.systems} transparent opacity={0.3} />
        </mesh>
      )}
    </group>
  );
}