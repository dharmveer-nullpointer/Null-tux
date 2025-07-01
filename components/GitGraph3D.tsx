"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GitNode {
  pos: [number, number, number];
  color: string;
}

interface GitEdge {
  from: number;
  to: number;
}

const NODES: GitNode[] = [
  { pos: [0, 0, 0], color: "#00ff88" },       // initial commit
  { pos: [0, 1.2, 0], color: "#00ff88" },      // commit 2
  { pos: [0, 2.4, 0], color: "#00ff88" },      // commit 3 (main)
  { pos: [-1.5, 2.0, 0.5], color: "#00e5ff" }, // feature branch
  { pos: [-1.5, 3.2, 0.5], color: "#00e5ff" }, // feature commit
  { pos: [0, 3.6, 0], color: "#ffab00" },      // merge commit
  { pos: [1.5, 2.8, -0.5], color: "#ff00ff" }, // hotfix branch
  { pos: [0, 4.8, 0], color: "#00ff88" },      // HEAD
];

const EDGES: GitEdge[] = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 4, to: 5 },
  { from: 2, to: 5 },
  { from: 2, to: 6 },
  { from: 6, to: 5 },
  { from: 5, to: 7 },
];

/**
 * A single edge rendered as a thin cylinder between two points.
 */
function Edge({ from, to, color }: { from: [number, number, number]; to: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);

  const { position, quaternion, length } = useMemo(() => {
    const vFrom = new THREE.Vector3(...from);
    const vTo = new THREE.Vector3(...to);
    const dir = new THREE.Vector3().subVectors(vTo, vFrom);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(vFrom, vTo).multiplyScalar(0.5);
    const quat = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    quat.setFromUnitVectors(up, dir.clone().normalize());
    return { position: mid, quaternion: quat, length: len };
  }, [from, to]);

  return (
    <mesh ref={ref} position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.02, 0.02, length, 6]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

/**
 * 3D Git branch graph: nodes as glowing spheres, edges as thin cylinders.
 */
export default function GitGraph3D({ scale = 1 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useFrame((state) => {
    if (!groupRef.current || prefersReduced) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.3;
  });

  return (
    <group ref={groupRef} scale={scale} position={[0, -2.4, 0]}>
      {/* Edges as thin cylinders */}
      {EDGES.map((edge, i) => (
        <Edge
          key={`edge-${i}`}
          from={NODES[edge.from].pos}
          to={NODES[edge.to].pos}
          color={NODES[edge.to].color}
        />
      ))}

      {/* Nodes */}
      {NODES.map((node, i) => (
        <group key={`node-${i}`} position={node.pos}>
          {/* Core sphere */}
          <mesh>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.8}
              roughness={0.2}
            />
          </mesh>
          {/* Outer glow */}
          <mesh>
            <sphereGeometry args={[0.25, 12, 12]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.3}
              transparent
              opacity={0.15}
            />
          </mesh>
        </group>
      ))}

      {/* HEAD label marker */}
      <mesh position={[0.4, 4.8, 0]}>
        <boxGeometry args={[0.6, 0.2, 0.05]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}
