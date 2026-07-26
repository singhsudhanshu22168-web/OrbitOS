import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Award,
  Flame,
  TrendingUp,
  TrendingDown,
  Minus,
  Zap,
  Clock,
  Users,
  Target,
  ChevronRight,
} from "lucide-react";
import { PageHeader, Avatar, SectionTitle, MatchBadge } from "@/components/ui";
import { leaderboard, challenges, chapterGrowth, currentUser } from "@/data/seed";
import { useSession } from "@/store";
import type { LeaderboardEntry } from "@/types";

export default function Leaderboard() {
  const { user } = useSession();
  const weeklyChallenge = challenges[0];
  const sorted = useMemo(
    () => [...leaderboard].sort((a, b) => a.rank - b.rank),
    []
  );
  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  const myRank =
    sorted.find((e) => e.userId === user.id) ??
    ({
      rank: Math.min(42, sorted.length + 1),
      userId: user.id,
      name: user.name,
      avatar: user.avatar,
      points: user.points,
      level: user.level,
      weeklyDelta: +3,
      chapter: user.chapter,
    } as LeaderboardEntry);

  const chapters = chapterGrowth
    .slice()
    .sort((a, b) => b.active - a.active)
    .slice(0, 5);
  const maxChapter = chapters[0]?.active ?? 1;
  const daysLeft = Math.max(1, Math.ceil((new Date(weeklyChallenge.endAt).getTime() - Date.now()) / 86400000));

  const rankGradients = [
    "linear-gradient(135deg,#FBBF24 0%,#F59E0B 50%,#D97706 100%)",
    "linear-gradient(135deg,#E5E7EB 0%,#9CA3AF 55%,#6B7280 100%)",
    "linear-gradient(135deg,#FB923C 0%,#B45309 55%,#78350F 100%)",
  ];
  const rankLabels = ["Gold", "Silver", "Bronze"];
  const RankIcon = [Trophy, Medal, Award];

  return (
    <div>
      <PageHeader
        eyebrow="Compete · Collaborate"
        title="Leaderboard"
        subtitle="Ranked by points from contributions, hackathons, challenges, and mentor impact."
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <span className="chip chip-accent">Season 3 · 2026</span>
            <span className="chip chip-cyan">Global</span>
          </div>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            {top3.map((e, i) => {
              const Icon = RankIcon[i];
              const placement = i === 0 ? "sm:-translate-y-4 sm:order-2" : i === 1 ? "sm:order-1" : "sm:order-3";
              return (
                <motion.div
                  key={e.userId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                  className={`glass relative overflow-hidden p-5 ring-gradient ${placement}`}
                >
                  <div
                    className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl opacity-30"
                    style={{ background: rankGradients[i] }}
                  />
                  <div className="relative flex flex-col items-center text-center">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-3"
                      style={{ background: rankGradients[i] }}
                    >
                      <Icon className="h-6 w-6 text-orbit-bg" />
                    </div>
                    <div
                      className="text-[11px] uppercase tracking-[0.2em] mb-3"
                      style={{
                        color: i === 0 ? "#FBBF24" : i === 1 ? "#9CA3AF" : "#FB923C",
                      }}
                    >
                      #{e.rank} · {rankLabels[i]}
                    </div>
                    <Avatar src={e.avatar} name={e.name} size={72} ring />
                    <div className="mt-3 font-display text-xl text-white leading-tight">{e.name}</div>
                    <div className="text-xs text-orbit-muted mt-0.5">{e.chapter}</div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="chip chip-accent">Lvl {e.level}</span>
                      {e.weeklyDelta !== 0 && (
                        <span className={"chip !py-0.5 !px-2 !text-[10px] " + (e.weeklyDelta > 0 ? "chip-emerald" : "chip-rose")}>
                          {e.weeklyDelta > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {Math.abs(e.weeklyDelta)}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 font-display text-3xl tracking-tight text-white">
                      {e.points.toLocaleString()}
                      <span className="text-sm font-sans text-orbit-muted ml-1">pts</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="glass overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between flex-wrap gap-3">
              <SectionTitle title="All members" hint={`${sorted.length} ranked · global season`} />
              <div className="flex items-center gap-1.5">
                {["Global", "Chapter", "Mentors"].map((t, i) => (
                  <button
                    key={t}
                    className={
                      "rounded-lg px-3 py-1.5 text-xs transition " +
                      (i === 0
                        ? "bg-grad-primary text-white shadow-glow"
                        : "bg-white/5 text-orbit-muted hover:text-white hover:bg-white/10")
                    }
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-[0.15em] text-orbit-muted">
                    <th className="px-5 py-3 font-medium">Rank</th>
                    <th className="px-3 py-3 font-medium">Member</th>
                    <th className="px-3 py-3 font-medium hidden md:table-cell">Chapter</th>
                    <th className="px-3 py-3 font-medium">Lvl</th>
                    <th className="px-3 py-3 font-medium text-right pr-5">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {[myRank, ...rest].slice(0, 12).map((e, i) => {
                    const isMe = e.userId === user.id;
                    const Delta =
                      e.weeklyDelta === 0
                        ? Minus
                        : e.weeklyDelta > 0
                        ? TrendingUp
                        : TrendingDown;
                    const deltaChip =
                      e.weeklyDelta === 0
                        ? "chip"
                        : e.weeklyDelta > 0
                        ? "chip-emerald"
                        : "chip-rose";
                    return (
                      <motion.tr
                        key={e.userId + i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.02 * i }}
                        className={
                          "border-t border-white/5 transition " +
                          (isMe ? "bg-grad-primary/10" : "hover:bg-white/[0.03]")
                        }
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={
                                "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold " +
                                (e.rank <= 3
                                  ? "text-orbit-bg"
                                  : "bg-white/5 text-orbit-muted")
                              }
                              style={e.rank <= 3 ? { background: rankGradients[e.rank - 1] } : undefined}
                            >
                              {e.rank}
                            </span>
                            <span className={`chip ${deltaChip} !py-0.5 !px-1.5 !text-[10px]`}>
                              <Delta className="h-2.5 w-2.5" />
                              {Math.abs(e.weeklyDelta)}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="flex items-center gap-3 min-w-0">
                            <Avatar src={e.avatar} name={e.name} size={36} ring={isMe} />
                            <div className="min-w-0">
                              <div className="text-white font-medium truncate">
                                {e.name} {isMe && <span className="chip chip-cyan !py-0.5 !px-1.5 !text-[9px] ml-1.5">You</span>}
                              </div>
                              <div className="text-xs text-orbit-muted md:hidden">{e.chapter}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-orbit-muted hidden md:table-cell">{e.chapter}</td>
                        <td className="px-3 py-3.5">
                          <span className="chip chip-accent !py-0.5 !px-2 !text-[11px]">Lvl {e.level}</span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="font-display text-lg tracking-tight text-white">
                            {e.points.toLocaleString()}
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs text-orbit-muted">
              <span>Showing top 15 of {sorted.length}</span>
              <button className="inline-flex items-center gap-1 text-orbit-neon hover:text-white transition">
                View full table <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        <aside className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="glass p-5 relative overflow-hidden ring-gradient"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-grad-cyan opacity-25 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="chip chip-amber !py-0.5 !px-2 !text-[10px]">
                  <Flame className="h-3 w-3" /> Weekly challenge
                </span>
                <span className="chip !py-0.5 !px-2 !text-[10px]">
                  <Clock className="h-3 w-3" /> {daysLeft}d left
                </span>
              </div>
              <h4 className="font-display text-xl text-white leading-tight mb-1">
                {weeklyChallenge.title}
              </h4>
              <p className="text-sm text-orbit-muted mb-4 leading-relaxed">
                {weeklyChallenge.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {weeklyChallenge.skills.map((s) => (
                  <span key={s} className="chip !py-0.5 !px-2 !text-[11px]">{s}</span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="text-[10px] uppercase tracking-wider text-orbit-muted">Pool</div>
                  <div className="mt-1 font-display text-xl text-white">
                    <span className="text-orbit-amber">{weeklyChallenge.points}</span>
                    <span className="text-xs text-orbit-muted ml-1">pts</span>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="text-[10px] uppercase tracking-wider text-orbit-muted">
                    <Users className="h-3 w-3 inline mr-1" />
                    Participants
                  </div>
                  <div className="mt-1 font-display text-xl text-white">{weeklyChallenge.participants}</div>
                </div>
              </div>
              <MatchBadge score={92} />
              <button className="w-full btn-primary !py-2.5 mt-3">
                <Zap className="h-4 w-4" /> Join challenge
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="glass p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <SectionTitle title="Top chapters" hint="By active members" />
              <Trophy className="h-4 w-4 text-orbit-amber" />
            </div>
            <div className="space-y-3.5">
              {chapters.map((c, i) => {
                const pct = Math.round((c.active / maxChapter) * 100);
                return (
                  <div key={c.chapter}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-semibold text-orbit-muted">
                          {i + 1}
                        </span>
                        <span className="text-white/90 font-medium">{c.chapter}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-orbit-muted">
                        <span>{c.active.toLocaleString()}</span>
                        <span className="chip chip-emerald !py-0.5 !px-1.5 !text-[9px]">+{c.growth}%</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.25 + i * 0.08 }}
                        className="h-full rounded-full bg-grad-primary"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.3 }}
            className="glass p-5 relative overflow-hidden"
          >
            <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-grad-violet opacity-20 blur-3xl" />
            <div className="relative">
              <div className="text-[11px] uppercase tracking-[0.2em] text-orbit-neon/80 mb-3">
                <Target className="h-3 w-3 inline mr-1.5" />
                Your position
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Avatar src={user.avatar} name={user.name} size={52} ring />
                <div>
                  <div className="font-display text-white text-lg leading-tight">{user.name}</div>
                  <div className="text-xs text-orbit-muted">{user.chapter} · Lvl {user.level}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-orbit-muted">Rank</div>
                  <div className="mt-1 font-display text-2xl text-white">#{myRank.rank}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-orbit-muted">Points</div>
                  <div className="mt-1 font-display text-2xl text-white">{myRank.points.toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 text-xs mb-4">
                <div>
                  <span className="text-orbit-muted">Top </span>
                  <span className="text-white font-semibold">
                    {Math.round((myRank.rank / Math.max(1, sorted.length)) * 100)}%
                  </span>
                  <span className="text-orbit-muted"> of members</span>
                </div>
                <span className="chip chip-emerald !py-0.5 !px-2">
                  <TrendingUp className="h-3 w-3" /> Next at {(myRank.points + 420).toLocaleString()}
                </span>
              </div>
              <button className="w-full btn-ghost !py-2.5">
                View full skill profile <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </aside>
      </div>
    </div>
  );
}
