import { motion } from "framer-motion";
import {
  CalendarRange,
  Layers,
  Download,
  Users,
  UserCheck,
  Award,
  Heart,
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Legend,
  ZAxis,
} from "recharts";
import {
  PageHeader,
  KpiCard,
  SectionTitle,
  StatPill,
  MatchBadge,
} from "@/components/ui";
import {
  managerKPIs,
  skillPool,
  users,
  mentorMatches,
  hackathonTeams,
  chapterGrowth,
} from "@/data/seed";

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const monthly = months.map((m, i) => ({
  month: m,
  active: Math.round(1800 + i * 110 + Math.sin(i * 0.7) * 120 + Math.random() * 80),
  inactive: Math.round(600 + i * 30 + Math.cos(i * 0.5) * 90 + Math.random() * 50),
}));

const pieColors = ["#5B5CFF", "#8B5CF6", "#22D3EE", "#34D399", "#FBBF24", "#FB7185", "#F472B6"];
const skillDist = (() => {
  const byCat: Record<string, number> = {};
  skillPool.forEach((s) => {
    byCat[s.category] = (byCat[s.category] || 0) + s.score;
  });
  return Object.entries(byCat).map(([name, value]) => ({ name, value }));
})();

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["09", "12", "15", "18", "21"];
const heat = days.map((_, di) =>
  hours.map((_, hi) => {
    const base = 0.25 + Math.sin(di * 0.5) * 0.2 + Math.cos(hi * 0.7) * 0.15;
    return Math.max(0, Math.min(1, base + (Math.random() - 0.4) * 0.35));
  })
);

const mentorRating = mentorMatches.map((m) => ({
  name: m.mentor.name.split(" ")[0],
  rating: Math.round(m.rating * 10) / 10,
  sessions: m.reviewCount,
  full: m.mentor.name,
}));

const scatterData = hackathonTeams.map((t) => ({
  name: t.name,
  x: t.matchScore,
  y: Math.round(95 + (Math.random() - 0.3) * 12),
  z: t.skillCoverage.length * 25,
}));

