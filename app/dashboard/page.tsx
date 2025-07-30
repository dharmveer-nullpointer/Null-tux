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
      

      
    </div>
  );
}
