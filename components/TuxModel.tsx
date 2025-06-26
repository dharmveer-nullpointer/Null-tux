"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Stylised Tux penguin built from primitives.
 * Body = black sphere, belly = white ellipsoid, beak = orange cone,
 * eyes = white spheres with black pupils, feet = orange boxes, flippers = black boxes.
 */
export default function TuxModel({ scale = 1 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Materials (reused)
  const mats = useMemo(
    () => ({
      black: new THREE.MeshStandardMaterial({ color: "#111111", roughness: 0.4, metalness: 0.1 }),
      white: new THREE.MeshStandardMaterial({ color: "#f0f0f0", roughness: 0.5 }),
      orange: new THREE.MeshStandardMaterial({ color: "#ff8800", roughness: 0.5 }),
      eye: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.3 }),
      pupil: new THREE.MeshStandardMaterial({ color: "#000000", roughness: 0.2 }),
      green: new THREE.MeshStandardMaterial({
        color: "#00ff88",
        emissive: "#00ff88",
        emissiveIntensity: 0.3,
        roughness: 0.3,
      }),
    }),
    []
  );

  useFrame((state) => {
    if (!groupRef.current || prefersReduced) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.4;
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.1;
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Body */}
      <mesh position={[0, 0, 0]} material={mats.black}>
        <sphereGeometry args={[1, 32, 32]} />
      </mesh>

      {/* Belly (white, slightly forward) */}
      <mesh position={[0, -0.1, 0.45]} scale={[0.65, 0.8, 0.4]} material={mats.white}>
        <sphereGeometry args={[1, 24, 24]} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.15, 0]} material={mats.black}>
        <sphereGeometry args={[0.6, 32, 32]} />
      </mesh>

      {/* White face patch */}
      <mesh position={[0, 1.1, 0.35]} scale={[0.45, 0.5, 0.3]} material={mats.white}>
        <sphereGeometry args={[1, 24, 24]} />
      </mesh>

      {/* Left eye */}
      <mesh position={[-0.2, 1.3, 0.45]} material={mats.eye}>
        <sphereGeometry args={[0.1, 16, 16]} />
      </mesh>
      <mesh position={[-0.2, 1.3, 0.54]} material={mats.pupil}>
        <sphereGeometry args={[0.055, 12, 12]} />
      </mesh>

      {/* Right eye */}
      <mesh position={[0.2, 1.3, 0.45]} material={mats.eye}>
        <sphereGeometry args={[0.1, 16, 16]} />
      </mesh>
      <mesh position={[0.2, 1.3, 0.54]} material={mats.pupil}>
        <sphereGeometry args={[0.055, 12, 12]} />
      </mesh>

      {/* Beak */}
      <mesh position={[0, 1.05, 0.65]} rotation={[Math.PI / 2, 0, 0]} material={mats.orange}>
        <coneGeometry args={[0.12, 0.25, 8]} />
      </mesh>

      {/* Left flipper */}
      <mesh
        position={[-1.05, 0.1, 0]}
        rotation={[0, 0, 0.3]}
        scale={[0.15, 0.55, 0.3]}
        material={mats.black}
      >
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* Right flipper */}
      <mesh
        position={[1.05, 0.1, 0]}
        rotation={[0, 0, -0.3]}
        scale={[0.15, 0.55, 0.3]}
        material={mats.black}
      >
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* Left foot */}
      <mesh position={[-0.35, -1.1, 0.2]} scale={[0.25, 0.08, 0.4]} material={mats.orange}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* Right foot */}
      <mesh position={[0.35, -1.1, 0.2]} scale={[0.25, 0.08, 0.4]} material={mats.orange}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* Glowing ring around Tux */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}
