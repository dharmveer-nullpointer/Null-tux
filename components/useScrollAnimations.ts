"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Custom hook for GSAP ScrollTrigger animations on a section element.
 * Animates children in from bottom with stagger.
 */
export function useScrollReveal(triggerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!triggerRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const children = triggerRef.current!.querySelectorAll(".scroll-reveal");

      gsap.fromTo(
        children,
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: triggerRef.current!,
            start: "top 80%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, triggerRef);

    return () => ctx.revert();
  }, [triggerRef]);
}

/**
 * Hook for animating terminal text typing on scroll.
 */
export function useTerminalType(
  containerRef: React.RefObject<HTMLElement | null>,
  commands: string[]
) {
  const indexRef = useRef(0);
  const charRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      // Show all text immediately
      const el = containerRef.current.querySelector(".terminal-output");
      if (el) {
        el.innerHTML = commands
          .map(
            (cmd) =>
              `<div class="mb-2"><span class="text-green">$</span> <span class="text-foreground">${cmd}</span></div>`
          )
          .join("");
      }
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current!,
        start: "top 70%",
        end: "bottom 30%",
        onUpdate: (self) => {
          const progress = self.progress;
          const totalChars = commands.reduce((sum, c) => sum + c.length, 0);
          const targetChar = Math.floor(progress * totalChars);

          let accumulated = 0;
          let html = "";

          for (let i = 0; i < commands.length; i++) {
            const cmd = commands[i];
            const charsInCmd = Math.max(
              0,
              Math.min(cmd.length, targetChar - accumulated)
            );
            accumulated += cmd.length;

            if (charsInCmd > 0) {
              const typed = cmd.substring(0, charsInCmd);
              const isComplete = charsInCmd >= cmd.length;
              html += `<div class="mb-2"><span class="text-green">$</span> <span class="text-foreground">${typed}</span>${
                !isComplete ? '<span class="cursor-blink text-green">▊</span>' : ""
              }</div>`;
            }
          }

          const el = containerRef.current?.querySelector(".terminal-output");
          if (el) el.innerHTML = html;
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef, commands]);
}
