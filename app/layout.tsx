import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NULL-tux — The Linux Hub",
  description:
    "Explore Linux distributions, master Git workflows, and level up your CLI skills. A 3D interactive experience for the open-source community.",
  keywords: ["Linux", "Tux", "Git", "CLI", "terminal", "open source", "distros"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
