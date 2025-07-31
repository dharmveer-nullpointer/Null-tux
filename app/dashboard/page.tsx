import Link from "next/link";
import Penguin from "@/components/Penguin";

const STATS = [
  { label: "Distros Explored", value: "3 / 6", icon: "🐧" },
  { label: "Commands Learned", value: "42", icon: "⌨️" },
  { label: "Git Commits", value: "128", icon: "🔀" },
  { label: "Uptime", value: "99.7%", icon: "⏱️" },
];

const RECENT_ACTIVITY = [
  {
    cmd: "$ pacman -S neovim",
    time: "2 hours ago",
    desc: "Installed neovim on Arch",
  },
  {
    cmd: "$ git push origin feat/3d-scene",
    time: "5 hours ago",
    desc: "Pushed 3D scene feature branch",
  },
  {
    cmd: "$ systemctl enable --now docker",
    time: "1 day ago",
    desc: "Enabled Docker daemon",
  },
  {
    cmd: "$ chmod 700 ~/.ssh",
    time: "2 days ago",
    desc: "Secured SSH directory",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background grid-bg">
      {/* Top bar */}
      <header className="border-b border-border bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-green font-bold text-lg glow-green">NULL</span>
            <span className="text-foreground font-light text-lg">—</span>
            <span className="text-cyan font-bold text-lg glow-cyan">tux</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-text-muted text-xs font-mono hidden sm:block">
              tux@null-tux:~/dashboard
            </span>
            <div className="w-8 h-8 rounded-full bg-green/10 border border-green/30 flex items-center justify-center">
              <Penguin size={20} />
            </div>
          </div>
        </div>
      </header>

      
    </div>
  );
}
