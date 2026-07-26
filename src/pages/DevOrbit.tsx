import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  MapPin,
  Trophy,
  Building2,
  Sparkles,
  Plus,
  Calendar,
  Star,
  CheckCircle2,
  UserPlus,
  Globe2,
  Layers,
  X,
} from "lucide-react";
import { PageHeader, KpiCard, SectionTitle, Avatar, MatchBadge } from "@/components/ui";
import { communities as seedCommunities, venues, digitalTwinHackathons as seedTwins, users } from "@/data/seed";
import type { Community, DigitalTwinHackathon, HackathonTwinStatus } from "@/types";
import { cn } from "@/lib/utils";

const categoryTone: Record<Community["category"], string> = {
  tech: "chip-accent",
  design: "chip-rose",
  startup: "chip-amber",
  opensource: "chip-emerald",
  "ai-ml": "chip-cyan",
  web3: "chip-accent",
  gamedev: "chip-amber",
  student: "chip-cyan",
};

const statusTone: Record<HackathonTwinStatus, string> = {
  draft: "chip-amber",
  scheduled: "chip-accent",
  live: "chip-emerald",
  completed: "chip-cyan",
};

type Tab = "discover" | "twin" | "venues";

export default function DevOrbit() {
  const [tab, setTab] = useState<Tab>("discover");
  const [communities, setCommunities] = useState<Community[]>(seedCommunities);
  const [twins, setTwins] = useState<DigitalTwinHackathon[]>(seedTwins);
  const [showBuilder, setShowBuilder] = useState(false);

  const joinedCount = communities.filter((c) => c.joined).length;
  const totalActiveHackathons = communities.reduce((s, c) => s + c.activeHackathons, 0);

  const toggleJoin = (id: string) => {
    setCommunities((prev) =>
      prev.map((c) => (c.id === id ? { ...c, joined: !c.joined, memberCount: c.memberCount + (c.joined ? -1 : 1) } : c))
    );
  };

  const kpis = [
    { label: "Communities", value: communities.length, icon: Layers, accent: "primary" as const, note: "on DevOrbit" },
    { label: "Joined", value: joinedCount, icon: CheckCircle2, accent: "emerald" as const, note: "you're a member" },
    { label: "Active Hackathons", value: totalActiveHackathons, icon: Trophy, accent: "amber" as const, note: "across all communities" },
    { label: "Knowledge Hubs & Venues", value: venues.length, icon: Building2, accent: "cyan" as const, note: "bookable spaces" },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="DevOrbit"
        title="DevOrbit — Community Network & Digital Twin"
        subtitle="Discover and join developer communities, then use the Digital Twin Studio to spin up hackathons, invite members, and book real-world venues."
        actions={
          <button className="btn-primary" onClick={() => { setTab("twin"); setShowBuilder(true); }}>
            <Sparkles className="h-4 w-4" /> Launch Digital Twin
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KpiCard key={i} {...k} />
        ))}
      </div>

      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1 text-sm w-fit">
        {(
          [
            ["discover", "Discover Communities"],
            ["twin", "Digital Twin Studio"],
            ["venues", "Venue Explorer"],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              "rounded-lg px-3.5 py-1.5 transition",
              tab === id ? "bg-grad-primary text-white shadow-glow" : "text-orbit-muted hover:text-white"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "discover" && (
        <div>
          <SectionTitle title="Communities you can join" hint="Toggle join to unlock digital-twin hackathon tools" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {communities.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass glass-hover relative overflow-hidden p-5 flex flex-col"
              >
                <div className={cn("absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br blur-2xl opacity-60", c.color)} />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg text-white">{c.name}</h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-orbit-muted">
                      <MapPin className="h-3 w-3" /> {c.city}
                    </div>
                  </div>
                  <span className={cn("chip !text-[10px]", categoryTone[c.category])}>{c.category}</span>
                </div>
                <p className="relative mt-3 text-sm text-orbit-muted flex-1">{c.description}</p>
                <div className="relative mt-3 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <span key={t} className="chip !text-[10px] !py-0.5">{t}</span>
                  ))}
                </div>
                <div className="relative mt-4 flex items-center justify-between text-xs text-orbit-muted">
                  <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {c.memberCount.toLocaleString()}</span>
                  <span className="inline-flex items-center gap-1"><Trophy className="h-3 w-3" /> {c.activeHackathons} live</span>
                  <span className="text-emerald-400">+{c.growth}%</span>
                </div>
                <button
                  onClick={() => toggleJoin(c.id)}
                  className={cn("relative mt-4 w-full", c.joined ? "btn-ghost" : "btn-primary")}
                >
                  {c.joined ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Joined
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Join community
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {tab === "twin" && (
        <TwinStudio
          communities={communities}
          twins={twins}
          setTwins={setTwins}
          showBuilder={showBuilder}
          setShowBuilder={setShowBuilder}
        />
      )}

      {tab === "venues" && (
        <div>
          <SectionTitle title="Venue Explorer" hint="Knowledge hubs, workshop spaces & auditoriums to host in-person hackathons" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {venues.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass glass-hover p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg text-white">{v.name}</h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-orbit-muted">
                      <Globe2 className="h-3 w-3" /> {v.city} · {v.address}
                    </div>
                  </div>
                  <span className="chip chip-cyan !text-[10px] capitalize">{v.type.replace("-", " ")}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {v.amenities.map((a) => (
                    <span key={a} className="chip !text-[10px] !py-0.5">{a}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-orbit-muted">
                  <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {v.capacity} cap</span>
                  <span className="inline-flex items-center gap-1 text-amber-300"><Star className="h-3 w-3 fill-amber-300" /> {v.rating}</span>
                  <span className="font-mono text-white">${v.pricePerDay}/day</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {v.availableSlots.map((s) => (
                    <span key={s} className="chip chip-emerald !text-[10px] !py-0.5">{s}</span>
                  ))}
                </div>
                <button className="mt-4 w-full btn-primary">
                  <Calendar className="h-4 w-4" /> Book venue
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TwinStudio({
  communities,
  twins,
  setTwins,
  showBuilder,
  setShowBuilder,
}: {
  communities: Community[];
  twins: DigitalTwinHackathon[];
  setTwins: React.Dispatch<React.SetStateAction<DigitalTwinHackathon[]>>;
  showBuilder: boolean;
  setShowBuilder: (v: boolean) => void;
}) {
  const joinedCommunities = communities.filter((c) => c.joined);
  const [communityId, setCommunityId] = useState(joinedCommunities[0]?.id ?? communities[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [theme, setTheme] = useState("");
  const [date, setDate] = useState("");
  const [venueId, setVenueId] = useState(venues[0]?.id ?? "");
  const [teamSize, setTeamSize] = useState(4);
  const [expected, setExpected] = useState(100);
  const [invited, setInvited] = useState<string[]>([]);

  const canCreate = communityId && title.trim() && date;

  const toggleInvite = (id: string) => {
    setInvited((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const createHackathon = () => {
    if (!canCreate) return;
    const twin: DigitalTwinHackathon = {
      id: `dt-${Date.now()}`,
      communityId,
      title: title.trim(),
      theme: theme.trim() || "Open innovation track",
      date,
      venueId,
      teamSize,
      expectedParticipants: expected,
      status: "draft",
      invitedMemberIds: invited,
    };
    setTwins((prev) => [twin, ...prev]);
    setTitle("");
    setTheme("");
    setDate("");
    setInvited([]);
    setShowBuilder(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 space-y-4">
        <div className="glass p-5 sticky top-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-orbit-neon" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white">Create hackathon</h3>
                <p className="text-xs text-orbit-muted">Spin up a digital twin for your community</p>
              </div>
            </div>
            {showBuilder ? (
              <button onClick={() => setShowBuilder(false)} className="h-7 w-7 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-orbit-muted hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button onClick={() => setShowBuilder(true)} className="btn-ghost !py-1.5 !px-3 !text-xs">
                <Plus className="h-3.5 w-3.5" /> New
              </button>
            )}
          </div>

          {showBuilder && (
            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-orbit-muted">Community</label>
                <select
                  value={communityId}
                  onChange={(e) => setCommunityId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-orbit-violet/60"
                >
                  {communities.map((c) => (
                    <option key={c.id} value={c.id} className="bg-orbit-panel2">
                      {c.name}{c.joined ? " (joined)" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-orbit-muted">Hackathon title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Orbit Builder Sprint"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-orbit-muted focus:border-orbit-violet/60"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-orbit-muted">Theme</label>
                <input
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  placeholder="e.g. AI for climate action"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-orbit-muted focus:border-orbit-violet/60"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs uppercase tracking-wider text-orbit-muted">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-orbit-violet/60"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-orbit-muted">Venue</label>
                  <select
                    value={venueId}
                    onChange={(e) => setVenueId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-orbit-violet/60"
                  >
                    {venues.map((v) => (
                      <option key={v.id} value={v.id} className="bg-orbit-panel2">
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs uppercase tracking-wider text-orbit-muted">Team size</label>
                  <input
                    type="number"
                    min={2}
                    max={8}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-orbit-violet/60"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-orbit-muted">Expected participants</label>
                  <input
                    type="number"
                    min={10}
                    value={expected}
                    onChange={(e) => setExpected(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-orbit-violet/60"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-orbit-muted flex items-center gap-1.5">
                  <UserPlus className="h-3 w-3" /> Add members ({invited.length} selected)
                </label>
                <div className="mt-2 max-h-40 overflow-y-auto scrollbar-thin flex flex-wrap gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5">
                  {users.slice(0, 12).map((u) => {
                    const active = invited.includes(u.id);
                    return (
                      <button
                        key={u.id}
                        onClick={() => toggleInvite(u.id)}
                        title={u.name}
                        className={cn(
                          "relative h-9 w-9 rounded-full overflow-hidden ring-2 transition",
                          active ? "ring-orbit-neon" : "ring-transparent opacity-60 hover:opacity-100"
                        )}
                      >
                        <img src={u.avatar} alt={u.name} className="h-full w-full object-cover" />
                        {active && (
                          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-orbit-neon flex items-center justify-center">
                            <CheckCircle2 className="h-2.5 w-2.5 text-orbit-bg" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button onClick={createHackathon} disabled={!canCreate} className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
                <Sparkles className="h-4 w-4" /> Create digital twin
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <SectionTitle title="Digital twin hackathons" hint={`${twins.length} across your communities`} />
        <div className="space-y-4">
          {twins.map((t, i) => {
            const community = communities.find((c) => c.id === t.communityId);
            const venue = venues.find((v) => v.id === t.venueId);
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass glass-hover p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-lg text-white">{t.title}</h4>
                      <span className={cn("chip !text-[10px]", statusTone[t.status])}>{t.status}</span>
                    </div>
                    <p className="text-sm text-orbit-muted mt-1">{t.theme}</p>
                  </div>
                  <MatchBadge score={Math.min(99, 70 + t.expectedParticipants % 30)} />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-orbit-muted">
                  <span className="inline-flex items-center gap-1"><Layers className="h-3 w-3" /> {community?.name ?? "Unknown community"}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                  <span className="inline-flex items-center gap-1"><Building2 className="h-3 w-3" /> {venue?.name ?? "TBD"}</span>
                  <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {t.expectedParticipants} expected · teams of {t.teamSize}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {t.invitedMemberIds.slice(0, 6).map((id) => {
                      const u = users.find((x) => x.id === id);
                      if (!u) return null;
                      return <Avatar key={id} src={u.avatar} name={u.name} size={30} ring />;
                    })}
                    {t.invitedMemberIds.length > 6 && (
                      <div className="h-[30px] w-[30px] rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[10px] text-white">
                        +{t.invitedMemberIds.length - 6}
                      </div>
                    )}
                  </div>
                  <button className="btn-ghost !py-1.5 !px-3 !text-xs">Manage</button>
                </div>
              </motion.div>
            );
          })}
          {twins.length === 0 && (
            <div className="glass p-8 text-center text-orbit-muted text-sm">
              No digital twin hackathons yet — create one to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
