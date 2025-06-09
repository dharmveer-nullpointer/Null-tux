"use client";

import Link from "next/link";

const FOOTER_LINKS = [
  {
    title: "Explore",
    links: [
      { label: "Distros", href: "#distros" },
      { label: "Terminal", href: "#terminal" },
      { label: "Git Guide", href: "#git" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "Discord", href: "#" },
      { label: "Forum", href: "#" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Sign up", href: "/signup" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-black/60 backdrop-blur-sm">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-green font-bold text-xl glow-green">NULL</span>
              <span className="text-foreground font-light text-xl">—</span>
              <span className="text-cyan font-bold text-xl glow-cyan">tux</span>
            </Link>
            <p className="text-text-muted text-xs leading-relaxed max-w-xs">
              Your gateway to the Linux ecosystem. Explore distros, master the
              terminal, and learn Git—all in one place.
            </p>
            <div className="mt-4 text-xs font-mono text-text-muted">
              <span className="text-green">$</span> echo &quot;Made with 🐧&quot;
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-green/70 mb-4 font-semibold">
                {`// ${group.title}`}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-text-muted text-sm hover:text-green transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="text-border group-hover:text-green/50 transition-colors">
                        →
                      </span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            © 2026 NULL-tux. Open source & free as in freedom.
          </p>
          <div className="flex items-center gap-1 text-xs font-mono text-text-muted">
            <span className="text-green">▊</span>
            <span className="opacity-50">
              kernel {">"}= 6.x • systemd • GPL-3.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
