import { motion } from "framer-motion";
import {
  Users,
  UserCheck,
  Activity,
  TrendingUp,
  FileDown,
  Sparkles,
  Calendar,
  ChevronRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  PageHeader,
  KpiCard,
  SectionTitle,
  Dot,
  Avatar,
  StatPill,
} from "@/components/ui";
import {
  managerKPIs,
  agents,
  chapterGrowth,
  engagementPredictions,
  events,
} from "@/data/seed";

export default function Manager() {
  const kpis = [
    {
      label: "Total Members",
      value: managerKPIs.totalMembers.toLocaleString(),
      delta: { value: "+8.2% MoM", positive: true },
      icon: Users,
      accent: "primary" as const,
    },
    {
      label: "Active Members",
      value: managerKPIs.activeMembers.toLocaleString(),
      delta: { value: "+12.4%", positive: true },
      icon: UserCheck,
      accent: "cyan" as const,
    },
    {
      label: "Weekly Engagement",
      value: `${managerKPIs.weeklyEngagement}%`,
      delta: { value: "+3.1 pts", positive: true },
      icon: Activity,
      accent: "emerald" as const,
    },
    {
      label: "Chapter Growth",
      value: `${managerKPIs.chapterGrowthMoM}%`,
      delta: { value: "+2.8 MoM", positive: true },
      icon: TrendingUp,
      accent: "amber" as const,
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Command Center"
        subtitle="Community OS · AI-driven overview"
        actions={
          <>
            <button className="btn-ghost">
              <FileDown className="h-4 w-4" /> Export PDF
            </button>
            <button className="btn-primary">
              <Sparkles className="h-4 w-4" /> Run AI Weekly Digest
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KpiCard key={i} {...k} />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-12 lg:col-span-8 glass p-5"
        >
          <SectionTitle title="Monthly Growth Trajectory" hint="kpiTrend · 12 months" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={managerKPIs.kpiTrend}>
                <defs>
                  <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.55} />
                    <stop offset="55%" stopColor="#5B5CFF" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="label" stroke="#8D92C7" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#8D92C7" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,11,30,0.95)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="url(#strokeMg)"
                  strokeWidth={2.5}
                  fill="url(#mg)"
                />
                <defs>
                  <linearGradient id="strokeMg" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#5B5CFF" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="col-span-12 lg:col-span-4 glass p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-xl text-white tracking-tight">Agents Fleet</h3>
              <p className="text-sm text-orbit-muted mt-0.5">First 6 · click to toggle</p>
            </div>
            <span className="chip chip-cyan">6/10 running</span>
          </div>
          <div className="space-y-3">
            {agents.slice(0, 6).map((a) => (
              <div
                key={a.id}
                className="flex items-center gap-3 p-2.5 rounded-xl border border-white/5 hover:border-white/15 transition-colors"
              >
                <div
                  className={`h-9 w-9 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center text-white font-bold text-sm`}
                >
                  {a.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Dot
                      tone={
                        a.status === "running"
                          ? "emerald"
                          : a.status === "idle"
                          ? "violet"
                          : "amber"
                      }
                      pulse={a.status === "running"}
                    />
                    <span className="text-sm font-medium text-white truncate">{a.name}</span>
                  </div>
                  <div className="text-[11px] text-orbit-muted truncate">{a.lastAction}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={a.active} />
                  <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-grad-primary" />
                </label>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-5 glass p-5"
        >
          <SectionTitle title="Chapter Growth" hint="Members vs Active" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chapterGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="chapter" stroke="#8D92C7" fontSize={10} tickLine={false} axisLine={false} />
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
                <Bar dataKey="members" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="active" fill="#22D3EE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="col-span-12 lg:col-span-7 glass p-5"
        >
          <SectionTitle title="Engagement Risk Predictions" hint="AI flagged · suggested actions" />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-orbit-muted border-b border-white/10">
                  <th className="pb-3 font-medium">Member</th>
                  <th className="pb-3 font-medium">Risk</th>
                  <th className="pb-3 font-medium">Last Active</th>
                  <th className="pb-3 font-medium">Suggested Action</th>
                </tr>
              </thead>
              <tbody>
                {engagementPredictions.map((p) => (
                  <tr key={p.memberId} className="border-b border-white/5 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <Avatar src={p.avatar} name={p.memberName} size={32} />
                        <div>
                          <div className="text-white font-medium">{p.memberName}</div>
                          <div className="text-[11px] text-orbit-muted">{p.chapter}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              p.riskScore >= 80
                                ? "bg-rose-500"
                                : p.riskScore >= 65
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                            }`}
                            style={{ width: `${p.riskScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-white/80">{p.riskScore}%</span>
                      </div>
                    </td>
                    <td className="py-3 text-orbit-muted">{p.lastActive}</td>
                    <td className="py-3">
                      <span className="chip chip-accent text-[11px]">{p.suggestedAction}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-12 glass p-5"
        >
          <SectionTitle title="Upcoming Events" hint="events · top 5" />
          <div className="relative">
            <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-orbit-violet/60 via-orbit-indigo/40 to-transparent" />
            <div className="space-y-4">
              {events.slice(0, 5).map((e, i) => (
                <div key={e.id} className="flex items-start gap-4 pl-2">
                  <div className="relative z-10 mt-1 h-8 w-8 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0">
                    <Calendar className="h-4 w-4 text-orbit-neon" />
                  </div>
                  <div className="flex-1 glass-hover p-3 rounded-xl border border-white/5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-white font-medium">{e.title}</h4>
                          <span className="chip chip-cyan text-[10px]">{e.type}</span>
                        </div>
                        <div className="text-xs text-orbit-muted mt-1">
                          {new Date(e.startAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}{" "}
                          · {e.location} · {e.rsvpCount} RSVP
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <StatPill label="Host" value={e.host} tone="accent" />
                        <ChevronRight className="h-4 w-4 text-orbit-muted" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
