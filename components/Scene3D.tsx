"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import TuxModel from "./TuxModel";
import DistroCard3D from "./DistroCard3D";
import TerminalModel from "./TerminalModel";
import GitGraph3D from "./GitGraph3D";
import Particles from "./Particles";

/* ── Distro data ─────────────────────────────────────── */
const DISTROS = [
  { label: "Ubuntu", color: "#E95420" },
  { label: "Fedora", color: "#51A2DA" },
  { label: "Arch", color: "#1793D1" },
  { label: "Debian", color: "#D70A53" },
  { label: "openSUSE", color: "#73BA25" },
];

/* ── Camera rig that moves with scroll progress ─────── */
function ScrollCamera({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 8));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    const p = scrollProgress;

    // Camera path: moves through different Z-depths and Y positions per section
    if (p < 0.2) {
      // Hero: front view of Tux
      const t = p / 0.2;
      targetPos.current.set(
        Math.sin(t * 0.5) * 0.5,
        0.5 - t * 0.3,
        8 - t * 1.5
      );
      targetLook.current.set(0, 0.2, 0);
    } else if (p < 0.4) {
      // Distros: pan right and up
      const t = (p - 0.2) / 0.2;
      targetPos.current.set(
        0.5 + t * 1.5,
        0.2 + t * 1.5,
        6.5 - t * 1
      );
      targetLook.current.set(t * 1.0, t * 0.5, 0);
    } else if (p < 0.6) {
      // Terminal: come closer, center
      const t = (p - 0.4) / 0.2;
      targetPos.current.set(
        2.0 - t * 2.0,
        1.7 - t * 0.7,
        5.5 - t * 0.5
      );
      targetLook.current.set(0, 0.5, 0);
    } else if (p < 0.8) {
      // Git: orbit around
      const t = (p - 0.6) / 0.2;
      targetPos.current.set(
        Math.sin(t * Math.PI) * 3,
        1.0 + t * 1.5,
        5 + Math.cos(t * Math.PI) * 1
      );
      targetLook.current.set(0, 2.0, 0);
    } else {
      // Footer: pull back
      const t = (p - 0.8) / 0.2;
      targetPos.current.set(
        Math.sin(t * 0.5) * 0.3,
        2.5 + t * 0.5,
        6 + t * 3
      );
      targetLook.current.set(0, 1.0, 0);
    }

    camera.position.lerp(targetPos.current, 0.03);
    const lookTarget = new THREE.Vector3().copy(targetLook.current);
    camera.lookAt(lookTarget);
  });

  return null;
}