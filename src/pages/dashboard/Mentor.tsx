import { motion } from "framer-motion";
import {
  GraduationCap,
  CalendarClock,
  Star,
  Clock,
  Users,
  Video,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  PageHeader,
  KpiCard,
  SectionTitle,
  Avatar,
  StatPill,
  Dot,
} from "@/components/ui";
import { users, mentorMatches } from "@/data/seed";

export default function Mentor() {
  const mentees = users.filter((u) => u.role === "member").slice(0, 6);
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });
  const slots = [
    { day: 0, hour: 9, label: "Intro · Maya R." },
    { day: 0, hour: 14, label: "Check-in · Lucas" },
    { day: 2, hour: 10, label: "Career review" },
    { day: 2, hour: 15, label: "Code review" },
    { day: 4, hour: 11, label: "Team sync" },
  ];
  const ratingDist = [
    { name: "5★", value: 124, color: "#22D3EE" },
    { name: "4★", value: 52, color: "#8B5CF6" },
    { name: "3★", value: 11, color: "#5B5CFF" },
    { name: "2★", value: 3, color: "#F472B6" },
    { name: "1★", value: 1, color: "#FB7185" },
  ];
  const sessions = [
    { time: "09:00", title: "Intro call with Maya Rodriguez", type: "intro", mentee: mentees[0] },
    { time: "10:30", title: "Project milestone review", type: "review", mentee: mentees[1] },
    { time: "13:00", title: "RAG architecture deep dive", type: "session", mentee: mentees[2] },
    { time: "15:30", title: "Resume + career feedback", type: "career", mentee: mentees[3] },
    { time: "17:00", title: "Weekly mentor sync (group)", type: "group" },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Mentor Dashboard"
        subtitle="Guiding builders · 1-on-1 impact at scale"
        actions={
          <button className="btn-primary">
            <CalendarClock className="h-4 w-4" /> Open Calendar
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Mentees Active" value="24" delta={{ value: "+3 this wk", positive: true }} icon={Users} accent="primary" />
        <KpiCard label="Sessions This Week" value="18" delta={{ value: "2 more", positive: true }} icon={Video} accent="cyan" />
        <KpiCard label="Rating" value="4.9 / 5" delta={{ value: "top 5%", positive: true }} icon={Star} accent="emerald" />
        <KpiCard label="Avg Response Time" value="2.1h" delta={{ value: "-30m", positive: true }} icon={Clock} accent="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-5"
        >
          <SectionTitle title="Matched Mentees" hint={`${mentees.length} active · skill overlap`} />
          <div className="space-y-3 max-h-[620px] overflow-y-auto scrollbar-thin pr-1">
            {mentees.map((m, i) => {
              const match = mentorMatches[i % mentorMatches.length];
              const progress = 40 + Math.floor(Math.random() * 50);
              return (
                <div key={m.id} className="glass-hover p-4 rounded-xl border border-white/10">
                  <div className="flex items-start gap-3">
                    <Avatar src={m.avatar} name={m.name} size={44} ring />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-white font-medium truncate">{m.name}</h4>
                        <StatPill label="Fit" value={`${match.matchScore}%`} tone="cyan" />
                      </div>
                      <p className="text-xs text-orbit-muted mt-0.5">
                        L{m.level} · {m.chapter} · {m.experience}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {match.skillOverlap.slice(0, 3).map((s) => (
                          <span key={s} className="chip chip-accent text-[10px]">{s}</span>
                        ))}
                      </div>
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] text-orbit-muted mb-1">
                          <span>Mentorship progress</span>
                          <span className="font-mono text-white/80">{progress}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-grad-primary"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass p-5"
        >
          <SectionTitle title="Availability" hint="7-day outlook · click slots" />
          <div className="grid grid-cols-7 gap-1.5 text-center mb-4">
            {days.map((d, i) => (
              <div key={i} className="space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-orbit-muted">
                  {d.toLocaleDateString("en-US", { weekday: "short" })}
                </div>
                <div className={`text-sm font-display ${i === 0 ? "text-orbit-neon" : "text-white"}`}>
                  {d.getDate()}
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((_, di) => (
              <div key={di} className="space-y-1.5">
                {Array.from({ length: 6 }).map((_, hi) => {
                  const hour = 9 + hi;
                  const slot = slots.find((s) => s.day === di && s.hour === hour);
                  return (
                    <div
                      key={hi}
                      className={`h-8 rounded-md flex items-center justify-center text-[10px] cursor-pointer transition-all ${
                        slot
                          ? "bg-grad-primary text-white font-medium"
                          : hi === 0 || hi === 3
                          ? "bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25"
                          : "bg-white/5 border border-white/5 hover:border-white/15 text-white/40"
                      }`}
                      title={slot ? slot.label : `${hour}:00 — Available`}
                    >
                      {slot ? (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      ) : (
                        ""
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="divider my-5" />
          <div>
            <h4 className="text-sm font-medium text-white mb-3">Today's Sessions</h4>
            <div className="space-y-2">
              {sessions.slice(0, 4).map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg border border-white/5">
                  <div className="shrink-0 w-14 text-right">
                    <div className="text-xs font-mono text-orbit-neon">{s.time}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white truncate">{s.title}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Dot tone={s.type === "group" ? "violet" : "cyan"} />
                      <span className="text-[11px] text-orbit-muted capitalize">{s.type}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-orbit-muted shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="glass p-5">
            <SectionTitle title="Session Schedule" hint="Timeline · Today" />
            <div className="relative">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-orbit-cyan/60 to-transparent" />
              <div className="space-y-4">
                {sessions.map((s, i) => (
                  <div key={i} className="flex gap-3 pl-1">
                    <div className="relative z-10 mt-1 h-5 w-5 rounded-full bg-grad-primary/30 border border-white/15 flex items-center justify-center shrink-0">
                      <div className="h-1.5 w-1.5 rounded-full bg-orbit-neon" />
                    </div>
                    <div className="flex-1 p-3 rounded-xl border border-white/5 hover:border-white/15 transition-colors">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-orbit-cyan">{s.time}</span>
                        <span className="chip chip-accent text-[10px] capitalize">{s.type}</span>
                      </div>
                      <div className="text-sm text-white mt-1.5">{s.title}</div>
                      {s.mentee && (
                        <div className="flex items-center gap-2 mt-2">
                          <Avatar src={s.mentee.avatar} name={s.mentee.name} size={22} />
                          <span className="text-[11px] text-orbit-muted">{s.mentee.name}</span>
                          <MessageSquare className="h-3 w-3 text-orbit-muted ml-auto" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Ratings Distribution" hint={`${ratingDist.reduce((a, b) => a + b.value, 0)} reviews`} />
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ratingDist}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={82}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {ratingDist.map((e, i) => (
                      <Cell key={i} fill={e.color} stroke="rgba(5,6,15,0.9)" strokeWidth={2} />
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
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              {ratingDist.map((r) => (
                <div key={r.name} className="flex items-center gap-1.5 text-xs">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: r.color }} />
                  <span className="text-orbit-muted">{r.name}</span>
                  <span className="text-white font-mono">{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
