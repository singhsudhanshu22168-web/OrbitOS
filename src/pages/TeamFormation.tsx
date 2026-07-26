import { useState } from "react";
import { PageHeader, Avatar, SectionTitle, MatchBadge, Sparkline } from "@/components/ui";
import { hackathonTeams, skillPool } from "@/data/seed";
import type { TeamMatchCriteria } from "@/types";
import { Users, Clock, Globe, Sparkles, Sliders, RefreshCw, Globe2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function SliderField({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  suffix = "%",
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  suffix?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-orbit-text/80">{label}</span>
        <span className="text-sm font-mono text-orbit-neon">{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full bg-white/10 accent-orbit-violet cursor-pointer appearance-none"
        style={{
          background: `linear-gradient(to right, #8B5CF6 0%, #22D3EE ${((value - min) / (max - min)) * 100}%, rgba(255,255,255,0.10) ${((value - min) / (max - min)) * 100}%, rgba(255,255,255,0.10) 100%)`,
        }}
      />
    </div>
  );
}

export default function TeamFormation() {
  const [criteria, setCriteria] = useState<TeamMatchCriteria>({
    teamSize: 4,
    minDiversity: 70,
    timezoneTolerance: 6,
    weightSkills: 75,
    weightTimezone: 60,
    weightExperience: 55,
    weightCollabHistory: 40,
  });

  const avgMatch = Math.round(
    hackathonTeams.reduce((s, t) => s + t.matchScore, 0) / hackathonTeams.length
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Hackathon Team Formation"
        title="Hackathon Team Formation"
        subtitle="AI-balanced teams optimized for skill diversity, timezone overlap, and collaboration chemistry."
        actions={
          <>
            <button className="btn-ghost">
              <Sliders className="h-4 w-4" /> Presets
            </button>
            <button className="btn-primary">
              <RefreshCw className="h-4 w-4" /> Re-run AI Matcher
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <div className="glass p-5 sticky top-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="h-9 w-9 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center">
                <Sliders className="h-4 w-4 text-orbit-neon" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white">TeamMatch Criteria</h3>
                <p className="text-xs text-orbit-muted">Tune weights & constraints</p>
              </div>
            </div>

            <div className="space-y-5">
              <SliderField
                label="Team size"
                value={criteria.teamSize}
                onChange={(v) => setCriteria({ ...criteria, teamSize: v })}
                min={2}
                max={6}
                suffix=" ppl"
              />
              <div className="divider" />
              <SliderField
                label="Min diversity score"
                value={criteria.minDiversity}
                onChange={(v) => setCriteria({ ...criteria, minDiversity: v })}
              />
              <SliderField
                label="Timezone tolerance"
                value={criteria.timezoneTolerance}
                onChange={(v) => setCriteria({ ...criteria, timezoneTolerance: v })}
                min={0}
                max={12}
                suffix="h"
              />
              <div className="divider" />
              <p className="text-xs uppercase tracking-wider text-orbit-muted font-semibold">Weight factors</p>
              <SliderField
                label="Skills overlap"
                value={criteria.weightSkills}
                onChange={(v) => setCriteria({ ...criteria, weightSkills: v })}
              />
              <SliderField
                label="Timezone fit"
                value={criteria.weightTimezone}
                onChange={(v) => setCriteria({ ...criteria, weightTimezone: v })}
              />
              <SliderField
                label="Experience balance"
                value={criteria.weightExperience}
                onChange={(v) => setCriteria({ ...criteria, weightExperience: v })}
              />
              <SliderField
                label="Collab history"
                value={criteria.weightCollabHistory}
                onChange={(v) => setCriteria({ ...criteria, weightCollabHistory: v })}
              />
            </div>

            <div className="divider my-5" />
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-orbit-muted">Teams to form</span>
                <span className="font-mono text-white">{hackathonTeams.length}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-orbit-muted">Pool size</span>
                <span className="font-mono text-white">{hackathonTeams.length * criteria.teamSize}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-orbit-muted">Avg fit (predicted)</span>
                <span className="font-mono text-emerald-400">{avgMatch}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-9 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong ring-gradient p-6 relative overflow-hidden"
          >
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-grad-primary/20 blur-3xl" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-5">
              <div className="h-16 w-16 rounded-2xl bg-grad-primary flex items-center justify-center shadow-glow shrink-0">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="font-display text-2xl md:text-3xl text-white">
                  AI assembled <span className="text-gradient">{hackathonTeams.length} balanced teams</span> · avg match {avgMatch}%
                </h2>
                <p className="text-orbit-muted mt-1 text-sm md:text-base">
                  Skill coverage weighted at {criteria.weightSkills}%, timezone fit {criteria.weightTimezone}%,
                  diversity ≥ {criteria.minDiversity}% across all rosters.
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button className="btn-ghost">Export CSV</button>
                <button className="btn-primary">Lock all teams</button>
              </div>
            </div>
          </motion.div>

          <SectionTitle title="Proposed teams" hint="Click a card to view roster details" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {hackathonTeams.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass glass-hover p-5 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-orbit-indigo via-orbit-violet to-orbit-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-xl text-white">{t.name}</h3>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-orbit-muted">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" /> {t.members.length} members
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe2 className="h-3 w-3" /> ±{t.timezoneSpan}h span
                      </span>
                    </div>
                  </div>
                  <MatchBadge score={t.matchScore} />
                </div>

                <div className="flex items-center gap-2 mb-4">
                  {t.members.map((m) => (
                    <div key={m.id} className="group/member relative">
                      <Avatar src={m.avatar} name={m.name} size={38} ring />
                      <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 opacity-0 group-hover/member:opacity-100 transition pointer-events-none z-10">
                        <div className="whitespace-nowrap rounded-lg bg-orbit-panel2 border border-white/15 px-2 py-1 text-[10px] font-medium text-white shadow-lg">
                          {m.name.split(" ")[0]}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="flex-1" />
                  <Sparkline data={Array.from({ length: 12 }, (_, k) => 10 + (t.matchScore / 10) + k + (i % 3))} height={28} width={72} />
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t.skillCoverage.slice(0, 5).map((s) => (
                    <span key={s.name} className={cn(
                      "chip !text-[11px] !py-0.5",
                      s.category === "language" && "chip-cyan",
                      s.category === "framework" && "chip-accent",
                      s.category === "cloud" && "chip-emerald",
                      s.category === "data" && "chip-amber",
                      s.category === "soft" && "chip-rose",
                    )}>
                      {s.name} · {s.score}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                  <div className="h-2 flex-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orbit-indigo via-orbit-violet to-orbit-cyan"
                      style={{ width: `${t.matchScore}%` }}
                    />
                  </div>
                  <button className="btn-ghost !py-1.5 !px-3 !text-xs">View</button>
                  <button className="btn-primary !py-1.5 !px-3 !text-xs">Approve</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
