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