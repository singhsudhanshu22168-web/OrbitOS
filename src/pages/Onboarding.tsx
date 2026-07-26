import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Github,
  Linkedin,
  User,
  Mail,
  ArrowRight,
  Check,
  ScanLine,
  Target,
  Calendar,
  Lock,
  Hash,
} from "lucide-react";
import { currentUser, roadmap } from "@/data/seed";
import type { SkillScore, Milestone } from "@/types";
import { Dot } from "@/components/ui";

const allSkills = [
  "TypeScript", "React", "Python", "Rust", "Go", "Next.js", "Node.js",
  "AWS", "PostgreSQL", "LangChain", "PyTorch", "Docker/K8s",
];
const allGoals = [
  "Master Rust", "Land ML role", "Build startup", "Lead OSS project",
  "Speak at conference", "Get AWS cert", "Learn systems design", "Contribute to Linux",
];
const experiences = ["beginner", "intermediate", "advanced", "expert"] as const;

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(currentUser.skills.slice(0, 3).map((s) => s.name));
  const [selectedGoals, setSelectedGoals] = useState<string[]>(currentUser.goals.slice(0, 2));
  const [experience, setExperience] = useState<typeof experiences[number]>(currentUser.experience);
  const [analyzing, setAnalyzing] = useState(true);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (step === 3 && analyzing) {
      const iv = setInterval(() => {
        setScanProgress((p) => {
          if (p >= 100) {
            clearInterval(iv);
            setAnalyzing(false);
            return 100;
          }
          return p + 4;
        });
      }, 70);
      return () => clearInterval(iv);
    }
  }, [step, analyzing]);

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const radarSkills = currentUser.skills.slice(0, 5);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-orbit-neon/80 mb-3">
          <Sparkles className="h-3 w-3" /> Smart Onboarding · AI Powered
        </div>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight text-white">
          Let&apos;s get you <span className="text-gradient">plugged in.</span>
        </h1>
      </div>

      <div className="flex items-center justify-center gap-3 mb-10">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-3">
            <div
              className={
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all " +
                (step === s
                  ? "bg-grad-primary text-white shadow-glow"
                  : step > s
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/30"
                  : "bg-white/5 text-orbit-muted border border-white/10")
              }
            >
              {step > s ? <Check className="h-4 w-4" /> : s}
            </div>
            {s < 4 && (
              <div
                className={
                  "w-16 h-0.5 rounded " +
                  (step > s ? "bg-grad-primary" : "bg-white/10")
                }
              />
            )}
          </div>
        ))}
      </div>

      <div className="glass-strong ring-gradient p-6 md:p-10 min-h-[520px] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-5 gap-8"
            >
              <div className="md:col-span-3 space-y-6">
                <div className="glass p-5 relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-grad-primary opacity-25 blur-2xl" />
                  <div className="relative flex items-start gap-4">
                    <div className="h-11 w-11 shrink-0 rounded-xl bg-grad-primary/30 border border-orbit-indigo/40 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-orbit-neon" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display text-lg text-white">Onboarding Agent</span>
                        <Dot tone="cyan" pulse />
                      </div>
                      <p className="text-sm text-orbit-muted leading-relaxed">
                        Hi, I&apos;m the onboarding agent ✨ I&apos;ll scan your profile,
                        build a skill radar, and match you to mentors, projects, and
                        roadmap milestones. Let&apos;s start with the basics!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-orbit-muted mb-1.5">
                      Display name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-orbit-muted" />
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-white transition"
                      />
                    </div>
                  </div>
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
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-white transition"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-orbit-muted mb-3">
                    Connect profiles (optional)
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button className="btn-ghost !py-2.5">
                      <Github className="h-4 w-4" /> Connect GitHub
                    </button>
                    <button className="btn-ghost !py-2.5">
                      <Linkedin className="h-4 w-4" /> Connect LinkedIn
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="s2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display text-xl text-white mb-2 flex items-center gap-2">
                  <Target className="h-5 w-5 text-orbit-violet" /> What are your skills?
                </h3>
                <p className="text-sm text-orbit-muted mb-4">Pick all that apply.</p>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleItem(selectedSkills, setSelectedSkills, s)}
                      className={
                        "chip !py-1.5 !px-3.5 !text-sm transition " +
                        (selectedSkills.includes(s)
                          ? "chip-accent !text-white"
                          : "hover:border-white/25 hover:text-white")
                      }
                    >
                      {selectedSkills.includes(s) && <Check className="h-3.5 w-3.5" />}
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl text-white mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-orbit-neon" /> What are your goals?
                </h3>
                <p className="text-sm text-orbit-muted mb-4">Choose up to 4.</p>
                <div className="flex flex-wrap gap-2">
                  {allGoals.map((g) => (
                    <button
                      key={g}
                      onClick={() => toggleItem(selectedGoals, setSelectedGoals, g)}
                      className={
                        "chip !py-1.5 !px-3.5 !text-sm transition " +
                        (selectedGoals.includes(g)
                          ? "chip-cyan !text-white"
                          : "hover:border-white/25 hover:text-white")
                      }
                    >
                      {selectedGoals.includes(g) && <Check className="h-3.5 w-3.5" />}
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl text-white mb-2 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-orbit-amber" /> Experience level
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  {experiences.map((e) => (
                    <button
                      key={e}
                      onClick={() => setExperience(e)}
                      className={
                        "rounded-xl border px-4 py-3 text-sm capitalize transition " +
                        (experience === e
                          ? "bg-grad-primary text-white border-transparent shadow-glow"
                          : "bg-white/5 border-white/10 text-orbit-muted hover:text-white hover:border-white/20")
                      }
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="s3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {analyzing ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="relative w-40 h-40 mb-8">
                    <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slow" />
                    <div
                      className="absolute inset-4 rounded-full border border-dashed border-orbit-violet/40 animate-spin-slow"
                      style={{ animationDirection: "reverse", animationDuration: "12s" }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ScanLine className="h-12 w-12 text-orbit-neon animate-pulse" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl text-white mb-2">Analyzing your profile…</h3>
                  <p className="text-sm text-orbit-muted mb-6">
                    {scanProgress < 40 ? "Scanning skills & experience…" :
                     scanProgress < 75 ? "Matching to mentor network…" :
                     "Building personalised roadmap…"}
                  </p>
                  <div className="w-80 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-grad-primary transition-all duration-200"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-orbit-neon/80 mb-3">
                      <Sparkles className="h-3 w-3" /> Skill Radar
                    </div>
                    <h3 className="font-display text-2xl text-white tracking-tight mb-6">
                      Your top 5 skills, mapped
                    </h3>
                    <ul className="space-y-3">
                      {radarSkills.map((s, i) => (
                        <li key={s.name} className="flex items-center gap-3">
                          <div className="w-20 text-sm font-medium text-white/80">{s.name}</div>
                          <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${s.score}%` }}
                              transition={{ duration: 0.9, delay: 0.1 * i }}
                              className="h-full rounded-full bg-grad-primary"
                            />
                          </div>
                          <div className="w-10 text-right text-sm font-mono text-orbit-neon">{s.score}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-center">
                    <SkillRadar skills={radarSkills} />
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="s4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div>
                <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-orbit-neon/80 mb-2">
                      <Sparkles className="h-3 w-3" /> Your Roadmap
                    </div>
                    <h3 className="font-display text-2xl text-white tracking-tight">{roadmap.title}</h3>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {roadmap.milestones.map((m: Milestone, i: number) => (
                    <MilestoneCard key={m.id} milestone={m} index={i} />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-lg text-white mb-3 flex items-center gap-2">
                  <Hash className="h-4 w-4 text-orbit-violet" /> Recommended channels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {roadmap.recommendedChannels.map((c) => (
                    <span key={c} className="chip chip-accent !py-1.5 !px-3.5">{c}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="btn-ghost !py-2.5 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Back
          </button>
          <div className="text-xs text-orbit-muted">
            Step {step} of 4
          </div>
          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="btn-primary !py-2.5"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => navigate("/dashboard/member")}
              className="btn-primary !py-2.5"
            >
              Finish <Sparkles className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function MilestoneCard({ milestone, index }: { milestone: Milestone; index: number }) {
  const tone = {
    done: { chip: "chip-emerald", label: "Done", icon: Check, border: "border-emerald-400/30" },
    "in-progress": { chip: "chip-cyan", label: "In progress", icon: Lock, border: "border-cyan-400/30" },
    upcoming: { chip: "chip-amber", label: "Upcoming", icon: Calendar, border: "border-amber-400/30" },
    locked: { chip: "chip", label: "Locked", icon: Lock, border: "border-white/10" },
  }[milestone.status];
  const Icon = tone.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 * index }}
      className={`glass p-4 ${tone.border} relative overflow-hidden`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-medium text-white leading-tight">{milestone.title}</h4>
        <span className={`chip ${tone.chip} !py-0.5 !px-2 shrink-0`}>
          <Icon className="h-3 w-3" /> {tone.label}
        </span>
      </div>
      <p className="text-xs text-orbit-muted mb-3">{milestone.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {milestone.skills.map((s) => (
          <span key={s} className="chip !py-0.5 !px-2 !text-[11px]">{s}</span>
        ))}
      </div>
    </motion.div>
  );
}

function SkillRadar({ skills }: { skills: SkillScore[] }) {
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const r = 95;
  const n = skills.length;
  const angleFor = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / n;
  const pt = (i: number, radius: number) => [
    cx + Math.cos(angleFor(i)) * radius,
    cy + Math.sin(angleFor(i)) * radius,
  ];
  const axesPts = Array.from({ length: 5 }, (_, lvl) =>
    Array.from({ length: n }, (_, i) => pt(i, (r * (lvl + 1)) / 5).join(",")).join(" ")
  );
  const dataPts = skills
    .map((s, i) => pt(i, (r * s.score) / 100).join(","))
    .join(" ");

  return (
    <div className="relative">
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          <radialGradient id="rg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5B5CFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.15" />
          </radialGradient>
        </defs>
        {axesPts.map((pts, k) => (
          <polygon key={k} points={pts} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        ))}
        {skills.map((_, i) => {
          const [x, y] = pt(i, r);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,255,255,0.08)" />;
        })}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={dataPts}
          fill="url(#rg)"
          stroke="#22D3EE"
          strokeWidth="1.5"
        />
        {skills.map((s, i) => {
          const [dx, dy] = pt(i, (r * s.score) / 100);
          const [lx, ly] = pt(i, r + 22);
          return (
            <g key={s.name}>
              <motion.circle
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + 0.05 * i }}
                cx={dx} cy={dy} r="4" fill="#00F5FF"
                style={{ filter: "drop-shadow(0 0 4px rgba(0,245,255,0.8))" }}
              />
              <text
                x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                fill="#E7E9FF" fontSize="11" fontFamily="Satoshi, sans-serif"
              >
                {s.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
