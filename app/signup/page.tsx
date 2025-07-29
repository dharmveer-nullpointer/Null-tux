import Link from "next/link";
import Penguin from "@/components/Penguin";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background grid-bg flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-green font-bold text-2xl glow-green">NULL</span>
            <span className="text-foreground font-light text-2xl">—</span>
            <span className="text-cyan font-bold text-2xl glow-cyan">tux</span>
          </Link>
          <div className="flex justify-center mb-4">
            <Penguin size={80} />
          </div>
          <h1 className="text-foreground text-2xl font-bold tracking-tight">
            Join the colony
          </h1>
          <p className="text-text-muted text-sm mt-2">
            Create your NULL-tux account
          </p>
        </div>

        {/* Form */}
        <div className="terminal-card glow-box-green p-8">
          <div className="space-y-5">
            <div>
              <label
                htmlFor="signup-username"
                className="block text-xs text-text-muted uppercase tracking-wider mb-2 font-semibold"
              >
                Username
              </label>
              <input
                id="signup-username"
                type="text"
                placeholder="penguin_hacker"
                className="w-full bg-black/60 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-text-muted/50 focus:border-green/50 focus:outline-none focus:ring-1 focus:ring-green/20 transition-colors font-mono"
              />
            </div>
            <div>
              <label
                htmlFor="signup-email"
                className="block text-xs text-text-muted uppercase tracking-wider mb-2 font-semibold"
              >
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                placeholder="tux@linux.org"
                className="w-full bg-black/60 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-text-muted/50 focus:border-green/50 focus:outline-none focus:ring-1 focus:ring-green/20 transition-colors font-mono"
              />
            </div>
            <div>
              <label
                htmlFor="signup-password"
                className="block text-xs text-text-muted uppercase tracking-wider mb-2 font-semibold"
              >
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                placeholder="••••••••"
                className="w-full bg-black/60 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-text-muted/50 focus:border-green/50 focus:outline-none focus:ring-1 focus:ring-green/20 transition-colors font-mono"
              />
            </div>

            {/* Placeholder button — no auth logic */}
            <button
              type="button"
              className="w-full bg-green text-black font-semibold py-3 rounded-lg hover:bg-green-dim transition-colors duration-300 text-sm tracking-wide cursor-default"
            >
              $ useradd --create
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-text-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-green hover:underline">
              Log in
            </Link>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-8 text-center">
          <Link href="/" className="text-text-muted text-xs hover:text-green transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
