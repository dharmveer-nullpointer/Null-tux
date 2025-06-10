"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#distros", label: "Distros" },
  { href: "#terminal", label: "Terminal" },
  { href: "#git", label: "Git" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-green font-bold text-lg tracking-wider glow-green">
              NULL
            </span>
            <span className="text-foreground font-light text-lg">—</span>
            <span className="text-cyan font-bold text-lg tracking-wider glow-cyan">
              tux
            </span>
            <span className="text-green text-xs opacity-50 group-hover:opacity-100 transition-opacity">
              _
              <span className="cursor-blink">▊</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-glow text-sm font-medium tracking-wide uppercase opacity-70 hover:opacity-100 transition-opacity"
              >
                {link.label}
              </a>
            ))}

            {/* Placeholder auth buttons */}
            <Link
              href="/login"
              className="text-sm text-text-muted hover:text-green transition-colors px-3 py-1.5 border border-border rounded hover:border-green/30"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="text-sm bg-green/10 text-green hover:bg-green/20 transition-colors px-4 py-1.5 rounded border border-green/20 hover:border-green/40"
            >
              Sign up
            </Link>
          </div>

          {/* Mobile hamburger */}
          
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? "max-h-80 border-b border-border" : "max-h-0"
        } bg-black/95 backdrop-blur-xl`}
      >
        <div className="px-4 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-green text-sm uppercase tracking-widest py-2 border-b border-border/30 hover:border-green/30 transition-colors"
            >
              <span className="text-text-muted mr-2">$</span>
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            
            
          </div>
        </div>
      </div>
    </nav>
  );
}
