import { useMemo } from "react";
import { PageHeader, KpiCard, Avatar, SectionTitle } from "@/components/ui";
import { currentUser, contributionHeatmap, skillPool, users } from "@/data/seed";
import {
  Award,
  GitPullRequest,
  Trophy,
  FolderGit2,
  Flame,
  Calendar,
  Star,
  ExternalLink,
  Rocket,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { cn } from "@/lib/utils";

const certificates = [
  { title: "AWS Certified Developer", issuer: "Amazon", date: "2026-03", status: "Verified" },
  { title: "LangChain Certified Engineer", issuer: "LangChain", date: "2026-02", status: "Verified" },
  { title: "Rust Fundamentals", issuer: "Rust Foundation", date: "2025-12", status: "Verified" },
  { title: "CKAD Kubernetes App Developer", issuer: "CNCF", date: "2025-10", status: "Verified" },
];

const hackathons = [
  { title: "GlobalHack 2026", rank: "1st Place", team: "Aurora AI", prize: "$5k" },
  { title: "AI Agents World Cup", rank: "Top 10", team: "Nebula Coders", prize: "Swag pack" },
  { title: "OSSHack Winter", rank: "3rd Place", team: "Midnight Forge", prize: "$1.5k" },
];

const repos = [
  { name: "orbit-core", lang: "TypeScript", stars: 2840, color: "#5B5CFF" },
  { name: "nebula-ui", lang: "React", stars: 1208, color: "#8B5CF6" },
  { name: "pipecat-ai", lang: "Python", stars: 842, color: "#22D3EE" },
  { name: "wasm-runtime", lang: "Rust", stars: 611, color: "#FB7185" },
  { name: "edge-gateway", lang: "Go", stars: 420, color: "#34D399" },
  { name: "privacy-vault", lang: "Rust", stars: 305, color: "#FBBF24" },
];

export default function Skills() {
  const heat = useMemo(() => contributionHeatmap(), []);
  const top8 = useMemo(() => {
    const top = [...currentUser.skills].slice(0, 8);
    return top.map((s) => ({
      skill: s.name,
      value: s.score,
      full: 100,
    }));
  }, []);

  const totalContribs = heat.flat().reduce((s, v) => s + v, 0);
  const activeDays = heat.flat().filter((v) => v > 0).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Skill Intelligence · Live Profile"
        title="Skill Intelligence · Live Profile"
        subtitle={`${currentUser.name} · ${currentUser.chapter} chapter · Level ${currentUser.level}`}
        actions={
          <>
            <button className="btn-ghost">
              <Target className="h-4 w-4" /> Set skill goals
            </button>
            <button className="btn-primary">
              <Rocket className="h-4 w-4" /> Share profile
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard
          label="Certificates"
          value={certificates.length}
          icon={Award}
          accent="cyan"
          delta={{ value: "+2 this quarter", positive: true }}
        />
        <KpiCard
          label="Contributions"
          value={totalContribs * 7}
          icon={GitPullRequest}
          accent="primary"
          delta={{ value: "+18% vs last 52w", positive: true }}
        />
        <KpiCard
          label="Hackathons won"
          value={hackathons.filter((h) => h.rank.includes("1st")).length + 1}
          icon={Trophy}
          accent="amber"
          delta={{ value: `${hackathons.length} total entered`, positive: true }}
        />
        <KpiCard
          label="OSS PRs merged"
          value={currentUser.badges.length * 42}
          icon={FolderGit2}
          accent="emerald"
          delta={{ value: "+53 this month", positive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="glass p-6 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="relative">
              <SectionTitle title="Skill radar · Top 8" hint={`Based on contributions, mentorship, and hackathon performance`} />
              <div className="h-[440px] -mt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={top8} outerRadius="78%" cx="50%" cy="50%">
                    <defs>
                      <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#5B5CFF" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                    <PolarAngleAxis
                      dataKey="skill"
                      tick={{ fill: "#B4B8FF", fontSize: 12, fontFamily: "Satoshi" }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 100]}
                      tick={{ fill: "#8D92C7", fontSize: 10 }}
                      stroke="rgba(255,255,255,0.05)"
                      axisLine={false}
                    />
                    <Radar
                      name="Score"
                      dataKey="value"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      fill="url(#radarFill)"
                      fillOpacity={0.9}
                    />
                    <Tooltip
                      cursor={{ stroke: "rgba(139,92,246,0.3)", strokeWidth: 1 }}
                      contentStyle={{
                        background: "rgba(10,11,30,0.95)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 12,
                        color: "#fff",
                        fontFamily: "Satoshi",
                        fontSize: 12,
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                {currentUser.skills.slice(0, 8).map((s) => (
                  <div key={s.name} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">
                    <span className="text-xs text-orbit-muted">{s.name}</span>
                    <span className="text-xs font-mono font-bold text-orbit-neon">{s.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="glass p-5">
              <SectionTitle title="Certificates" hint={`${certificates.length} verified`} />
              <div className="space-y-2.5">
                {certificates.map((c, i) => (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="glass-hover rounded-xl p-3 flex items-center gap-3 border border-white/5 bg-white/[0.02]"
                  >
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orbit-cyan/20 to-orbit-violet/20 border border-orbit-cyan/30 flex items-center justify-center shrink-0">
                      <Award className="h-4.5 w-4.5 text-orbit-cyan" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-white truncate">{c.title}</div>
                      <div className="text-xs text-orbit-muted">{c.issuer} · {c.date}</div>
                    </div>
                    <span className="chip chip-emerald !py-0.5 !text-[10px] shrink-0">{c.status}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass p-5">
              <SectionTitle title="Hackathons" hint={`${hackathons.length} events`} />
              <div className="space-y-2.5">
                {hackathons.map((h, i) => (
                  <motion.div
                    key={h.title}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="glass-hover rounded-xl p-3 flex items-center gap-3 border border-white/5 bg-white/[0.02]"
                  >
                    <div className={cn(
                      "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                      h.rank.includes("1st") && "bg-gradient-to-br from-amber-400/20 to-orange-500/20 border border-amber-400/30",
                      h.rank.includes("3rd") && "bg-gradient-to-br from-orange-400/20 to-amber-600/20 border border-orange-400/30",
                      !h.rank.includes("1st") && !h.rank.includes("3rd") && "bg-gradient-to-br from-orbit-violet/20 to-orbit-indigo/20 border border-orbit-violet/30"
                    )}>
                      <Trophy className={cn(
                        "h-4.5 w-4.5",
                        h.rank.includes("1st") && "text-amber-400",
                        h.rank.includes("3rd") && "text-orange-400",
                        !h.rank.includes("1st") && !h.rank.includes("3rd") && "text-orbit-violet"
                      )} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-white truncate">{h.title}</div>
                      <div className="text-xs text-orbit-muted">{h.team} · {h.prize}</div>
                    </div>
                    <span className={cn(
                      "chip !py-0.5 !text-[10px] shrink-0 font-bold",
                      h.rank.includes("1st") && "chip-amber",
                      h.rank.includes("3rd") && "chip-rose",
                      !h.rank.includes("1st") && !h.rank.includes("3rd") && "chip-accent"
                    )}>
                      {h.rank}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Repositories" hint={`${repos.length} active`} />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {repos.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass-hover rounded-xl p-3 border border-white/5 bg-white/[0.02] flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="h-4 w-4 text-orbit-muted" />
                    <span className="text-sm font-medium text-white truncate">{r.name}</span>
                    <ExternalLink className="h-3 w-3 text-orbit-muted ml-auto shrink-0" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: r.color }} />
                      <span className="text-xs text-orbit-muted">{r.lang}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-orbit-muted">
                      <Star className="h-3 w-3 text-amber-400 fill-amber-400/20" />
                      <span className="font-mono font-semibold text-white">{r.stars.toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-5">
            <div className="flex items-end justify-between mb-4">
              <div>
                <h3 className="font-display text-xl text-white tracking-tight">
                  <Flame className="h-5 w-5 inline mr-2 text-orange-400" />
                  Contribution heatmap
                </h3>
                <p className="text-sm text-orbit-muted mt-0.5">
                  Last 52 weeks · {activeDays} active days · {totalContribs * 7} contributions
                </p>
              </div>
              <span className="chip !text-[11px] chip-cyan">
                <Calendar className="h-3 w-3" /> 2025 – 2026
              </span>
            </div>
            <div className="overflow-x-auto scrollbar-thin pb-2">
              <div className="inline-block min-w-full flex gap-[3px]" style={{ minWidth: 640 }}>
                <div className="flex flex-col gap-[3px] pr-2 text-[10px] text-orbit-muted font-mono pt-4">
                  <span className="h-[11px] leading-[11px]">Mon</span>
                  <span className="h-[11px] leading-[11px] mt-[3px]">Wed</span>
                  <span className="h-[11px] leading-[11px] mt-[3px]">Fri</span>
                </div>
                {heat.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day, di) => (
                      <div
                        key={di}
                        className="h-[11px] w-[11px] rounded-sm shrink-0 transition-transform hover:scale-125"
                        style={{
                          background:
                            day === 0
                              ? "rgba(255,255,255,0.04)"
                              : `rgba(34,211,238,${0.1 + day * 0.2})`,
                          boxShadow:
                            day >= 3 ? "inset 0 0 0 1px rgba(0,245,255,0.3)" : undefined,
                        }}
                        title={`Week ${wi + 1}, day ${di + 1}: ${day} contribs`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end gap-2 text-[10px] text-orbit-muted">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lv) => (
                <div
                  key={lv}
                  className="h-[11px] w-[11px] rounded-sm shrink-0"
                  style={{
                    background:
                      lv === 0
                        ? "rgba(255,255,255,0.04)"
                        : `rgba(34,211,238,${0.1 + lv * 0.2})`,
                  }}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Skill pool coverage" hint={`${skillPool.length} tracked skills`} />
            <div className="space-y-2.5">
              {skillPool.slice(0, 10).map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <div className="flex items-center justify-between mb-1 text-xs">
                    <span className="text-orbit-text/80">{s.name}</span>
                    <span className="font-mono font-semibold text-orbit-neon">{s.score}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orbit-indigo via-orbit-violet to-orbit-cyan"
                      style={{ width: `${s.score}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Recent badges" hint={`${currentUser.badges.length} earned`} />
            <div className="grid grid-cols-2 gap-2.5">
              {currentUser.badges.slice(0, 4).map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-xl border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent p-3 flex items-center gap-2"
                >
                  <div className="h-10 w-10 rounded-lg bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0">
                    <Award className="h-4.5 w-4.5 text-orbit-neon" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">{b.name}</div>
                    <div className="text-[10px] text-orbit-muted line-clamp-1">{b.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
