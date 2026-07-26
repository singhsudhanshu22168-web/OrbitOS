import { useEffect, useRef, useState } from "react";
import { Bot, Send, X, Sparkles, MessageCircleQuestion, FileText, ChevronRight } from "lucide-react";
import { useUI } from "@/store";
import { initialChatMessages } from "@/data/seed";
import type { ChatMessage } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const cannedResponses: Record<string, { text: string; sources?: ChatMessage["citations"]; suggestions?: string[] }> = {
  default: {
    text:
      "Great question! I found a few relevant docs. Here's a summary — remember, every channel's rules are pinned in #welcome, and mentors are pingable via their DMs. Want me to also recommend an event aligned with your stack?",
    sources: [
      { source: "community-handbook.md", title: "Community Handbook · Ch. 2", snippet: "Mentor matching runs every Tuesday at 09:00 UTC." },
      { source: "event-rules.md", title: "Event Rules & RSVP Policy", snippet: "All members can RSVP to 3 events / week for free." },
    ],
    suggestions: ["Recommend an event for me", "Who should my mentor be?", "Summarize rules"],
  },
  join: {
    text:
      "To join a chapter, go to **Settings → Chapter** and pick one near you. The auto-rebalance AI usually places you within 24h. You can also DM @chapter-leads — they love proactive members!",
    sources: [
      { source: "onboarding-guide.md", title: "Onboarding Playbook · Step 4", snippet: "Pick a chapter, get 3 welcome intros, pick your first challenge." },
    ],
    suggestions: ["Open Settings", "Show nearby chapters"],
  },
  rules: {
    text:
      "Quick rules: (1) Be kind, (2) No spam self-promos outside #showcase, (3) Attend ≥ 1 event / month to stay 'active', (4) Hackathon teams are AI-assembled with a 48h appeal window. Full code of conduct linked below.",
    sources: [
      { source: "code-of-conduct.md", title: "Code of Conduct", snippet: "Violations → 3 strikes → case review board." },
      { source: "hackathons.md", title: "Hackathon Team Rules", snippet: "Appeals go to team-formation@orbit.dev within 48h." },
    ],
    suggestions: ["Appeal a team", "Who is on the review board?"],
  },
  mentor: {
    text:
      "Based on your goals (Full-stack AI + Rust) and timezone (Europe/Berlin), I'd shortlist 3 mentors on the **Mentor Match** page. Top pick scores a 94% overlap and has availability 3 slots / week.",
    sources: [
      { source: "mentor-bios.md", title: "Mentor Bio · Priya P.", snippet: "ML Engineer @ Nebula · Rust + TS · 4.9/5 rating · 46 mentees." },
    ],
    suggestions: ["Open Mentor Match", "Book a 15-min intro"],
  },
  workshop: {
    text:
      "Here are 3 TypeScript workshops this week with a 90%+ match score. All RSVP links are on the Events page — seats are limited so don't wait.",
    sources: [
      { source: "events.ical", title: "Tue · RAG from Scratch", snippet: "Online · 18:00 CET · 326/400 seats" },
      { source: "events.ical", title: "Thu · Advanced RSC patterns", snippet: "Online · 17:00 UTC · 180/250 seats" },
    ],
    suggestions: ["Open Events Hub", "Add to my calendar"],
  },
};

function pickResponse(input: string) {
  const q = input.toLowerCase();
  if (q.includes("join") || q.includes("chapter")) return cannedResponses.join;
  if (q.includes("rule") || q.includes("hackathon")) return cannedResponses.rules;
  if (q.includes("mentor")) return cannedResponses.mentor;
  if (q.includes("workshop") || q.includes("event") || q.includes("ts")) return cannedResponses.workshop;
  return cannedResponses.default;
}

export default function FloatingChat() {
  const { chatOpen, setChatOpen } = useUI();
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing, chatOpen]);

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
    }, 900 + Math.random() * 500);
  };

  return (
    <>
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, type: "spring", stiffness: 260, damping: 24 }}
            className="fixed z-40 right-6 bottom-24 w-[380px] max-w-[calc(100vw-3rem)] h-[560px] max-h-[72vh] glass-strong ring-gradient flex flex-col overflow-hidden"
          >
            <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-gradient-to-r from-orbit-indigo/10 via-transparent to-orbit-cyan/10">
              <div className="relative">
                <div className="h-10 w-10 rounded-2xl bg-grad-primary flex items-center justify-center shadow-glow">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-orbit-panel animate-pulse-dot" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-white flex items-center gap-2">
                  OrbitAI <span className="chip chip-cyan !py-0.5 !text-[10px]">24×7 RAG</span>
                </div>
                <div className="text-xs text-orbit-muted">Knows every doc, rule, and event · 96% satisfaction</div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="h-8 w-8 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-orbit-muted hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-4">
              {messages
                .filter((m) => m.role !== "system")
                .map((m) => (
                  <div
                    key={m.id}
                    className={cn("flex gap-3", m.role === "user" ? "justify-end" : "justify-start")}
                  >
                    {m.role === "assistant" && (
                      <div className="h-8 w-8 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0">
                        <Sparkles className="h-4 w-4 text-orbit-neon" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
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
                              className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2 text-xs"
                            >
                              <FileText className="h-3.5 w-3.5 mt-0.5 text-orbit-cyan shrink-0" />
                              <div className="min-w-0">
                                <div className="font-medium text-white truncate">{c.title}</div>
                                <div className="text-orbit-muted line-clamp-2">{c.snippet}</div>
                              </div>
                              <ChevronRight className="h-3 w-3 text-orbit-muted shrink-0 mt-1" />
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
                  </div>
                ))}
              {typing && (
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-xl bg-grad-primary/20 border border-white/10 flex items-center justify-center shrink-0">
                    <Sparkles className="h-4 w-4 text-orbit-neon" />
                  </div>
                  <div className="glass rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-orbit-cyan animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-orbit-violet animate-bounce" style={{ animationDelay: "0.15s" }} />
                    <span className="h-2 w-2 rounded-full bg-orbit-pink animate-bounce" style={{ animationDelay: "0.3s" }} />
                  </div>
                </div>
              )}
            </div>
            <div className="px-4 py-2 border-t border-white/10 flex flex-wrap gap-1.5">
              <button onClick={() => send("How do I join a chapter?")} className="chip chip-cyan !text-[11px]">
                <MessageCircleQuestion className="h-3 w-3" /> Join chapter?
              </button>
              <button onClick={() => send("Explain hackathon team rules")} className="chip chip-accent !text-[11px]">
                Hackathon rules
              </button>
              <button onClick={() => send("Show upcoming TS workshops")} className="chip chip-emerald !text-[11px]">
                TS workshops
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="p-3 border-t border-white/10 flex items-center gap-2"
            >
              <div className="flex-1 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 h-10 focus-within:border-orbit-violet/40 transition">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about OrbitOS…"
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-orbit-muted"
                />
              </div>
              <button
                type="submit"
                className="btn-primary !h-10 !w-10 !px-0 !py-0"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.96 }}
        whileHover={{ scale: 1.04, y: -2 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed z-40 right-6 bottom-6 h-14 w-14 rounded-2xl bg-grad-primary shadow-glow flex items-center justify-center text-white"
        aria-label={chatOpen ? "Close chat" : "Open AI assistant"}
      >
        {chatOpen ? <X className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
        {!chatOpen && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-orbit-rose text-[10px] font-semibold flex items-center justify-center ring-2 ring-orbit-panel">
            3
          </span>
        )}
      </motion.button>
    </>
  );
}
