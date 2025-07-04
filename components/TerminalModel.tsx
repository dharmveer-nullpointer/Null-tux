"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A 3D terminal monitor built from primitives:
 * - Monitor body (dark box with green-bordered screen)
 * - Stand
 * - Animated scan line
 */
export default function TerminalModel({ scale = 1 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const scanRef = useRef<THREE.Mesh>(null!);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const mats = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ color: "#111111", roughness: 0.6, metalness: 0.3 }),
      screen: new THREE.MeshStandardMaterial({
        color: "#001a00",
        emissive: "#003300",
        emissiveIntensity: 0.3,
        roughness: 0.2,
      }),
      bezel: new THREE.MeshStandardMaterial({
        color: "#00ff88",
        emissive: "#00ff88",
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.3,
      }),
      stand: new THREE.MeshStandardMaterial({ color: "#1a1a1a", roughness: 0.7 }),
      scanline: new THREE.MeshStandardMaterial({
        color: "#00ff88",
        emissive: "#00ff88",
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.4,
      }),
    }),
    []
  );

  useFrame((state) => {
    if (prefersReduced) return;
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;
    }

    // Animate scanline up and down
    if (scanRef.current) {
      scanRef.current.position.y = Math.sin(t * 1.5) * 0.9;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Monitor body */}
      <mesh material={mats.body}>
        <boxGeometry args={[3.2, 2.2, 0.2]} />
      </mesh>

      {/* Screen */}
      <mesh position={[0, 0, 0.11]} material={mats.screen}>
        <boxGeometry args={[2.8, 1.8, 0.01]} />
      </mesh>

      {/* Screen border glow */}
      <mesh position={[0, 0, 0.12]} material={mats.bezel}>
        <boxGeometry args={[2.85, 1.85, 0.005]} />
      </mesh>

      {/* Scanline */}
      <mesh ref={scanRef} position={[0, 0, 0.13]} material={mats.scanline}>
        <boxGeometry args={[2.75, 0.02, 0.001]} />
      </mesh>

      {/* Stand neck */}
      <mesh position={[0, -1.4, 0]} material={mats.stand}>
        <boxGeometry args={[0.2, 0.6, 0.15]} />
      </mesh>

      {/* Stand base */}
      <mesh position={[0, -1.75, 0]} material={mats.stand}>
        <boxGeometry args={[1.2, 0.08, 0.6]} />
      </mesh>

      {/* Power LED */}
      <mesh position={[0, -1.0, 0.11]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}
