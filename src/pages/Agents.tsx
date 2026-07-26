import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Power,
  Sparkles,
  Clock3,
  Activity,
  Play,
  Pause,
} from "lucide-react";
import { PageHeader, SectionTitle, Dot, StatPill, Sparkline } from "@/components/ui";
import { agents as seedAgents } from "@/data/seed";
import type { AIAgent } from "@/types";

const iconMap: Record<string, React.ReactNode> = {
  sparkles: <Sparkles className="h-6 w-6" />,
  pulse: <Activity className="h-6 w-6" />,
  "users-round": <Bot className="h-6 w-6" />,
  handshake: <Bot className="h-6 w-6" />,
  bot: <Bot className="h-6 w-6" />,
  "calendar-range": <Clock3 className="h-6 w-6" />,
  "book-open": <Bot className="h-6 w-6" />,
  compass: <Bot className="h-6 w-6" />,
  "bar-chart": <Activity className="h-6 w-6" />,
  briefcase: <Bot className="h-6 w-6" />,
};

const statusDot: Record<AIAgent["status"], "emerald" | "violet" | "amber"> = {
  running: "emerald",
  idle: "violet",
  paused: "amber",
};

const makeSpark = () => Array.from({ length: 7 }, () => Math.floor(Math.random() * 80) + 10);

export default function Agents() {
  const [agents, setAgents] = useState(() =>
    seedAgents.map((a) => ({ ...a, spark: makeSpark() }))
  );
  const allActive = agents.every((a) => a.active);

  const toggleAll = () => {
    setAgents((prev) => prev.map((a) => ({ ...a, active: !allActive })));
  };

  const toggleOne = (id: string) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
    );
  };

  const running = agents.filter((a) => a.status === "running").length;
  const paused = agents.filter((a) => a.status === "paused").length;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Orchestration panel"
        title="AI Agents · Fleet of 10"
        subtitle="Autonomous workers powering every corner of the community OS"
        actions={
          <div className="flex items-center gap-3">
            <span className="chip chip-emerald">
              <Dot tone="emerald" pulse /> {running} running
            </span>
            {paused > 0 && (
              <span className="chip chip-amber">
                <Dot tone="amber" /> {paused} paused
              </span>
            )}
            <div className="flex items-center gap-3 pl-3 border-l border-white/10">
              <span className="text-sm text-orbit-muted">Toggle all</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={allActive}
                  onChange={toggleAll}
                />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-grad-primary" />
              </label>
            </div>
            <button className="btn-primary">
              <Power className="h-4 w-4" /> Restart Fleet
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass glass-hover p-5 relative overflow-hidden group"
          >
            <div
              className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${a.color} blur-3xl opacity-25 group-hover:opacity-40 transition-opacity`}
            />
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${a.color} flex items-center justify-center text-white shadow-glow`}
                >
                  {iconMap[a.icon] || <Bot className="h-6 w-6" />}
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={a.active}
                    onChange={() => toggleOne(a.id)}
                  />
                  <div className="w-10 h-5.5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-grad-primary" />
                </label>
              </div>

              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-display text-xl text-white tracking-tight">{a.name}</h3>
                <Dot tone={statusDot[a.status]} pulse={a.status === "running"} />
              </div>
              <p className="text-sm text-orbit-muted leading-relaxed mb-4 min-h-[48px]">
                {a.description}
              </p>

              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <StatPill
                  label="Status"
                  value={
                    <span className="flex items-center gap-1">
                      {a.status === "running" ? (
                        <Play className="h-3 w-3" />
                      ) : a.status === "paused" ? (
                        <Pause className="h-3 w-3" />
                      ) : null}
                      {a.status}
                    </span>
                  }
                  tone={a.status === "running" ? "emerald" : a.status === "paused" ? "amber" : "cyan"}
                />
                <StatPill label="Wk actions" value={a.weeklyActions} tone="accent" />
              </div>

              <div className="space-y-2 py-3 border-y border-white/10">
                <div className="flex items-start gap-2">
                  <Activity className="h-3.5 w-3.5 text-orbit-cyan mt-0.5 shrink-0" />
                  <p className="text-xs text-white/80 leading-snug">{a.lastAction}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock3 className="h-3.5 w-3.5 text-orbit-violet shrink-0" />
                  <span className="text-xs text-orbit-muted font-mono">{a.lastRunAt}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] uppercase tracking-wider text-orbit-muted">
                    7-day activity
                  </span>
                  <span className="text-[11px] font-mono text-white/70">
                    {a.spark.reduce((a, b) => a + b, 0)} ops
                  </span>
                </div>
                <div className="flex items-end justify-between bg-white/[0.03] rounded-lg p-2 border border-white/5">
                  <Sparkline
                    data={a.spark}
                    color={
                      a.status === "running"
                        ? "#22D3EE"
                        : a.status === "paused"
                        ? "#FBBF24"
                        : "#8B5CF6"
                    }
                    height={36}
                    width={220}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
