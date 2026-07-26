import { PageHeader, Avatar, SectionTitle, MatchBadge, Dot } from "@/components/ui";
import { engagementPredictions, challenges, leaderboard } from "@/data/seed";
import { Trophy, Crown, Medal, UserPlus, Zap, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function riskColor(score: number) {
  if (score >= 80) return "bg-rose-500";
  if (score >= 60) return "bg-amber-500";
  if (score >= 40) return "bg-violet-500";
  return "bg-emerald-500";
}

function riskGradient(score: number) {
  if (score >= 80) return "from-rose-500 to-orange-500";
  if (score >= 60) return "from-amber-500 to-yellow-500";
  if (score >= 40) return "from-violet-500 to-indigo-500";
  return "from-emerald-500 to-cyan-500";
}

export default function Engagement() {
  const top10 = leaderboard.slice(0, 10);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Engagement Center"
        title="Engagement Center"
        subtitle="Predict churn, launch challenges, and celebrate top contributors — all in one view."
        actions={
          <button className="btn-primary">
            <Zap className="h-4 w-4" /> Launch Nudge Campaign
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-4">
          <SectionTitle
            title="At-Risk Members"
            hint="Predicted churn in next 14 days"
            action={<span className="chip chip-rose"><AlertTriangle className="h-3 w-3" /> {engagementPredictions.length} flagged</span>}
          />
          <div className="glass p-3 space-y-1 max-h-[640px] overflow-y-auto scrollbar-thin">
            {engagementPredictions.map((p) => (
              <motion.div
                key={p.memberId}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-hover rounded-xl p-3 flex items-center gap-3"
              >
                <Avatar src={p.avatar} name={p.memberName} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white truncate">{p.memberName}</span>
                    <Dot tone={p.riskScore >= 70 ? "rose" : p.riskScore >= 50 ? "amber" : "violet"} />
                  </div>
                  <div className="text-xs text-orbit-muted mb-1.5">Last active {p.lastActive} · {p.chapter}</div>
                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={cn("h-full rounded-full bg-gradient-to-r", riskGradient(p.riskScore))}
                      style={{ width: `${p.riskScore}%` }}
                    />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className={cn("inline-flex items-center justify-center w-10 h-10 rounded-lg text-xs font-bold text-white", riskColor(p.riskScore))} style={{ background: `rgba(var(--${p.riskScore >= 80 ? 'rose' : p.riskScore >= 60 ? 'amber' : p.riskScore >= 40 ? 'violet' : 'emerald'}-rgb),0.2)` }}>
                    {p.riskScore}
                  </div>
                </div>
              </motion.div>
            ))}
            {engagementPredictions.map((p) => (
              <div key={`action-${p.memberId}`} className="px-3 pb-3 pt-0 flex items-center gap-2">
                <span className="chip chip-accent flex-1 truncate text-left">{p.suggestedAction}</span>
                <button className="btn-ghost !px-3 !py-1.5 !text-xs">
                  <UserPlus className="h-3.5 w-3.5" /> Nudge
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <SectionTitle
            title="Weekly Challenges"
            hint="3 active · 879 participants total"
            action={<span className="chip chip-cyan">Live now</span>}
          />
          <div className="space-y-4">
            {challenges.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass glass-hover p-5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-grad-primary/10 blur-3xl" />
                <div className="flex items-start justify-between gap-3 relative">
                  <div>
                    <div className="text-xs text-orbit-muted">{new Date(c.startAt).toLocaleDateString()} → {new Date(c.endAt).toLocaleDateString()}</div>
                    <h4 className="font-display text-xl text-white mt-1">{c.title}</h4>
                    <p className="text-sm text-orbit-muted mt-1 line-clamp-2">{c.description}</p>
                  </div>
                  <div className="chip chip-amber font-bold text-sm shrink-0">
                    <Trophy className="h-3.5 w-3.5" /> {c.points} pts
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[0, 1, 2].map((j) => (
                        <Avatar key={j} src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${c.id}-${j}`} name="" size={26} />
                      ))}
                    </div>
                    <span className="text-sm text-orbit-muted">{c.participants} joined</span>
                  </div>
                  <button className="btn-primary !py-2 !px-4 text-sm">Join</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <SectionTitle
            title="Leaderboard · Top 10"
            hint="Weekly ranking"
            action={<span className="chip chip-emerald"><Crown className="h-3 w-3" /> Live</span>}
          />
          <div className="glass p-2 space-y-1">
            {top10.map((e, i) => {
              const isTop3 = e.rank <= 3;
              return (
                <motion.div
                  key={e.userId}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={cn(
                    "glass-hover rounded-xl p-3 flex items-center gap-3",
                    isTop3 && "bg-gradient-to-r from-orbit-violet/10 to-transparent border-orbit-violet/20"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0",
                    e.rank === 1 && "bg-gradient-to-br from-amber-400 to-yellow-600 text-black",
                    e.rank === 2 && "bg-gradient-to-br from-slate-300 to-slate-500 text-black",
                    e.rank === 3 && "bg-gradient-to-br from-orange-400 to-amber-700 text-black",
                    !isTop3 && "bg-white/5 text-orbit-muted border border-white/10"
                  )}>
                    {e.rank === 1 ? <Crown className="h-4 w-4" /> : e.rank === 2 ? <Medal className="h-4 w-4" /> : e.rank === 3 ? <Trophy className="h-4 w-4" /> : e.rank}
                  </div>
                  <Avatar src={e.avatar} name={e.name} size={38} ring={isTop3} />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-white truncate">{e.name}</div>
                    <div className="text-xs text-orbit-muted">Lv.{e.level} · {e.chapter}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-lg text-white">{e.points.toLocaleString()}</div>
                    <div className={cn(
                      "text-xs font-medium",
                      e.weeklyDelta > 0 ? "text-emerald-400" : e.weeklyDelta < 0 ? "text-rose-400" : "text-orbit-muted"
                    )}>
                      {e.weeklyDelta > 0 ? `▲ ${e.weeklyDelta}` : e.weeklyDelta < 0 ? `▼ ${Math.abs(e.weeklyDelta)}` : "—"}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
