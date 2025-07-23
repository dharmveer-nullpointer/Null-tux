"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import {
  HeroSection,
  DistrosSection,
  TerminalSection,
  GitSection,
  FooterCTA,
} from "@/components/ScrollSections";

// Lazy-load the 3D canvas (no SSR — three.js needs the DOM)
const Scene3D = dynamic(() => import("@/components/Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-black z-0 flex items-center justify-center">
      <div className="text-green text-xs font-mono animate-pulse">
        Initialising 3D environment...
      </div>
    </div>
  ),
});

export default function HomePage() {
  return (
    <SmoothScroll>
      {/* Fixed 3D canvas behind everything */}
      <Scene3D />

      {/* Scrollable content on top */}
      <div className="scroll-content grid-bg">
        <Navbar />

        <main>
          <HeroSection />
          <DistrosSection />
          <TerminalSection />
          <GitSection />
          <FooterCTA />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
