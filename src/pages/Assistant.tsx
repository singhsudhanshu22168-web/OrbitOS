import { useEffect, useRef, useState } from "react";
import { PageHeader, SectionTitle, Dot } from "@/components/ui";
import { initialChatMessages } from "@/data/seed";
import type { ChatMessage } from "@/types";
import {
  Bot,
  Send,
  Sparkles,
  FileText,
  ChevronRight,
  MessageCircleQuestion,
  BookOpen,
  Clock,
  Database,
  Search,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const canned: Record<string, { text: string; sources?: ChatMessage["citations"]; suggestions?: string[] }> = {
  default: {
    text: "Great question! I cross-referenced the community handbook, event rules, and chapter guidelines. Here's a concise answer — tap any source card for the full document. Want me to also surface events, mentors, or projects aligned with your stack?",
    sources: [
      { source: "community-handbook.md", title: "Community Handbook · Ch. 2", snippet: "Mentor matching runs every Tuesday at 09:00 UTC." },
      { source: "event-rules.md", title: "Event Rules & RSVP Policy", snippet: "All members can RSVP to 3 events / week for free." },
    ],
    suggestions: ["Recommend an event", "Who should my mentor be?", "Summarize rules"],
  },
  chapter: {
    text: "To join a chapter, navigate to **Settings → Chapter** and pick the region closest to you. The auto-rebalance AI places you within 24 hours. Pro tip: DM @chapter-leads directly if you want a faster placement or a specific community vibe!",
    sources: [
      { source: "onboarding-guide.md", title: "Onboarding Playbook · Step 4", snippet: "Pick a chapter, get 3 welcome intros, pick your first challenge." },
    ],
    suggestions: ["Open Settings", "Show nearby chapters"],
  },
  rules: {
    text: "Quick OrbitOS rules recap: (1) Be kind & constructive, (2) No spam self-promos outside #showcase, (3) Attend ≥ 1 event / month to stay 'active', (4) Hackathon teams are AI-assembled with a 48h appeal window. Full CoC linked below.",
    sources: [
      { source: "code-of-conduct.md", title: "Code of Conduct", snippet: "Violations → 3 strikes → case review board." },
      { source: "hackathons.md", title: "Hackathon Team Rules", snippet: "Appeals go to team-formation@orbit.dev within 48h." },
    ],
    suggestions: ["Appeal a team", "Who's on the review board?"],
  },
  mentor: {
    text: "Given your profile (Full-stack AI + Rust · Europe/Berlin) I'd shortlist 3 mentors on the **Mentor Match** page right now. Top pick scores a 94% skill overlap and holds 3 open slots / week. Want me to draft an intro message?",
    sources: [
      { source: "mentor-bios.md", title: "Mentor Bio · Priya P.", snippet: "ML Engineer @ Nebula · Rust + TS · 4.9/5 rating · 46 mentees." },
    ],
    suggestions: ["Open Mentor Match", "Book 15-min intro"],
  },
  workshop: {
    text: "Found 3 TypeScript workshops this week with 90%+ match. Seats fill fast — click through to the Events Hub and lock your spot before Thursday!",
    sources: [
      { source: "events.ical", title: "Tue · RAG from Scratch", snippet: "Online · 18:00 CET · 326/400 seats" },
      { source: "events.ical", title: "Thu · Advanced RSC patterns", snippet: "Online · 17:00 UTC · 180/250 seats" },
    ],
    suggestions: ["Open Events Hub", "Add to my calendar"],
  },
};

function pickResponse(input: string) {
  const q = input.toLowerCase();
  if (q.includes("join") || q.includes("chapter")) return canned.chapter;
  if (q.includes("rule") || q.includes("hackathon")) return canned.rules;
  if (q.includes("mentor")) return canned.mentor;
  if (q.includes("workshop") || q.includes("event") || q.includes("ts")) return canned.workshop;
  return canned.default;
}

const popularDocs = [
  { title: "Community Handbook", file: "handbook.md", icon: BookOpen, hits: "12.4k" },
  { title: "Community Rules & CoC", file: "rules.md", icon: BookOpen, hits: "8.7k" },
  { title: "Event Guide · RSVP + Track", file: "events.md", icon: BookOpen, hits: "6.2k" },
  { title: "New Member Onboarding", file: "onboarding.md", icon: BookOpen, hits: "5.1k" },
];

const recentAnswers = [
  "How does the point system work?",
  "Can I change chapters mid-season?",
  "Explain the hackathon appeal process",
  "How do I earn the OSS Legend badge?",
];

const sourcesIndex = [
  "handbook",
  "rules",
  "events",
  "onboarding",
  "mentors",
  "badges",
  "challenges",
  "roadmap",
  "faq",
  "channels",
];

export default function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  const send = (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;
    setInput("");
    const userMsg: ChatMessage = {
      id: uid(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);
    setTimeout(() => {
      const r = pickResponse(content);
      const reply: ChatMessage = {
        id: uid(),
        role: "assistant",
        content: r.text,
        createdAt: new Date().toISOString(),
        citations: r.sources,
        suggestions: r.suggestions,
      };
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 800 + Math.random() * 500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI Community Assistant · 24×7"
        title="AI Community Assistant · 24×7"
        subtitle="RAG-powered over every doc, rule, event, and member bio. Ask anything — always cites sources."
        actions={
          <>
            <button className="btn-ghost">
              <Database className="h-4 w-4" /> Sources
            </button>
            <button className="btn-primary">
              <Sparkles className="h-4 w-4" /> New conversation
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        <div className="lg:col-span-7 flex flex-col">
          <div className="glass-strong ring-gradient flex flex-col h-[780px]">
            <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-gradient-to-r from-orbit-indigo/10 via-transparent to-orbit-cyan/10">
              <div className="relative">
                <div className="h-11 w-11 rounded-2xl bg-grad-primary flex items-center justify-center shadow-glow">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-orbit-panel animate-pulse-dot" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-white flex items-center gap-2">
                  OrbitAI <span className="chip chip-cyan !py-0.5 !text-[10px]">24×7 RAG</span>
                  <Dot tone="emerald" pulse />
                </div>
                <div className="text-xs text-orbit-muted">
                  Knows every doc, rule, and event · 96% satisfaction · {messages.length - 1} messages this chat
                </div>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-5 py-5 space-y-5">
              <AnimatePresence initial={false}>
                {messages
                  .filter((m) => m.role !== "system")
                  .map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn("flex gap-3", m.role === "user" ? "justify-end" : "justify-start")}
                    >
                      {m.role === "assistant" && (
                        <div className="h-9 w-9 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0">
                          <Sparkles className="h-4 w-4 text-orbit-neon" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                          m.role === "user"
                            ? "bg-grad-primary text-white rounded-br-md shadow-glow"
                            : "glass rounded-bl-md text-orbit-text/90"
                        )}
                      >
                        {m.content}
                        {m.citations?.length ? (
                          <div className="mt-3 space-y-1.5">
                            {m.citations.map((c, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-xs hover:bg-white/[0.06] cursor-pointer transition"
                              >
                                <FileText className="h-4 w-4 mt-0.5 text-orbit-cyan shrink-0" />
                                <div className="min-w-0 flex-1">
                                  <div className="font-medium text-white truncate">{c.title}</div>
                                  <div className="text-orbit-muted line-clamp-2">{c.snippet}</div>
                                  <div className="text-[10px] font-mono text-orbit-neon/80 mt-0.5">{c.source}</div>
                                </div>
                                <ChevronRight className="h-3.5 w-3.5 text-orbit-muted shrink-0 mt-1" />
                              </div>
                            ))}
                          </div>
                        ) : null}
                        {m.suggestions?.length ? (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {m.suggestions.map((s) => (
                              <button
                                key={s}
                                onClick={() => send(s)}
                                className="chip chip-accent hover:brightness-125 !text-[11px]"
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </motion.div>
                  ))}
              </AnimatePresence>

              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <div className="h-9 w-9 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0">
                    <Sparkles className="h-4 w-4 text-orbit-neon" />
                  </div>
                  <div className="glass rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-orbit-cyan animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-orbit-violet animate-bounce" style={{ animationDelay: "0.15s" }} />
                    <span className="h-2 w-2 rounded-full bg-orbit-pink animate-bounce" style={{ animationDelay: "0.3s" }} />
                  </div>
                </motion.div>
              )}
            </div>

            <div className="px-5 py-2 border-t border-white/10 flex flex-wrap gap-1.5">
              <button onClick={() => send("How do I join a chapter?")} className="chip chip-cyan !text-[11px] hover:brightness-125">
                <MessageCircleQuestion className="h-3 w-3" /> Join chapter?
              </button>
              <button onClick={() => send("Explain hackathon team rules")} className="chip chip-accent !text-[11px] hover:brightness-125">
                Hackathon rules
              </button>
              <button onClick={() => send("What mentor should I pick?")} className="chip chip-emerald !text-[11px] hover:brightness-125">
                Mentor recs
              </button>
              <button onClick={() => send("Show upcoming TS workshops")} className="chip chip-amber !text-[11px] hover:brightness-125">
                TS workshops
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="p-4 border-t border-white/10 flex items-center gap-2"
            >
              <div className="flex-1 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 h-12 focus-within:border-orbit-violet/50 transition">
                <Search className="h-4 w-4 text-orbit-muted" />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask OrbitAI anything — docs, rules, events, people…"
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-orbit-muted"
                />
              </div>
              <button type="submit" className="btn-primary !h-12 !w-12 !px-0 !py-0" aria-label="Send">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-5">
          <div className="glass p-5">
            <SectionTitle title="Popular docs" hint="Top knowledge this week" />
            <div className="space-y-2">
              {popularDocs.map((d, i) => {
                const Icon = d.icon;
                return (
                  <motion.button
                    key={d.file}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="w-full glass-hover rounded-xl p-3 flex items-center gap-3 text-left"
                  >
                    <div className="h-9 w-9 rounded-lg bg-orbit-cyan/10 border border-orbit-cyan/20 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-orbit-cyan" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-white truncate">{d.title}</div>
                      <div className="text-[11px] font-mono text-orbit-muted">{d.file}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-semibold text-orbit-neon">{d.hits}</div>
                      <div className="text-[10px] text-orbit-muted uppercase tracking-wider">views</div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Recent answers" hint="Answered in the last hour" />
            <div className="space-y-1.5">
              {recentAnswers.map((a, i) => (
                <motion.button
                  key={a}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.03 }}
                  className="w-full rounded-xl p-2.5 flex items-center gap-2 text-left hover:bg-white/5 transition border border-transparent hover:border-white/10"
                >
                  <Clock className="h-3.5 w-3.5 text-orbit-muted shrink-0" />
                  <span className="text-sm text-orbit-text/80 truncate">{a}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <SectionTitle title="Sources index" hint="RAG vector stores" />
            <div className="flex flex-wrap gap-1.5">
              {sourcesIndex.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.24 + i * 0.02 }}
                  className={cn(
                    "chip !py-1",
                    i % 4 === 0 && "chip-cyan",
                    i % 4 === 1 && "chip-accent",
                    i % 4 === 2 && "chip-emerald",
                    i % 4 === 3 && "chip-amber"
                  )}
                >
                  {s}
                </motion.span>
              ))}
            </div>
            <div className="divider my-4" />
            <div className="flex items-center justify-between text-xs">
              <span className="text-orbit-muted">Documents indexed</span>
              <span className="font-mono text-white">2,847</span>
            </div>
            <div className="flex items-center justify-between text-xs mt-1.5">
              <span className="text-orbit-muted">Vector store size</span>
              <span className="font-mono text-white">1.2 GB</span>
            </div>
            <div className="flex items-center justify-between text-xs mt-1.5">
              <span className="text-orbit-muted">Avg latency</span>
              <span className="font-mono text-emerald-400">184 ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
