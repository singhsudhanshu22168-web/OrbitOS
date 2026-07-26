import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Github,
  Linkedin,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Bot,
  Rocket,
  UsersRound,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/onboarding");
  };

  const features = [
    { icon: Bot, text: "10 AI agents working 24×7 for you" },
    { icon: Rocket, text: "Personalised roadmap in 60 seconds" },
    { icon: UsersRound, text: "Mentor-matched to 5000+ builders" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-orbit-bg">
      <div className="absolute inset-0 bg-mesh-1 opacity-70" />
      <div className="absolute inset-0 grid-bg opacity-25" />

      <div className="relative z-10 min-h-screen px-6 py-8 flex items-center justify-center">
        <div className="w-full max-w-5xl glass-strong ring-gradient overflow-hidden">
          <div className="grid md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative p-10 md:p-12 border-b md:border-b-0 md:border-r border-white/10 overflow-hidden"
            >
              <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-grad-primary opacity-20 blur-3xl" />
              <div className="absolute -right-10 -bottom-10 h-60 w-60 rounded-full bg-grad-cyan opacity-15 blur-3xl" />

              <div className="relative flex items-center gap-3 mb-10">
                <div className="relative h-11 w-11">
                  <div className="absolute inset-0 rounded-2xl bg-grad-primary shadow-glow" />
                  <div className="absolute inset-1 rounded-xl bg-orbit-panel/80 backdrop-blur flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-orbit-neon" />
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl text-white">OrbitOS</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-orbit-muted">Community OS</div>
                </div>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl text-white tracking-tight leading-[1.1]"
              >
                Welcome back to <span className="text-gradient">the orbit.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-4 text-orbit-muted leading-relaxed"
              >
                Sign in to unlock your personal AI fleet, skill radar, mentor
                matches, and hackathon teams.
              </motion.p>

              <div className="mt-10 space-y-3">
                {features.map((f, i) => (
                  <motion.div
                    key={f.text}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="h-9 w-9 shrink-0 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center">
                      <f.icon className="h-4 w-4 text-orbit-neon" />
                    </div>
                    <span className="text-sm text-white/85">{f.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-10 md:p-12"
            >
              <h3 className="font-display text-2xl text-white tracking-tight mb-6">
                Sign in
              </h3>

              <div className="space-y-2.5 mb-6">
                <button className="w-full btn-ghost !justify-start !py-3 group">
                  <div className="chip chip-accent !py-1 !px-2">
                    <Github className="h-3.5 w-3.5" />
                  </div>
                  <span className="flex-1 text-left">Continue with GitHub</span>
                  <ArrowRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition" />
                </button>
                <button className="w-full btn-ghost !justify-start !py-3 group">
                  <div className="chip chip-cyan !py-1 !px-2">
                    <Linkedin className="h-3.5 w-3.5" />
                  </div>
                  <span className="flex-1 text-left">Continue with LinkedIn</span>
                  <ArrowRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition" />
                </button>
              </div>

              <div className="relative my-6">
                <div className="divider" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-transparent px-3 text-xs uppercase tracking-[0.2em] text-orbit-muted bg-orbit-panel/0">
                  <span className="bg-[rgba(10,11,30,0.75)] px-2">or email</span>
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-orbit-muted mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-orbit-muted" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@orbit.dev"
                      className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-white placeholder:text-orbit-muted/60 transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-orbit-muted mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-orbit-muted" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-white placeholder:text-orbit-muted/60 transition"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="inline-flex items-center gap-2 text-orbit-muted cursor-pointer">
                    <input type="checkbox" className="rounded border-white/20 bg-white/5" />
                    Remember me
                  </label>
                  <a href="#" className="text-orbit-neon hover:text-white transition">
                    Forgot password?
                  </a>
                </div>
                <button type="submit" className="w-full btn-primary !py-3 !mt-2">
                  Sign in <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-white/10 text-center">
                <button
                  onClick={() => navigate("/dashboard/member")}
                  className="inline-flex items-center gap-2 text-sm text-orbit-muted hover:text-white transition group"
                >
                  <Sparkles className="h-4 w-4 text-orbit-neon" />
                  Use demo mode
                  <ArrowRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
