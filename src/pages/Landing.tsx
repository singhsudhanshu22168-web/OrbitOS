import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Play,
  Github,
  Linkedin,
  Zap,
  Bot,
  CalendarRange,
  UsersRound,
  Handshake,
  BookOpen,
  Compass,
  BarChart3,
  Briefcase,
  Activity,
} from "lucide-react";
import { agents } from "@/data/seed";

const agentIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  pulse: Activity,
  "users-round": UsersRound,
  handshake: Handshake,
  bot: Bot,
  "calendar-range": CalendarRange,
  "book-open": BookOpen,
  compass: Compass,
  "bar-chart": BarChart3,
  briefcase: Briefcase,
};

export default function Landing() {
  const navigate = useNavigate();
  const logos = ["Vercel", "GitHub", "Stripe", "Notion", "Linear", "Supabase"];

  return (
    <div className="relative min-h-screen overflow-hidden bg-orbit-bg">
      <div className="absolute inset-0 bg-mesh-1 opacity-80" />
      <div className="absolute inset-0 grid-bg opacity-30 animate-grid-move" />

      <header className="relative z-20 px-6 lg:px-12 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 rounded-2xl bg-grad-primary shadow-glow" />
              <div className="absolute inset-1 rounded-xl bg-orbit-panel/80 backdrop-blur flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-orbit-neon" />
              </div>
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl tracking-wide text-white">OrbitOS</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-orbit-muted">Community OS</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-orbit-muted">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#agents" className="hover:text-white transition">AI Agents</a>
            <a href="#" className="hover:text-white transition">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate("/login")} className="btn-ghost !px-4 !py-2 !text-sm">Sign in</button>
            <button onClick={() => navigate("/dashboard/member")} className="btn-primary !px-4 !py-2 !text-sm">Enter OS</button>
          </div>
        </div>
      </header>

      <section className="relative z-10 px-6 lg:px-12 pt-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="relative flex flex-col items-center text-center pt-8 pb-16">
            <div className="relative w-[480px] h-[480px] md:w-[560px] md:h-[560px] mb-8">
              <div className="absolute inset-0 orbit-ring animate-spin-slow" />
              <div className="absolute inset-16 orbit-ring-2 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "40s" }} />
              <div className="absolute inset-32 orbit-ring animate-spin-slow" style={{ animationDuration: "18s" }} />
              <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-orbit-neon shadow-[0_0_40px_10px_rgba(0,245,255,0.5)] animate-pulse-dot" />
              <div className="absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-orbit-indigo shadow-[0_0_20px_5px_rgba(91,92,255,0.5)] animate-float-slow" />
              <div className="absolute bottom-24 left-0 w-3 h-3 rounded-full bg-orbit-violet shadow-[0_0_16px_4px_rgba(139,92,246,0.5)] animate-float-slow" style={{ animationDelay: "1s" }} />
              <div className="absolute top-20 left-12 w-2.5 h-2.5 rounded-full bg-orbit-cyan shadow-[0_0_14px_3px_rgba(34,211,238,0.5)] animate-float-slow" style={{ animationDelay: "2s" }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative w-32 h-32 animate-float-slow">
                  <div className="absolute inset-0 rounded-full bg-grad-primary opacity-60 blur-2xl" />
                  <div className="absolute inset-4 rounded-full bg-grad-primary shadow-glow-cyan" />
                  <div className="absolute inset-6 rounded-full bg-orbit-panel2/80 backdrop-blur-xl flex items-center justify-center">
                    <Zap className="h-10 w-10 text-orbit-neon" />
                  </div>
                </div>
              </div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-5xl md:text-7xl leading-[1.05] tracking-tight text-white max-w-4xl"
            >
              The AI-powered
              <br />
              community OS called
              <br />
              <span className="text-gradient">OrbitOS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 text-lg md:text-xl text-orbit-muted max-w-2xl font-medium"
            >
              10 AI agents. One unified platform. Onboard, engage, mentor, and uplevel
              every member of your developer community — at planetary scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-3"
            >
              <button onClick={() => navigate("/dashboard/member")} className="btn-primary !text-base !px-6 !py-3">
                Enter OS <span className="opacity-80">→</span>
              </button>
              <button className="btn-ghost !text-base !px-6 !py-3">
                <Play className="h-4 w-4 fill-current" /> Watch demo
              </button>
            </motion.div>
          </div>

          <div id="features" className="pt-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-orbit-neon/80 mb-3">
                <Sparkles className="h-3 w-3" /> Powered by 10 AI Agents
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-white tracking-tight">
                A fleet of specialists, working 24&times;7
              </h2>
            </div>

            <div id="agents" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {agents.map((a, i) => {
                const Icon = agentIcons[a.icon] ?? Sparkles;
                return (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.05 * i }}
                    className="glass glass-hover p-5 relative overflow-hidden group"
                  >
                    <div className={`absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${a.color} opacity-20 blur-2xl group-hover:opacity-35 transition`} />
                    <div className="relative">
                      <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center mb-4 shadow-glow`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="font-display text-lg text-white mb-1.5">{a.name}</h3>
                      <p className="text-sm text-orbit-muted leading-relaxed">{a.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-20">
            <p className="text-center text-xs uppercase tracking-[0.25em] text-orbit-muted mb-6">
              Trusted by teams shipping at these companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {logos.map((l) => (
                <span key={l} className="chip !px-5 !py-2 !text-sm font-semibold text-orbit-muted/80 hover:text-white hover:border-white/25 transition !rounded-xl">
                  <Github className="h-4 w-4 opacity-50" /> {l}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-20 relative">
            <div className="glass-strong ring-gradient relative overflow-hidden p-10 md:p-14 text-center">
              <div className="absolute inset-0 bg-mesh-2 opacity-60 pointer-events-none" />
              <div className="relative">
                <h2 className="font-display text-3xl md:text-5xl text-white tracking-tight max-w-3xl mx-auto leading-tight">
                  Ready to put your community <span className="text-gradient">on autopilot</span>?
                </h2>
                <p className="mt-4 text-lg text-orbit-muted max-w-xl mx-auto">
                  Join thousands of builders already levelling up inside OrbitOS.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button onClick={() => navigate("/dashboard/member")} className="btn-primary !text-base !px-7 !py-3">
                    Launch dashboard →
                  </button>
                  <button onClick={() => navigate("/login")} className="btn-ghost !text-base !px-7 !py-3">
                    <Linkedin className="h-4 w-4" /> Sign in
                  </button>
                </div>
              </div>
            </div>
          </div>

          <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-orbit-muted">
            <div>© 2026 Orbit Labs · Community-first, always.</div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition">Docs</a>
              <a href="#" className="hover:text-white transition">Changelog</a>
              <a href="#" className="hover:text-white transition">Privacy</a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
