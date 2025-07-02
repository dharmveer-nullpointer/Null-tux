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

/* ── Section visibility controllers ──────────────────── */
function SectionObjects({ scrollProgress, isMobile }: { scrollProgress: number; isMobile: boolean }) {
  const tuxRef = useRef<THREE.Group>(null!);
  const distrosRef = useRef<THREE.Group>(null!);
  const terminalRef = useRef<THREE.Group>(null!);
  const gitRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    const p = scrollProgress;

    // Tux: visible 0–0.3, fades out
    if (tuxRef.current) {
      const opacity = p < 0.15 ? 1 : p < 0.3 ? 1 - (p - 0.15) / 0.15 : 0;
      tuxRef.current.visible = opacity > 0.01;
      tuxRef.current.scale.setScalar(Math.max(0.01, opacity) * (isMobile ? 0.8 : 1.2));
    }

    // Distros: visible 0.15–0.45
    if (distrosRef.current) {
      const enter = p < 0.15 ? 0 : p < 0.25 ? (p - 0.15) / 0.1 : 1;
      const exit = p > 0.45 ? 0 : p > 0.35 ? 1 - (p - 0.35) / 0.1 : 1;
      const vis = Math.min(enter, exit);
      distrosRef.current.visible = vis > 0.01;
      distrosRef.current.scale.setScalar(Math.max(0.01, vis) * (isMobile ? 0.6 : 0.8));
    }

    // Terminal: visible 0.35–0.65
    if (terminalRef.current) {
      const enter = p < 0.35 ? 0 : p < 0.45 ? (p - 0.35) / 0.1 : 1;
      const exit = p > 0.65 ? 0 : p > 0.55 ? 1 - (p - 0.55) / 0.1 : 1;
      const vis = Math.min(enter, exit);
      terminalRef.current.visible = vis > 0.01;
      terminalRef.current.scale.setScalar(Math.max(0.01, vis) * (isMobile ? 0.7 : 1.0));
    }

    // Git: visible 0.55–0.85
    if (gitRef.current) {
      const enter = p < 0.55 ? 0 : p < 0.65 ? (p - 0.55) / 0.1 : 1;
      const exit = p > 0.85 ? 0 : p > 0.75 ? 1 - (p - 0.75) / 0.1 : 1;
      const vis = Math.min(enter, exit);
      gitRef.current.visible = vis > 0.01;
      gitRef.current.scale.setScalar(Math.max(0.01, vis) * (isMobile ? 0.6 : 0.8));
    }
  });

  const distroCount = isMobile ? 3 : DISTROS.length;

  return (
    <>
      {/* Tux penguin */}
      <group ref={tuxRef}>
        <TuxModel scale={1.2} />
      </group>

      {/* Distro cards */}
      <group ref={distrosRef} position={[0, 0, -2]}>
        {DISTROS.slice(0, distroCount).map((d, i) => {
          const angle = (i / distroCount) * Math.PI * 2;
          const radius = 3;
          return (
            <DistroCard3D
              key={d.label}
              label={d.label}
              color={d.color}
              index={i}
              position={[
                Math.sin(angle) * radius,
                0,
                Math.cos(angle) * radius - 2,
              ]}
            />
          );
        })}
      </group>

      {/* Terminal */}
      <group ref={terminalRef} position={[0, 0.5, -1]}>
        <TerminalModel scale={1.0} />
      </group>

      {/* Git graph */}
      <group ref={gitRef} position={[0, 0, -1]}>
        <GitGraph3D scale={0.8} />
      </group>
    </>
  );
}

/* ── Main Scene Component ────────────────────────────── */
export default function Scene3D() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);
  const [particleCount, setParticleCount] = useState(300);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    setScrollProgress(Math.min(1, Math.max(0, progress)));
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setDpr(mobile ? [1, 1.5] : [1, 2]);
      setParticleCount(mobile ? 100 : 300);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return (
    <div className="canvas-container" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.5, 8], fov: 50, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-3, 2, 4]} intensity={0.5} color="#00ff88" />
        <pointLight position={[3, -1, 3]} intensity={0.3} color="#00e5ff" />

        {/* Fog for depth */}
        <fog attach="fog" args={["#000000", 8, 30]} />

        {/* Camera controller */}
        <ScrollCamera scrollProgress={scrollProgress} />

        {/* Scene objects */}
        <SectionObjects scrollProgress={scrollProgress} isMobile={isMobile} />

        {/* Background particles */}
        <Particles count={particleCount} />
      </Canvas>
    </div>
  );
}
