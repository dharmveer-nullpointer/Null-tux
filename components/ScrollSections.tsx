"use client";

import { useRef } from "react";
import { useScrollReveal, useTerminalType } from "./useScrollAnimations";

/* ═══════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════ */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center"
    >
      <div className="max-w-4xl mx-auto">
        <p className="scroll-reveal text-green text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 font-semibold">
          Welcome to the Linux universe
        </p>

        <h1 className="scroll-reveal text-4xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-none mb-6">
          <span className="text-foreground">NULL</span>
          <span className="text-green glow-green">—</span>
          <span className="text-cyan glow-cyan">tux</span>
        </h1>

        <p className="scroll-reveal text-text-muted text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Explore Linux distros, master the terminal, learn Git workflows—all
          wrapped in one immersive, open-source experience. Scroll to begin
          your journey.
        </p>

        <div className="scroll-reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#distros"
            className="px-6 py-3 bg-green/10 text-green border border-green/30 rounded-lg hover:bg-green/20 hover:border-green/50 transition-all duration-300 text-sm tracking-wide"
          >
            <span className="mr-2">$</span> explore --distros
          </a>
          <a
            href="#terminal"
            className="px-6 py-3 text-text-muted border border-border rounded-lg hover:border-cyan/30 hover:text-cyan transition-all duration-300 text-sm tracking-wide"
          >
            <span className="mr-2">$</span> open --terminal
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-reveal mt-20 flex flex-col items-center gap-2 text-text-muted">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-green/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   DISTROS SECTION
   ═══════════════════════════════════════════════════════ */
const DISTROS_DATA = [
  {
    name: "Ubuntu",
    color: "#E95420",
    desc: "The most popular desktop distro. Beginner-friendly with a massive community.",
    tag: "beginner",
  },
  {
    name: "Fedora",
    color: "#51A2DA",
    desc: "Bleeding-edge tech with a focus on open-source purity. Red Hat backed.",
    tag: "intermediate",
  },
  {
    name: "Arch Linux",
    color: "#1793D1",
    desc: "Rolling release, minimalist. You build it from scratch—the Arch way.",
    tag: "advanced",
  },
  {
    name: "Debian",
    color: "#D70A53",
    desc: "The universal OS. Rock-solid stability, the foundation of Ubuntu.",
    tag: "stable",
  },
  {
    name: "openSUSE",
    color: "#73BA25",
    desc: "Enterprise-grade with YaST. Choose Tumbleweed (rolling) or Leap (stable).",
    tag: "enterprise",
  },
  {
    name: "NixOS",
    color: "#7EBAE4",
    desc: "Declarative system config with reproducible builds. The future of Linux.",
    tag: "nix",
  },
];

