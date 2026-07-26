import { useState } from "react";
import { PageHeader, Avatar, SectionTitle, MatchBadge, Sparkline } from "@/components/ui";
import { projects } from "@/data/seed";
import type { Project, ProjectKind } from "@/types";
import {
  Star,
  Users,
  GitBranch,
  Compass,
  Code2,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const skillLevels = ["All", "beginner", "intermediate", "advanced"] as const;
const kinds: (ProjectKind | "All")[] = ["All", "open-source", "community", "startup", "research"];
const languages = ["All", "TypeScript", "Python", "Rust", "Go", "React"];

const kindBadge: Record<ProjectKind, string> = {
  "open-source": "chip-cyan",
  community: "chip-emerald",
  startup: "chip-amber",
  research: "chip-rose",
};

const levelChip: Record<Project["skillLevel"], string> = {
  beginner: "chip-accent",
  intermediate: "chip-cyan",
  advanced: "chip-amber",
};

export default function Projects() {
  const [level, setLevel] = useState<typeof skillLevels[number]>("All");
  const [kind, setKind] = useState<typeof kinds[number]>("All");
  const [lang, setLang] = useState<string>("All");

  const list = projects.filter((p) => {
    if (level !== "All" && p.skillLevel !== level) return false;
    if (kind !== "All" && p.kind !== kind) return false;
    if (lang !== "All" && !p.languages.some((l) => l.toLowerCase().includes(lang.toLowerCase()))) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Project Discovery"
        title="Project Discovery"
        subtitle="AI-matched open-source, startup, community and research projects aligned to your skill level and trajectory."
        actions={
          <button className="btn-primary">
            <Compass className="h-4 w-4" /> Get weekly picks
          </button>
        }
      />

      <div className="glass p-4 flex flex-col md:flex-row items-start md:items-center gap-4 flex-wrap">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs uppercase tracking-wider text-orbit-muted self-center mr-1 font-semibold">
            <Layers className="h-3 w-3 inline mr-1" /> Skill level
          </span>
          {skillLevels.map((s) => (
            <button
              key={s}
              onClick={() => setLevel(s)}
              className={cn(
                "chip capitalize !py-1 transition-all",
                level === s && s !== "All" && levelChip[s as Project["skillLevel"]],
                level === s && s === "All" && "chip-accent"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="hidden md:block w-px h-6 bg-white/10" />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs uppercase tracking-wider text-orbit-muted self-center mr-1 font-semibold">
            <Code2 className="h-3 w-3 inline mr-1" /> Kind
          </span>
          {kinds.map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={cn(
                "chip capitalize !py-1 transition-all",
                kind === k && k !== "All" && kindBadge[k as ProjectKind],
                kind === k && k === "All" && "chip-accent"
              )}
            >
              {k.replace("-", " ")}
            </button>
          ))}
        </div>
        <div className="hidden md:block w-px h-6 bg-white/10" />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs uppercase tracking-wider text-orbit-muted self-center mr-1 font-semibold">
            <GitBranch className="h-3 w-3 inline mr-1" /> Language
          </span>
          {languages.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={cn(
                "chip !py-1 transition-all",
                lang === l && (l === "All" ? "chip-accent" : "chip-cyan")
              )}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex-1 md:hidden" />
        <div className="flex items-center gap-2 text-xs">
          <span className="text-orbit-muted">{list.length} projects</span>
        </div>
      </div>

      <SectionTitle title={`${list.length} matched projects`} hint="Sorted by AI compatibility" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
            className="glass glass-hover p-5 relative overflow-hidden flex flex-col group"
          >
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-orbit-cyan/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-start justify-between gap-3 relative">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={cn("chip !py-0.5 !text-[11px] capitalize", kindBadge[p.kind])}>
                    {p.kind.replace("-", " ")}
                  </span>
                  <span className={cn("chip !py-0.5 !text-[11px] capitalize", levelChip[p.skillLevel])}>
                    {p.skillLevel}
                  </span>
                </div>
                <h3 className="font-display text-xl text-white truncate">{p.title}</h3>
                <div className="mt-1 flex items-center gap-2 text-xs text-orbit-muted">
                  <Avatar src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${p.owner}`} name={p.owner} size={20} />
                  <span className="truncate">by {p.owner}</span>
                </div>
              </div>
              <MatchBadge score={p.aiMatchScore} />
            </div>

            <p className="mt-3 text-sm text-orbit-text/80 line-clamp-2">{p.description}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.languages.map((l) => (
                <span key={l} className="chip chip-cyan !py-0.5 !text-[11px]">{l}</span>
              ))}
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {p.topics.map((t) => (
                <span key={t} className="chip !py-0.5 !text-[11px]">#{t}</span>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 items-center">
              <div className="flex items-center gap-1.5 text-xs text-orbit-muted">
                <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400/20" />
                <span className="font-mono font-semibold text-white">{p.stars.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-orbit-muted">
                <Users className="h-3.5 w-3.5 text-orbit-violet" />
                <span className="font-mono font-semibold text-white">{p.contributors}</span>
              </div>
              <div className="flex justify-end">
                <Sparkline data={p.activitySparkline} color="#22D3EE" height={30} width={80} />
              </div>
            </div>

            <div className="mt-4 -mx-5 px-5 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-wider text-orbit-muted">
                14-day activity
              </div>
              <button className="btn-primary !py-2 !px-4 !text-sm">
                Contribute
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
