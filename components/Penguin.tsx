"use client";

/**
 * A simple CSS/SVG Tux penguin for use in non-3D contexts
 * (login/signup/dashboard pages). Lightweight, no Three.js needed.
 */
export default function Penguin({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Tux the penguin"
      className="drop-shadow-[0_0_20px_rgba(0,255,136,0.3)]"
    >
      {/* Body */}
      <ellipse cx="60" cy="72" rx="32" ry="38" fill="#111" />
      {/* Belly */}
      <ellipse cx="60" cy="78" rx="20" ry="26" fill="#e8e8e8" />
      {/* Head */}
      <circle cx="60" cy="34" r="22" fill="#111" />
      {/* Face patch */}
      <ellipse cx="60" cy="38" rx="14" ry="16" fill="#e8e8e8" />
      {/* Left eye */}
      <circle cx="52" cy="32" r="5" fill="white" />
      <circle cx="53" cy="31" r="2.5" fill="#111" />
      {/* Right eye */}
      <circle cx="68" cy="32" r="5" fill="white" />
      <circle cx="69" cy="31" r="2.5" fill="#111" />
      {/* Beak */}
      <polygon points="56,40 64,40 60,47" fill="#ff8800" />
      {/* Left flipper */}
      <ellipse
        cx="30"
        cy="68"
        rx="8"
        ry="22"
        fill="#111"
        transform="rotate(-10 30 68)"
      />
      {/* Right flipper */}
      <ellipse
        cx="90"
        cy="68"
        rx="8"
        ry="22"
        fill="#111"
        transform="rotate(10 90 68)"
      />
      {/* Left foot */}
      <ellipse cx="48" cy="108" rx="12" ry="5" fill="#ff8800" />
      {/* Right foot */}
      <ellipse cx="72" cy="108" rx="12" ry="5" fill="#ff8800" />
      {/* Green glow ring */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="#00ff88"
        strokeWidth="0.5"
        opacity="0.4"
      />
    </svg>
  );
}