export function DistrosSection() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section
      ref={ref}
      id="distros"
      className="relative min-h-screen flex items-center py-32 px-4"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <p className="scroll-reveal text-green text-xs uppercase tracking-[0.3em] mb-3 font-semibold">
            {`// 01. Choose Your Distro`}
          </p>
          <h2 className="scroll-reveal text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Linux
            <span className="text-green glow-green"> Distributions</span>
          </h2>
          <p className="scroll-reveal text-text-muted text-sm sm:text-base mt-4 max-w-xl">
            Each distribution is a different philosophy. Find the one that matches
            your workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DISTROS_DATA.map((distro) => (
            <div
              key={distro.name}
              className="scroll-reveal distro-card terminal-card p-6 group cursor-default"
              style={
                {
                  "--accent": distro.color,
                } as React.CSSProperties
              }
            >
              {/* Top accent line */}
              <div
                className="h-0.5 w-12 rounded-full mb-4 transition-all duration-500 group-hover:w-full"
                style={{ background: distro.color }}
              />

              {/* Distro icon placeholder */}
              <div
                className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center text-lg font-bold border transition-colors duration-300"
                style={{
                  borderColor: distro.color + "40",
                  color: distro.color,
                  background: distro.color + "10",
                }}
              >
                {distro.name[0]}
              </div>

              <h3 className="text-foreground font-semibold text-lg mb-2">
                {distro.name}
              </h3>
              <p className="text-text-muted text-xs leading-relaxed mb-3">
                {distro.desc}
              </p>
              <span
                className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded font-semibold"
                style={{
                  color: distro.color,
                  background: distro.color + "15",
                }}
              >
                {distro.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   TERMINAL / CLI SECTION
   ═══════════════════════════════════════════════════════ */
const TERMINAL_COMMANDS = [
  "sudo apt update && sudo apt upgrade -y",
  "neofetch",
  "ls -la /etc/systemd/system/",
  "systemctl status nginx",
  "cat /proc/cpuinfo | head -20",
  "find / -name '*.conf' -type f 2>/dev/null | head",
  "chmod +x deploy.sh && ./deploy.sh",
  "htop --tree",
];

export function TerminalSection() {
  const ref = useRef<HTMLElement>(null);
  const termRef = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);
  useTerminalType(termRef, TERMINAL_COMMANDS);

  return (
    <section
      ref={ref}
      id="terminal"
      className="relative min-h-screen flex items-center py-32 px-4"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="mb-16">
          <p className="scroll-reveal text-cyan text-xs uppercase tracking-[0.3em] mb-3 font-semibold">
            {`// 02. Command Line Interface`}
          </p>
          <h2 className="scroll-reveal text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Master the
            <span className="text-cyan glow-cyan"> Terminal</span>
          </h2>
          <p className="scroll-reveal text-text-muted text-sm sm:text-base mt-4 max-w-xl">
            The command line is where power users live. Watch commands execute as
            you scroll.
          </p>
        </div>

        {/* Terminal window */}
        <div ref={termRef} className="scroll-reveal">
          <div className="terminal-card glow-box-cyan overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-surface-2/80 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green/70" />
              </div>
              <span className="text-text-muted text-xs ml-2 font-mono">
                null-tux@linux:~
              </span>
            </div>

            {/* Terminal body */}
            <div className="p-6 min-h-[300px] sm:min-h-[400px] font-mono text-sm leading-7 scanlines relative">
              <div className="terminal-output" />
            </div>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {[
              {
                label: "Package Managers",
                value: "apt · dnf · pacman",
                icon: "📦",
              },
              {
                label: "Shell",
                value: "bash · zsh · fish",
                icon: "🐚",
              },
              {
                label: "System Monitoring",
                value: "htop · btop · glances",
                icon: "📊",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="scroll-reveal terminal-card p-4 text-center"
              >
                <span className="text-2xl mb-2 block">{card.icon}</span>
                <p className="text-xs text-text-muted uppercase tracking-wider mb-1">
                  {card.label}
                </p>
                <p className="text-green text-sm font-medium">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   GIT SECTION
   ═══════════════════════════════════════════════════════ */
const GIT_CONCEPTS = [
  {
    cmd: "git init",
    title: "Initialize",
    desc: "Create a new repository or reinitialize an existing one.",
    color: "#00ff88",
  },
  {
    cmd: "git branch feature/ui",
    title: "Branch",
    desc: "Create isolated workstreams. Branch early, branch often.",
    color: "#00e5ff",
  },
  {
    cmd: "git commit -m 'feat: add 3D scene'",
    title: "Commit",
    desc: "Snapshot your changes. Each commit is a node in the graph.",
    color: "#ffab00",
  },
  {
    cmd: "git merge feature/ui",
    title: "Merge",
    desc: "Combine branches. Resolve conflicts and unify history.",
    color: "#ff00ff",
  },
  {
    cmd: "git rebase main",
    title: "Rebase",
    desc: "Replay commits on top of another base. Clean, linear history.",
    color: "#ff6b6b",
  },
  {
    cmd: "git push origin main",
    title: "Push",
    desc: "Share your work with the world. Upstream your local commits.",
    color: "#00ff88",
  },
];

export function GitSection() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section
      ref={ref}
      id="git"
      className="relative min-h-screen flex items-center py-32 px-4"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <p className="scroll-reveal text-amber text-xs uppercase tracking-[0.3em] mb-3 font-semibold">
            {`// 03. Version Control`}
          </p>
          <h2 className="scroll-reveal text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Git
            <span className="text-amber" style={{ textShadow: "0 0 10px rgba(255,171,0,0.5)" }}>
              {" "}Workflows
            </span>
          </h2>
          <p className="scroll-reveal text-text-muted text-sm sm:text-base mt-4 max-w-xl">
            Visualise branches, commits, and merges. The 3D graph behind you
            grows as you scroll.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GIT_CONCEPTS.map((item) => (
            <div
              key={item.cmd}
              className="scroll-reveal terminal-card p-5 group hover:border-border-glow transition-all duration-300"
            >
              {/* Command */}
              <div className="mb-3 px-3 py-1.5 rounded bg-black/60 border border-border/50 inline-block">
                <code
                  className="text-xs font-mono"
                  style={{ color: item.color }}
                >
                  {item.cmd}
                </code>
              </div>

              <h3 className="text-foreground font-semibold text-base mb-1.5">
                {item.title}
              </h3>
              <p className="text-text-muted text-xs leading-relaxed">
                {item.desc}
              </p>

              {/* Bottom accent */}
              <div
                className="mt-4 h-px w-0 group-hover:w-full transition-all duration-700 rounded-full"
                style={{ background: item.color }}
              />
            </div>
          ))}
        </div>

        {/* Quick ref */}
        <div className="scroll-reveal mt-12 terminal-card p-6 glow-box-green">
          <h3 className="text-green text-sm font-semibold mb-4 uppercase tracking-wider">
            Quick Reference
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            {[
              ["git log --oneline --graph", "Visual commit history"],
              ["git stash pop", "Re-apply stashed changes"],
              ["git cherry-pick <hash>", "Apply a specific commit"],
              ["git bisect start", "Binary search for bugs"],
            ].map(([cmd, desc]) => (
              <div key={cmd} className="flex items-start gap-3">
                <span className="text-green shrink-0">$</span>
                <div>
                  <span className="text-cyan">{cmd}</span>
                  <span className="text-text-muted ml-2">— {desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FOOTER CTA SECTION (above the actual footer)
   ═══════════════════════════════════════════════════════ */
export function FooterCTA() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section
      ref={ref}
      className="relative min-h-[60vh] flex items-center justify-center py-32 px-4 text-center"
    >
      <div className="max-w-3xl mx-auto">
        <p className="scroll-reveal text-green text-xs uppercase tracking-[0.3em] mb-4">
          {`// Ready to dive in?`}
        </p>
        <h2 className="scroll-reveal text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
          Start your
          <span className="text-green glow-green"> Linux </span>
          journey
        </h2>
        <p className="scroll-reveal text-text-muted text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
          Join the open-source community. Create an account to save your
          progress, bookmark distros, and track your CLI mastery.
        </p>
        <div className="scroll-reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/signup"
            className="px-8 py-3 bg-green text-black font-semibold rounded-lg hover:bg-green-dim transition-colors duration-300 text-sm tracking-wide"
          >
            Create Account
          </a>
          <a
            href="/login"
            className="px-8 py-3 text-text-muted border border-border rounded-lg hover:border-green/30 hover:text-foreground transition-all duration-300 text-sm tracking-wide"
          >
            Log In
          </a>
        </div>
      </div>
    </section>
  );
}
