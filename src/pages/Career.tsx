import { useState } from "react";
import { PageHeader, KpiCard, SectionTitle, MatchBadge, Dot } from "@/components/ui";
import { learningPaths, courses, jobs } from "@/data/seed";
import type { LearningPath } from "@/types";
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  FileText,
  Sparkles,
  ChevronDown,
  Check,
  CircleDot,
  Circle,
  Lock,
  Star,
  MapPin,
  Clock,
  Send,
  ArrowRight,
  Route,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type JobType = typeof jobs[number]["type"];
const typeBadge: Record<JobType, string> = {
  Internship: "chip-cyan",
  "Full-time": "chip-emerald",
  Contract: "chip-amber",
};

function PathAccordion({ path, open, onToggle }: { path: LearningPath; open: boolean; onToggle: () => void }) {
  const done = path.steps.filter((s) => s.status === "done").length;
  const pct = Math.round((done / path.steps.length) * 100);
  return (
    <div className={cn("glass glass-hover overflow-hidden border border-white/5", open && "ring-gradient")}>
      <button onClick={onToggle} className="w-full p-4 flex items-start gap-3 text-left">
        <div className="h-10 w-10 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
          <Route className="h-4.5 w-4.5 text-orbit-neon" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs text-orbit-muted">{path.topic} · {path.duration}</div>
              <h4 className="font-display text-lg text-white truncate">{path.title}</h4>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <MatchBadge score={path.aiMatch} />
              <ChevronDown
                className={cn("h-4 w-4 text-orbit-muted transition-transform duration-300", open && "rotate-180")}
              />
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-3">
            <div className="h-1.5 flex-1 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orbit-indigo via-orbit-violet to-orbit-cyan transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-xs font-mono font-semibold text-orbit-neon shrink-0">{pct}%</span>
          </div>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 border-t border-white/5 space-y-1.5">
              {path.steps.map((step, si) => {
                const stateClass =
                  step.status === "done"
                    ? "chip-emerald"
                    : step.status === "current"
                    ? "chip-cyan"
                    : step.status === "next"
                    ? "chip-accent"
                    : "";
                const Icon =
                  step.status === "done"
                    ? Check
                    : step.status === "current"
                    ? CircleDot
                    : step.status === "next"
                    ? Circle
                    : Lock;
                const dotTone =
                  step.status === "done"
                    ? "emerald"
                    : step.status === "current"
                    ? "cyan"
                    : step.status === "next"
                    ? "violet"
                    : undefined;
                return (
                  <div
                    key={step.title}
                    className={cn(
                      "rounded-xl p-2.5 flex items-center gap-2.5 border",
                      step.status === "locked"
                        ? "border-white/5 bg-white/[0.02] opacity-60"
                        : "border-white/5 bg-white/[0.03]"
                    )}
                  >
                    <div
                      className={cn(
                        "h-7 w-7 rounded-lg flex items-center justify-center shrink-0",
                        step.status === "done" && "bg-emerald-500/15 text-emerald-300",
                        step.status === "current" && "bg-cyan-500/15 text-cyan-300",
                        step.status === "next" && "bg-violet-500/15 text-violet-300",
                        step.status === "locked" && "bg-white/5 text-orbit-muted"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 text-sm text-orbit-text/85 truncate">{step.title}</div>
                    {dotTone && <Dot tone={dotTone as any} pulse={step.status === "current"} />}
                    <span className={cn("chip !py-0.5 !text-[10px] capitalize", stateClass)}>
                      {step.status}
                    </span>
                  </div>
                );
              })}
              <button className="w-full btn-ghost !py-2 mt-2 !text-sm">
                Continue path <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Career() {
  const [openPath, setOpenPath] = useState<string | null>(learningPaths[0].id);
  const [resumeText, setResumeText] = useState("");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Career & Learning Coach"
        title="Career & Learning Coach"
        subtitle="AI-curated paths, courses, and jobs tuned to your skill trajectory, chapter timezone, and career goals."
        actions={
          <button className="btn-primary">
            <Sparkles className="h-4 w-4" /> Weekly career digest
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard
          label="Paths in progress"
          value={learningPaths.length}
          icon={Route}
          accent="primary"
          delta={{ value: "+1 this month", positive: true }}
        />
        <KpiCard
          label="Courses enrolled"
          value={courses.length}
          icon={GraduationCap}
          accent="cyan"
          delta={{ value: "2 active", positive: true }}
        />
        <KpiCard
          label="Jobs matched"
          value={jobs.length * 12}
          icon={Briefcase}
          accent="emerald"
          delta={{ value: "+7 this week", positive: true }}
        />
        <KpiCard
          label="Resume score"
          value="86"
          icon={FileText}
          accent="amber"
          note="/ 100 · +12 after AI fixes"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="space-y-4">
          <SectionTitle title="Learning paths" hint={`${learningPaths.length} AI-recommended`} />
          <div className="space-y-3">
            {learningPaths.map((p) => (
              <PathAccordion
                key={p.id}
                path={p}
                open={openPath === p.id}
                onToggle={() => setOpenPath(openPath === p.id ? null : p.id)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <SectionTitle title="Courses" hint="Top-rated · aligned to your goals" />
          <div className="space-y-3">
            {courses.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass glass-hover p-4 relative overflow-hidden flex flex-col"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-orbit-muted font-semibold">
                      {c.provider} · {c.level}
                    </div>
                    <h4 className="font-display text-lg text-white mt-0.5 leading-tight">{c.title}</h4>
                  </div>
                  <MatchBadge score={c.aiMatch} />
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-orbit-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {c.duration}
                  </span>
                  <div className="flex items-center gap-0.5">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400/20" />
                    <span className="font-semibold text-white">{c.rating}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <span key={s} className="chip chip-cyan !py-0.5 !text-[11px]">{s}</span>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2">
                  <button className="btn-ghost flex-1 !py-2 !text-sm">
                    <BookOpen className="h-4 w-4" /> Preview
                  </button>
                  <button className="btn-primary flex-1 !py-2 !text-sm">
                    Enroll
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <SectionTitle title="Jobs" hint="Screened · auto-matched" />
          <div className="space-y-3">
            {jobs.map((j, i) => (
              <motion.div
                key={j.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass glass-hover p-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-orbit-emerald/10 blur-2xl" />
                <div className="flex items-start justify-between gap-3 relative">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("chip !py-0.5 !text-[10px]", typeBadge[j.type])}>
                        {j.type}
                      </span>
                    </div>
                    <h4 className="font-display text-lg text-white leading-tight">{j.role}</h4>
                    <div className="text-xs text-orbit-muted mt-0.5">{j.company}</div>
                  </div>
                  <MatchBadge score={j.aiMatch} />
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-orbit-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {j.location}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-orbit-emerald">
                    {j.salary}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {j.skills.map((s) => (
                    <span key={s} className="chip chip-accent !py-0.5 !text-[11px]">{s}</span>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2">
                  <button className="btn-ghost flex-1 !py-2 !text-sm">
                    <FileText className="h-4 w-4" /> Details
                  </button>
                  <button className="btn-primary flex-1 !py-2 !text-sm">
                    Apply
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-strong ring-gradient p-6 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-orbit-indigo/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-orbit-cyan/15 blur-3xl" />
        <div className="relative flex flex-col md:flex-row gap-6">
          <div className="md:max-w-sm shrink-0">
            <div className="h-14 w-14 rounded-2xl bg-grad-primary flex items-center justify-center shadow-glow mb-4">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
              Resume AI Advisor
            </h3>
            <p className="text-orbit-muted mt-2 text-sm">
              Paste your resume (plain text, markdown, or bullet points). Our AI scores ATS compatibility, rewrites weak bullets, and suggests role-specific tailoring in seconds.
            </p>
            <div className="mt-5 space-y-2">
              {[
                "ATS compatibility score",
                "Bullet rewrite suggestions",
                "Skill gap analysis",
                "LinkedIn headline ideas",
              ].map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-orbit-text/80">
                  <div className="h-5 w-5 rounded-md bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-emerald-400" />
                  </div>
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs uppercase tracking-wider text-orbit-muted font-semibold">
                Your resume text
              </label>
              <span className="text-xs text-orbit-muted">
                {resumeText.length} / 8,000 chars
              </span>
            </div>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value.slice(0, 8000))}
              placeholder={`Orion Admin — Full-stack AI Engineer
• Built 4 production RAG pipelines (LangChain, PGVector, Next.js) serving 40k weekly Qs
• Shipped OSS libraries: nebula-ui (★1.2k) and pipecat-ai (★842)
• Led 6 hackathon teams — avg 89% match score, 2x podium finishes
• Mentored 18 members through Orbit Mentor Guild (4.8/5 rating)
• AWS Certified Dev, LangChain Certified Engineer, Rust Foundations
...`}
              rows={10}
              className="flex-1 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-orbit-text placeholder:text-orbit-muted/50 focus:outline-none focus:border-orbit-violet/40 focus:bg-white/[0.06] transition font-mono leading-relaxed"
            />
            <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
              <div className="flex gap-2 flex-wrap">
                <button className="btn-ghost !py-2 !text-sm">
                  <FileText className="h-4 w-4" /> Upload PDF
                </button>
                <button className="btn-ghost !py-2 !text-sm">
                  Import LinkedIn
                </button>
              </div>
              <button
                className="btn-primary !py-2.5 !px-6 !text-sm"
                disabled={!resumeText.trim()}
              >
                <Send className="h-4 w-4" /> Analyze resume with AI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
