import { motion } from "framer-motion";
import {
  Trophy,
  Zap,
  Flame,
  Award,
  Calendar,
  FolderGit2,
  Target,
  CheckCircle2,
  CircleDot,
  Lock,
  ArrowRight,
  Rocket,
  Code,
  Star,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import {
  PageHeader,
  KpiCard,
  SectionTitle,
  Avatar,
  StatPill,
  Dot,
  MatchBadge,
  Sparkline,
} from "@/components/ui";
import { users, roadmap, events, projects, challenges } from "@/data/seed";
import { useSession } from "@/store";

export default function Member() {
  const me = users.find((u) => u.role === "member") || users[5];
  const session = useSession();
  const radarData = me.skills.slice(0, 6).map((s) => ({
    skill: s.name,
    score: s.score,
    max: 100,
  }));

  const statusStyles = {
    done: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
    "in-progress": "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
    upcoming: "bg-violet-500/20 text-violet-300 border-violet-400/30",
    locked: "bg-white/5 text-white/40 border-white/10",
  };

  const statusIcon = {
    done: CheckCircle2,
    "in-progress": CircleDot,
    upcoming: Target,
    locked: Lock,
  };

  return (
    <div className="space-y-8 relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute -top-6 -right-4 chip chip-accent animate-float-slow hidden lg:flex"
      >
        <Rocket className="h-3 w-3" /> 4 challenges active
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="absolute top-20 left-2 chip chip-cyan animate-float-slow hidden lg:flex"
        style={{ animationDelay: "0.8s" }}
      >
        <Code className="h-3 w-3" /> PR merged!
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-40 right-16 chip chip-emerald animate-float-slow hidden lg:flex"
        style={{ animationDelay: "1.4s" }}
      >
        <Star className="h-3 w-3" /> Mentor match 92%
      </motion.div>

      <PageHeader
        title="Your Orbit"
        subtitle={`Welcome back, ${me.name.split(" ")[0]} · ${me.chapter} · ${me.experience}`}
        actions={
          <div className="flex items-center gap-3">
            <Avatar src={me.avatar} name={me.name} size={40} ring />
            <button className="btn-ghost">
              <Target className="h-4 w-4" /> View Roadmap
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Level" value={`L${session.user.level || me.level}`} delta={{ value: "+1,240 XP to L12", positive: true }} icon={Trophy} accent="primary" />
        <KpiCard label="Points" value={(session.user.points || me.points).toLocaleString()} delta={{ value: "+420 this wk", positive: true }} icon={Zap} accent="cyan" />
        <KpiCard label="Weekly Streak" value="14 days" delta={{ value: "🔥 +7", positive: true }} icon={Flame} accent="amber" />
        <KpiCard label="Badges Earned" value={me.badges.length} delta={{ value: "2 new", positive: true }} icon={Award} accent="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-4 glass p-5"
        >
          <SectionTitle title="Skill Radar" hint={`${me.skills.length} tracked skills`} />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="80%">
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "#8D92C7", fontSize: 11 }} />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: "#8D92C7", fontSize: 9 }}
                  axisLine={false}
                />
                <defs>
                  <linearGradient id="radarFill" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#5B5CFF" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  fill="url(#radarFill)"
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="divider my-4" />
          <div>
            <h4 className="text-sm font-medium text-white mb-3">Badges</h4>
            <div className="flex flex-wrap gap-2">
              {me.badges.slice(0, 6).map((b) => (
                <div
                  key={b.id}
                  title={`${b.name} · ${b.description}`}
                  className="h-11 w-11 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center glass-hover cursor-help"
                >
                  <Award className="h-5 w-5 text-orbit-neon" />
                </div>
              ))}
              <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs text-orbit-muted font-mono">
                +{Math.max(0, me.badges.length - 6)}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="lg:col-span-5 glass p-5"
        >
          <SectionTitle
            title="Your Roadmap"
            hint={roadmap.title}
            action={<span className="chip chip-accent text-[10px]">AI curated</span>}
          />
          <div className="relative">
            <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-orbit-cyan via-orbit-indigo to-orbit-violet/30" />
            <div className="space-y-4">
              {roadmap.milestones.map((m, i) => {
                const Icon = statusIcon[m.status];
                const isLast = i === roadmap.milestones.length - 1;
                return (
                  <div key={m.id} className="flex gap-4">
                    <div
                      className={`relative z-10 h-12 w-12 shrink-0 rounded-xl border flex items-center justify-center ${statusStyles[m.status]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className={`flex-1 glass-hover p-4 rounded-xl border border-white/5 ${m.status === "locked" ? "opacity-60" : ""}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-white font-medium">{m.title}</h4>
                            <span className={`chip text-[10px] ${statusStyles[m.status].split(" ")[0]} ${statusStyles[m.status].split(" ")[1]} ${statusStyles[m.status].split(" ")[2]}`}>
                              {m.status}
                            </span>
                          </div>
                          <p className="text-sm text-orbit-muted mt-1">{m.description}</p>
                        </div>
                        {!isLast && <ArrowRight className="h-4 w-4 text-orbit-muted shrink-0 mt-1" />}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {m.skills.map((s) => (
                          <span key={s} className="chip chip-cyan text-[10px]">{s}</span>
                        ))}
                      </div>
                      {m.status !== "locked" && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-[11px] text-orbit-muted mb-1">
                            <span>Due {new Date(m.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                            <span className="font-mono text-white/80">
                              {m.status === "done" ? "100%" : m.status === "in-progress" ? "62%" : "0%"}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-grad-primary"
                              style={{ width: m.status === "done" ? "100%" : m.status === "in-progress" ? "62%" : "0%" }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3 space-y-4"
        >
          <div className="glass p-5">
            <SectionTitle title="Upcoming Events" hint="AI matched · top 3" />
            <div className="space-y-3">
              {events.slice(0, 3).map((e) => (
                <div key={e.id} className="glass-hover p-3 rounded-xl border border-white/5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-white truncate">{e.title}</h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Calendar className="h-3 w-3 text-orbit-muted" />
                        <span className="text-[11px] text-orbit-muted">
                          {new Date(e.startAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                      </div>
                    </div>
                    <MatchBadge score={e.aiMatchScore} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="AI Project Picks" hint="Top 3 for your stack" />
            <div className="space-y-3">
              {projects.slice(0, 3).map((p) => (
                <div key={p.id} className="glass-hover p-3 rounded-xl border border-white/5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <FolderGit2 className="h-3.5 w-3.5 text-orbit-cyan shrink-0" />
                        <h4 className="text-sm font-medium text-white truncate">{p.title}</h4>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-orbit-muted">
                        <span>★ {p.stars}</span>
                        <span>{p.contributors} contrib</span>
                        <div className="flex items-center gap-0.5 ml-auto">
                          <Dot tone="emerald" />
                          <span>active</span>
                        </div>
                      </div>
                      <div className="mt-2 -mx-1">
                        <Sparkline data={p.activitySparkline} color="#22D3EE" height={24} width={120} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Weekly Challenge" />
            <div className="ring-gradient rounded-xl overflow-hidden">
              <div className="p-4 bg-mesh-1 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="chip chip-rose text-[10px]">⚡ Live</span>
                  <StatPill label="Prize" value={`${challenges[0].points} pts`} tone="amber" />
                </div>
                <h4 className="text-white font-display text-lg mt-2">{challenges[0].title}</h4>
                <p className="text-xs text-orbit-muted mt-1 line-clamp-2">{challenges[0].description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {challenges[0].skills.map((s) => (
                    <span key={s} className="chip chip-cyan text-[10px]">{s}</span>
                  ))}
                </div>
                <div className="divider my-3" />
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Avatar key={i} src={users[i + 3].avatar} name={users[i + 3].name} size={24} />
                    ))}
                  </div>
                  <div className="text-[11px] text-orbit-muted">
                    +{challenges[0].participants} participating
                  </div>
                </div>
                <button className="btn-primary w-full mt-4 text-sm py-2">
                  Join Challenge <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
