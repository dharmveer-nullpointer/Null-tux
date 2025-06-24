"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DistroCardProps {
  position: [number, number, number];
  color: string;
  label: string;
  index: number;
}

/**
 * A 3D floating card representing a Linux distro.
 * Includes a coloured accent bar and gently hovers.
 */
export default function DistroCard3D({ position, color, label, index }: DistroCardProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.4,
        roughness: 0.3,
      }),
    [color]
  );

  const cardMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0a0f0a",
        roughness: 0.6,
        metalness: 0.2,
        transparent: true,
        opacity: 0.9,
      }),
    []
  );

  const edgeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.5,
      }),
    [color]
  );

  useFrame((state) => {
    if (!meshRef.current || prefersReduced) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y =
      position[1] + Math.sin(t * 0.8 + index * 1.2) * 0.15;
    meshRef.current.rotation.y = Math.sin(t * 0.3 + index) * 0.1;
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Card body */}
      <mesh material={cardMat}>
        <boxGeometry args={[1.6, 2.2, 0.08]} />
      </mesh>

      {/* Top accent bar */}
      <mesh position={[0, 0.95, 0.045]} material={accentMat}>
        <boxGeometry args={[1.6, 0.12, 0.02]} />
      </mesh>

      {/* Distro icon circle */}
      <mesh position={[0, 0.3, 0.05]} material={accentMat}>
        <cylinderGeometry args={[0.3, 0.3, 0.02, 24]} />
      </mesh>

      {/* Glow edge */}
      <mesh material={edgeMat}>
        <boxGeometry args={[1.64, 2.24, 0.02]} />
      </mesh>
    </group>
  );
}
