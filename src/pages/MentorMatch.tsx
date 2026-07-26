import { useState } from "react";
import { PageHeader, Avatar, SectionTitle, MatchBadge, Dot } from "@/components/ui";
import { mentorMatches } from "@/data/seed";
import { Star, Filter, ArrowUpDown, Calendar, Handshake, Search, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const availFilter = ["All", "High", "Medium", "Low"] as const;
const domainFilter = ["All", "Full-stack AI", "Systems & Infra", "ML Research", "Community Growth", "Open Source Strategy"] as const;

export default function MentorMatch() {
  const [avail, setAvail] = useState<typeof availFilter[number]>("All");
  const [domain, setDomain] = useState<typeof domainFilter[number]>("All");
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState<"match" | "rating" | "reviews">("match");

  const filtered = mentorMatches
    .filter((m) => avail === "All" || m.availability === avail.toLowerCase())
    .filter((m) => domain === "All" || m.domainFit === domain)
    .filter((m) => m.rating >= rating)
    .sort((a, b) => {
      if (sort === "match") return b.matchScore - a.matchScore;
      if (sort === "rating") return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Intelligent Mentor Matching"
        title="Intelligent Mentor Matching"
        subtitle="Every mentor is ranked by skill overlap, domain fit, availability, and community rating."
        actions={
          <button className="btn-primary">
            <Handshake className="h-4 w-4" /> My active mentorships
          </button>
        }
      />

      <div className="glass p-4 flex flex-col md:flex-row items-start md:items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-orbit-muted">
          <Filter className="h-4 w-4" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="text-xs uppercase tracking-wider text-orbit-muted self-center mr-1">Availability</span>
          {availFilter.map((a) => (
            <button
              key={a}
              onClick={() => setAvail(a)}
              className={cn(
                "chip !py-1 transition-all",
                avail === a && "chip-emerald !border-emerald-400/60"
              )}
            >
              {a}
            </button>
          ))}
        </div>
        <div className="hidden md:block w-px h-6 bg-white/10" />
        <div className="flex flex-wrap gap-1.5">
          <span className="text-xs uppercase tracking-wider text-orbit-muted self-center mr-1">Domain</span>
          {domainFilter.slice(0, 4).map((d) => (
            <button
              key={d}
              onClick={() => setDomain(d)}
              className={cn(
                "chip !py-1 transition-all",
                domain === d && "chip-cyan !border-cyan-400/60"
              )}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                onClick={() => setRating(rating === s ? 0 : s)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={cn(
                    "h-4 w-4",
                    s <= rating
                      ? "text-amber-400 fill-amber-400"
                      : "text-orbit-muted/60"
                  )}
                />
              </button>
            ))}
            <span className="text-xs text-orbit-muted ml-1">min rating</span>
          </div>
          <div className="w-px h-6 bg-white/10 hidden md:block" />
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-0.5">
            {([
              ["match", "Match"],
              ["rating", "Rating"],
              ["reviews", "Reviews"],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setSort(k)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  sort === k
                    ? "bg-grad-primary text-white"
                    : "text-orbit-muted hover:text-white"
                )}
              >
                <ArrowUpDown className="h-3 w-3 inline mr-1" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <SectionTitle title={`${filtered.length} mentor matches`} hint="Ranked by AI compatibility" />
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
          <input
            placeholder="Search mentors…"
            className="h-10 pl-9 pr-4 rounded-xl border border-white/10 bg-white/5 text-sm placeholder:text-orbit-muted focus:outline-none focus:border-orbit-violet/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((m, i) => {
          const availClass =
            m.availability === "high"
              ? "chip-emerald"
              : m.availability === "medium"
              ? "chip-amber"
              : "chip-rose";
          const availLabel =
            m.availability === "high"
              ? "High availability"
              : m.availability === "medium"
              ? "Medium availability"
              : "Low availability";
          return (
            <motion.div
              key={m.mentor.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass glass-hover p-5 relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-orbit-violet/10 blur-3xl" />
              <div className="flex items-start gap-3 relative">
                <Avatar src={m.mentor.avatar} name={m.mentor.name} size={56} ring />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg text-white truncate">{m.mentor.name}</h3>
                      <p className="text-xs text-orbit-muted truncate">{m.mentor.chapter} · {m.mentor.experience}</p>
                    </div>
                    <MatchBadge score={m.matchScore} />
                  </div>
                  <div className="mt-2 flex items-center gap-2 flex-wrap">
                    <span className={cn("chip !py-0.5 !text-[11px]", availClass)}>
                      <Dot tone={m.availability === "high" ? "emerald" : m.availability === "medium" ? "amber" : "rose"} pulse />
                      {availLabel}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-orbit-text/80 mt-4 line-clamp-2">{m.mentor.bio}</p>

              <div className="mt-4 flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={cn(
                        "h-3.5 w-3.5",
                        s < Math.round(m.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-white/10"
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-white">{m.rating.toFixed(1)}</span>
                <span className="text-xs text-orbit-muted">({m.reviewCount} reviews)</span>
              </div>

              <div className="mt-4">
                <div className="text-[11px] uppercase tracking-wider text-orbit-muted mb-1.5">Skill overlap</div>
                <div className="flex flex-wrap gap-1.5">
                  {m.skillOverlap.map((s) => (
                    <span key={s} className="chip chip-accent !py-0.5 !text-[11px]">{s}</span>
                  ))}
                </div>
              </div>

              <div className="mt-3">
                <div className="text-[11px] uppercase tracking-wider text-orbit-muted mb-1.5">Domain fit</div>
                <span className="chip chip-cyan !py-0.5 !text-[11px]">{m.domainFit}</span>
              </div>

              <div className="mt-auto pt-5 flex items-center gap-2">
                <button className="btn-ghost flex-1 !py-2 !text-sm">
                  <Calendar className="h-4 w-4" /> Schedule
                </button>
                <button className="btn-primary flex-1 !py-2 !text-sm">
                  <MessageSquare className="h-4 w-4" /> Request intro
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
