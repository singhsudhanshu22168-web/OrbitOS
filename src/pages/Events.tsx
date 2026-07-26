import { useState } from "react";
import { PageHeader, Avatar, SectionTitle, MatchBadge } from "@/components/ui";
import { events } from "@/data/seed";
import type { EventType, CommunityEvent } from "@/types";
import {
  Search,
  Calendar,
  MapPin,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Users,
  Info,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const eventTypeChip: Record<EventType, string> = {
  hackathon: "chip-rose",
  workshop: "chip-cyan",
  meetup: "chip-emerald",
  webinar: "chip-amber",
  "open-source": "chip-accent",
};

const eventTypeList: (EventType | "All")[] = [
  "All",
  "hackathon",
  "workshop",
  "meetup",
  "webinar",
  "open-source",
];

function formatDates(s: string, e: string) {
  const sd = new Date(s);
  const ed = new Date(e);
  const sameMonth = sd.getMonth() === ed.getMonth();
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  return sameMonth
    ? `${sd.toLocaleDateString(undefined, { month: "short" })} ${sd.getDate()}–${ed.getDate()}`
    : `${fmt(sd)} → ${fmt(ed)}`;
}

export default function Events() {
  const [filter, setFilter] = useState<EventType | "All">("All");
  const [q, setQ] = useState("");
  const sorted = [...events].sort((a, b) => b.aiMatchScore - a.aiMatchScore);
  const aiTop = sorted.slice(0, 4);
  const list = events.filter(
    (e) => (filter === "All" || e.type === filter) && e.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Events Hub · Personalized"
        title="Events Hub · Personalized"
        subtitle="Hackathons, workshops, meetups and webinars — AI-ranked to your stack, timezone, and goals."
        actions={
          <button className="btn-primary">
            <Calendar className="h-4 w-4" /> Sync to calendar
          </button>
        }
      />

      <div className="glass p-4 flex flex-col md:flex-row items-start md:items-center gap-3 flex-wrap">
        <div className="relative flex-1 md:max-w-sm">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search events, hosts, topics…"
            className="w-full h-10 pl-9 pr-4 rounded-xl border border-white/10 bg-white/5 text-sm placeholder:text-orbit-muted focus:outline-none focus:border-orbit-violet/50"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {eventTypeList.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                "chip capitalize !py-1 transition-all",
                filter === t && t !== "All" && eventTypeChip[t as EventType],
                filter === t && t === "All" && "chip-accent"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex-1 md:hidden" />
        <div className="flex items-center gap-2">
          <span className="text-xs text-orbit-muted">{list.length} events</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-orbit-neon/80 mb-2">
              <Sparkles className="h-3 w-3" /> AI suggests
            </div>
            <SectionTitle title="Top picks for you" hint="Ranked by match score · updated hourly" />
          </div>
          <div className="flex gap-1.5">
            <button className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-orbit-muted hover:text-white transition">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-orbit-muted hover:text-white transition">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {aiTop.map((ev: CommunityEvent, i) => (
            <motion.div
              key={`ai-${ev.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="glass-strong ring-gradient glass-hover overflow-hidden group relative"
            >
              <div className="relative h-36 overflow-hidden">
                <img src={ev.image} alt={ev.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-orbit-panel via-transparent to-transparent" />
                <span className={cn("absolute top-3 left-3 chip !py-0.5 !text-[11px] capitalize", eventTypeChip[ev.type])}>
                  {ev.type}
                </span>
                <div className="absolute top-3 right-3">
                  <MatchBadge score={ev.aiMatchScore} />
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-display text-lg text-white line-clamp-1">{ev.title}</h4>
                <div className="mt-2 flex items-center gap-3 text-xs text-orbit-muted">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDates(ev.startAt, ev.endAt)}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1 text-xs text-orbit-muted truncate">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{ev.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <SectionTitle title="All events" hint={`${list.length} upcoming · ${filter === "All" ? "all types" : filter}`} />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map((ev, i) => (
          <motion.div
            key={ev.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
            className="glass glass-hover overflow-hidden flex flex-col"
          >
            <div className="relative h-44 overflow-hidden">
              <img src={ev.image} alt={ev.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-orbit-panel/90 via-orbit-panel/20 to-transparent" />
              <span className={cn("absolute top-3 left-3 chip !py-0.5 !text-[11px] capitalize", eventTypeChip[ev.type])}>
                {ev.type}
              </span>
              <div className="absolute top-3 right-3">
                <MatchBadge score={ev.aiMatchScore} />
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-display text-xl text-white line-clamp-2 drop-shadow-lg">{ev.title}</h3>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-3 text-sm text-orbit-muted">
                <Avatar src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${ev.host}`} name={ev.host} size={24} />
                <span className="truncate">{ev.host}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-orbit-muted">
                  <Calendar className="h-3.5 w-3.5 text-orbit-cyan" />
                  <span className="truncate">{formatDates(ev.startAt, ev.endAt)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-orbit-muted">
                  <MapPin className="h-3.5 w-3.5 text-orbit-violet" />
                  <span className="truncate">{ev.location}</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-orbit-text/80 line-clamp-2">{ev.description}</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs">
                <Users className="h-3.5 w-3.5 text-orbit-emerald" />
                <span className="text-orbit-muted">{ev.rsvpCount.toLocaleString()} attending</span>
                <div className="h-1.5 flex-1 rounded-full bg-white/5 overflow-hidden mx-2">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orbit-emerald to-orbit-cyan"
                    style={{ width: `${Math.min(100, (ev.rsvpCount / 1000) * 100)}%` }}
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {ev.tags.map((t) => (
                  <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
                ))}
              </div>
              <div className="mt-auto pt-5 flex items-center gap-2">
                <button className="btn-ghost flex-1 !py-2 !text-sm">
                  <Info className="h-4 w-4" /> Details
                </button>
                <button className="btn-primary flex-1 !py-2 !text-sm">
                  <Check className="h-4 w-4" /> RSVP
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