export default function Analytics() {
  const kpis = [
    {
      label: "Total Members",
      value: managerKPIs.totalMembers.toLocaleString(),
      delta: { value: `+${chapterGrowth.reduce((a, b) => a + b.growth, 0).toFixed(0)} total`, positive: true },
      icon: Users,
      accent: "primary" as const,
    },
    {
      label: "Engagement Rate",
      value: `${managerKPIs.weeklyEngagement}%`,
      delta: { value: "+3.1% WoW", positive: true },
      icon: Heart,
      accent: "rose" as const,
    },
    {
      label: "Match Success",
      value: `${managerKPIs.mentorMatchRate}%`,
      delta: { value: "+4.2 pts", positive: true },
      icon: Award,
      accent: "cyan" as const,
    },
    {
      label: "Active Now",
      value: managerKPIs.activeMembers.toLocaleString(),
      delta: { value: `${Math.round((managerKPIs.activeMembers / managerKPIs.totalMembers) * 100)}% of base`, positive: true },
      icon: UserCheck,
      accent: "emerald" as const,
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Community Analytics"
        subtitle="Deep signals across chapters, cohorts, and engagement dimensions"
        actions={
          <>
            <button className="btn-ghost">
              <CalendarRange className="h-4 w-4" /> Last 12 months
            </button>
            <button className="btn-ghost">
              <Layers className="h-4 w-4" /> All chapters
            </button>
            <button className="btn-primary">
              <Download className="h-4 w-4" /> Export
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KpiCard key={i} {...k} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-5"
        >
          <SectionTitle
            title="Monthly Active vs Inactive"
            hint="12-month rolling window"
            action={<StatPill label="Avg retention" value="68%" tone="emerald" />}
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly}>
                <defs>
                  <linearGradient id="lineAct" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#5B5CFF" />
                  </linearGradient>
                  <linearGradient id="lineIna" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#8D92C7" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#8D92C7" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,11,30,0.95)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    color: "#fff",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: "#8D92C7" }} />
                <Line type="monotone" dataKey="active" stroke="url(#lineAct)" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="inactive" stroke="url(#lineIna)" strokeWidth={2.5} dot={false} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass p-5"
        >
          <SectionTitle
            title="Skill Distribution"
            hint="Aggregate score by category"
            action={<StatPill label="Categories" value={skillDist.length} tone="accent" />}
          />
          <div className="flex items-center gap-4 h-72">
            <div className="flex-1 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={skillDist}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {skillDist.map((_, i) => (
                      <Cell key={i} fill={pieColors[i % pieColors.length]} stroke="rgba(5,6,15,0.9)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(10,11,30,0.95)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 12,
                      color: "#fff",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-36 space-y-2">
              {skillDist.map((s, i) => (
                <div key={s.name} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm shrink-0"
                    style={{ background: pieColors[i % pieColors.length] }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs capitalize text-white truncate">{s.name}</div>
                    <div className="text-[10px] text-orbit-muted font-mono">{s.value} pts</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-5"
        >
          <SectionTitle
            title="Weekly Engagement by Day × Hour"
            hint="Color-scaled activity heatmap"
            action={<StatPill label="Peak" value="Fri 18:00" tone="cyan" />}
          />
          <div className="h-72 flex flex-col">
            <div className="grid grid-cols-[auto_repeat(5,1fr)] gap-1.5 mb-2">
              <div />
              {hours.map((h) => (
                <div key={h} className="text-center text-[10px] uppercase tracking-wider text-orbit-muted">
                  {h}h
                </div>
              ))}
            </div>
            <div className="flex-1 grid grid-cols-[auto_repeat(5,1fr)] gap-1.5 auto-rows-fr">
              {days.map((d, di) => (
                <>
                  <div key={`l-${d}`} className="flex items-center text-[11px] text-orbit-muted pr-2">
                    {d}
                  </div>
                  {heat[di].map((v, hi) => {
                    const bg =
                      v < 0.2
                        ? "rgba(255,255,255,0.03)"
                        : v < 0.4
                        ? "rgba(91,92,255,0.18)"
                        : v < 0.6
                        ? "rgba(139,92,246,0.35)"
                        : v < 0.8
                        ? "rgba(34,211,238,0.55)"
                        : "rgba(0,245,255,0.85)";
                    return (
                      <div
                        key={`${di}-${hi}`}
                        className="rounded-md transition-all hover:ring-1 hover:ring-orbit-neon/50 cursor-pointer"
                        style={{ background: bg }}
                        title={`${d} ${hours[hi]}:00 — ${Math.round(v * 100)}% activity`}
                      />
                    );
                  })}
                </>
              ))}
            </div>
            <div className="flex items-center justify-end gap-2 mt-4 text-[10px] text-orbit-muted">
              <span>Low</span>
              <div className="h-2 w-32 rounded-full bg-gradient-to-r from-white/5 via-orbit-indigo/40 to-orbit-neon/80" />
              <span>High</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass p-5"
        >
          <SectionTitle
            title="Mentor Effectiveness"
            hint="Rating × number of review sessions"
            action={<StatPill label="Avg rating" value="4.7" tone="emerald" />}
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mentorRating}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#8D92C7" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[4, 5]} stroke="#8D92C7" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,11,30,0.95)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    color: "#fff",
                  }}
                />
                <defs>
                  <linearGradient id="barRating" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#5B5CFF" />
                  </linearGradient>
                </defs>
                <Bar dataKey="rating" fill="url(#barRating)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3 glass p-5"
        >
          <SectionTitle
            title="Hackathon Team Success"
            hint="Match score vs. success rate · bubble = skill coverage"
          />
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="Match Score"
                  stroke="#8D92C7"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[70, 100]}
                  label={{ value: "Match Score %", position: "insideBottom", offset: -10, fill: "#8D92C7", fontSize: 11 }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Success Rate"
                  stroke="#8D92C7"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[85, 110]}
                  label={{ value: "Success %", angle: -90, position: "insideLeft", fill: "#8D92C7", fontSize: 11 }}
                />
                <ZAxis type="number" dataKey="z" range={[40, 300]} />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{
                    background: "rgba(10,11,30,0.95)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    color: "#fff",
                  }}
                  formatter={(value: number, name: string) => [
                    `${value}${name.includes("Score") || name.includes("Success") ? "%" : ""}`,
                    name,
                  ]}
                />
                <defs>
                  <linearGradient id="scatterFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.75} />
                  </linearGradient>
                </defs>
                <Scatter
                  name="Teams"
                  data={scatterData}
                  fill="url(#scatterFill)"
                  stroke="#fff"
                  strokeWidth={1.5}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="lg:col-span-2 glass p-5"
        >
          <SectionTitle
            title="Top Teams"
            hint="Ranked by AI match quality"
          />
          <div className="space-y-3">
            {hackathonTeams
              .sort((a, b) => b.matchScore - a.matchScore)
              .slice(0, 5)
              .map((t, i) => (
                <div
                  key={t.id}
                  className="glass-hover p-3 rounded-xl border border-white/10 flex items-center gap-3"
                >
                  <div className="font-display text-xl text-orbit-muted w-6 text-center">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-white font-medium truncate">{t.name}</h4>
                      <MatchBadge score={t.matchScore} />
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex -space-x-1.5">
                        {t.members.slice(0, 4).map((m) => (
                          <div
                            key={m.id}
                            className="h-6 w-6 rounded-full border-2 border-orbit-panel overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, ${["#5B5CFF","#8B5CF6","#22D3EE","#34D399","#FBBF24"]}[i % 5], ${["#22D3EE","#F472B6","#5B5CFF","#8B5CF6","#FB7185"]}[i % 5])`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-orbit-muted">
                        {t.members.length} members · TZ span {t.timezoneSpan}h
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          <div className="divider my-5" />
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="font-display text-2xl text-gradient">{users.length}</div>
              <div className="text-[10px] uppercase tracking-wider text-orbit-muted">Builders</div>
            </div>
            <div>
              <div className="font-display text-2xl text-gradient-cyan">{hackathonTeams.length}</div>
              <div className="text-[10px] uppercase tracking-wider text-orbit-muted">Teams</div>
            </div>
            <div>
              <div className="font-display text-2xl text-gradient">
                {Math.round(
                  hackathonTeams.reduce((a, b) => a + b.matchScore, 0) / hackathonTeams.length
                )}%
              </div>
              <div className="text-[10px] uppercase tracking-wider text-orbit-muted">Avg fit</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
