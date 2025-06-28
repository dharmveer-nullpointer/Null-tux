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