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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Dashboard
          </h1>
          <p className="text-text-muted text-sm mt-2 font-mono">
            <span className="text-green">$</span> neofetch --user-stats
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="terminal-card p-5 text-center hover:border-green/20 transition-colors"
            >
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <p className="text-green text-xl sm:text-2xl font-bold">{stat.value}</p>
              <p className="text-text-muted text-xs mt-1 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div className="terminal-card glow-box-green">
          <div className="px-6 py-4 border-b border-border flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green/70" />
            </div>
            <span className="text-text-muted text-xs ml-2 font-mono">
              activity.log
            </span>
          </div>

          <div className="p-6 space-y-4 font-mono text-sm">
            {RECENT_ACTIVITY.map((item) => (
              <div
                key={item.cmd}
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-border/30 last:border-0"
              >
                <code className="text-cyan shrink-0">{item.cmd}</code>
                <span className="text-text-muted text-xs flex-1">{item.desc}</span>
                <span className="text-text-muted/50 text-xs shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            { label: "Explore Distros", href: "/#distros", icon: "🐧" },
            { label: "Terminal Guide", href: "/#terminal", icon: "⌨️" },
            { label: "Git Reference", href: "/#git", icon: "🔀" },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="terminal-card p-5 flex items-center gap-4 group hover:border-green/20 transition-all duration-300"
            >
              <span className="text-2xl">{action.icon}</span>
              <div>
                <p className="text-foreground text-sm font-medium group-hover:text-green transition-colors">
                  {action.label}
                </p>
                <p className="text-text-muted text-xs">Jump to section →</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
