import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  AtSign,
  MapPin,
  Github,
  Linkedin,
  MessageCircle,
  Slack,
  Calendar as CalendarIcon,
  Sparkles,
  Bell,
  Moon,
  Globe,
  AlertTriangle,
  Trash2,
  Check,
  ChevronDown,
  Camera,
} from "lucide-react";
import { PageHeader, Avatar } from "@/components/ui";
import { useSession } from "@/store";
import { currentUser } from "@/data/seed";

type Integration = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  connected: boolean;
  accent: "accent" | "cyan" | "emerald" | "amber" | "rose";
  hint: string;
};

export default function Settings() {
  const { user } = useSession();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(currentUser.bio);
  const [github, setGithub] = useState(currentUser.github ?? "");
  const [linkedin, setLinkedin] = useState(currentUser.linkedin ?? "");
  const [timezone, setTimezone] = useState(user.chapter === "India" ? "Asia/Kolkata" : "America/New_York");
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [tzOpen, setTzOpen] = useState(false);

  const integrations: Integration[] = [
    { id: "gh", name: "GitHub", icon: Github, connected: true, accent: "emerald", hint: currentUser.github ?? "Sync repos & contributions" },
    { id: "li", name: "LinkedIn", icon: Linkedin, connected: true, accent: "cyan", hint: currentUser.linkedin ?? "Career profile linked" },
    { id: "dc", name: "Discord", icon: MessageCircle, connected: true, accent: "accent", hint: "#ai-builders · #frontend connected" },
    { id: "sl", name: "Slack", icon: Slack, connected: false, accent: "rose", hint: "Connect workspace channels" },
    { id: "lu", name: "Luma", icon: CalendarIcon, connected: false, accent: "amber", hint: "Event RSVPs auto-sync" },
    { id: "gc", name: "Google Calendar", icon: CalendarIcon, connected: true, accent: "emerald", hint: "Events synced to primary calendar" },
  ];

  const [ints, setInts] = useState(integrations);
  const toggleInt = (id: string) =>
    setInts((prev) => prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i)));

  const tzList = [
    "America/New_York", "America/Los_Angeles", "Europe/London", "Europe/Berlin",
    "Asia/Kolkata", "Asia/Singapore", "Asia/Tokyo", "Australia/Sydney",
    "America/Sao_Paulo", "Africa/Lagos",
  ];

  const accentClass = (a: Integration["accent"]) =>
    ({ accent: "chip-accent", cyan: "chip-cyan", emerald: "chip-emerald", amber: "chip-amber", rose: "chip-rose" }[a]);

  return (
    <div>
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        subtitle="Manage your profile, connected accounts, and OrbitOS experience."
        actions={
          <button className="btn-primary !py-2.5">
            <Sparkles className="h-4 w-4" /> Save changes
          </button>
        }
      />

      <div className="space-y-6">
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass p-6 md:p-8"
        >
          <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
            <div>
              <h3 className="font-display text-xl text-white">Profile</h3>
              <p className="text-sm text-orbit-muted mt-0.5">Public info visible to your chapter and mentors.</p>
            </div>
          </div>

          <div className="flex items-center gap-5 mb-8 pb-6 border-b border-white/10 flex-wrap">
            <div className="relative">
              <Avatar src={user.avatar} name={user.name} size={84} ring />
              <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-grad-primary border-2 border-orbit-panel flex items-center justify-center shadow-glow">
                <Camera className="h-3.5 w-3.5 text-white" />
              </button>
            </div>
            <div>
              <div className="font-display text-xl text-white">{user.name}</div>
              <div className="text-sm text-orbit-muted">Lvl {user.level} · {user.chapter} · {user.role}</div>
              <div className="mt-2 flex items-center gap-2">
                <span className="chip chip-cyan">
                  <Sparkles className="h-3 w-3" /> {user.points.toLocaleString()} pts
                </span>
                <span className="chip chip-accent">{user.role}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Display name" icon={User} value={name} onChange={setName} />
            <Field label="Email" icon={Mail} value={email} onChange={setEmail} type="email" />
            <Field label="GitHub" icon={Github} value={github} onChange={setGithub} placeholder="github.com/username" />
            <Field label="LinkedIn" icon={Linkedin} value={linkedin} onChange={setLinkedin} placeholder="linkedin.com/in/you" />
          </div>

          <div className="mt-4">
            <label className="block text-xs uppercase tracking-wider text-orbit-muted mb-1.5">
              <AtSign className="h-3.5 w-3.5 inline mr-1.5" />
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-white placeholder:text-orbit-muted/60 transition resize-none"
            />
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="glass p-6 md:p-8"
        >
          <div className="mb-6">
            <h3 className="font-display text-xl text-white">Integrations</h3>
            <p className="text-sm text-orbit-muted mt-0.5">Connect tools the Orbit AI fleet uses to personalise your experience.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {ints.map((i) => (
              <div key={i.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/18 transition">
                <div className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br from-white/8 to-white/[0.02] border border-white/10 flex items-center justify-center ${i.connected ? "text-white" : "text-orbit-muted"}`}>
                  <i.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-medium text-white">{i.name}</span>
                    {i.connected && <span className={`chip ${accentClass(i.accent)} !py-0.5 !px-2 !text-[10px]`}><Check className="h-3 w-3" /> Connected</span>}
                  </div>
                  <div className="text-xs text-orbit-muted truncate">{i.hint}</div>
                </div>
                <button
                  onClick={() => toggleInt(i.id)}
                  className={
                    "relative h-6 w-11 rounded-full transition shrink-0 " +
                    (i.connected ? "bg-grad-primary" : "bg-white/10")
                  }
                >
                  <span
                    className={
                      "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all " +
                      (i.connected ? "left-[22px]" : "left-0.5")
                    }
                  />
                </button>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.16 }}
          className="glass p-6 md:p-8"
        >
          <div className="mb-6">
            <h3 className="font-display text-xl text-white">Preferences</h3>
            <p className="text-sm text-orbit-muted mt-0.5">Tune the OS to your locale and taste.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-orbit-muted mb-1.5">
                <Globe className="h-3.5 w-3.5 inline mr-1.5" />
                Timezone
              </label>
              <div className="relative">
                <button
                  onClick={() => setTzOpen(!tzOpen)}
                  className="w-full h-11 px-4 pr-10 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-left text-white transition flex items-center justify-between"
                >
                  <span className="text-sm">{timezone}</span>
                  <ChevronDown className={"h-4 w-4 text-orbit-muted transition " + (tzOpen ? "rotate-180" : "")} />
                </button>
                {tzOpen && (
                  <div className="absolute z-20 mt-2 w-full rounded-xl border border-white/10 bg-orbit-panel2/95 backdrop-blur-xl shadow-soft overflow-hidden">
                    {tzList.map((tz) => (
                      <button
                        key={tz}
                        onClick={() => { setTimezone(tz); setTzOpen(false); }}
                        className={
                          "w-full px-4 py-2.5 text-left text-sm transition flex items-center justify-between " +
                          (timezone === tz ? "bg-white/10 text-white" : "text-orbit-muted hover:text-white hover:bg-white/5")
                        }
                      >
                        {tz}
                        {timezone === tz && <Check className="h-3.5 w-3.5 text-orbit-neon" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <ToggleRow
              icon={Moon}
              label="Dark mode"
              hint="OrbitOS was born in the dark — it looks best this way."
              value={darkMode}
              onChange={setDarkMode}
            />
            <ToggleRow
              icon={Bell}
              label="Notifications"
              hint="Mentor requests, event RSVPs, challenge nudges."
              value={notifications}
              onChange={setNotifications}
            />
            <ToggleRow
              icon={MapPin}
              label="Visible to chapter"
              hint="Let members in your region find you for collabs."
              value={true}
              onChange={() => {}}
            />
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.24 }}
          className="glass p-6 md:p-8 border-rose-400/20"
        >
          <div className="flex items-start gap-4">
            <div className="h-11 w-11 shrink-0 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-rose-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl text-white">Danger zone</h3>
              <p className="text-sm text-orbit-muted mt-1 max-w-lg">
                Leaving the community will cancel all mentor matches, delete your profile
                from chapter leaderboards, and revoke access to the AI fleet.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button className="btn-ghost !py-2.5 border-rose-400/30 text-rose-300 hover:bg-rose-500/10 hover:text-rose-200 hover:border-rose-400/50">
                  <Trash2 className="h-4 w-4" /> Export my data
                </button>
                <button className="btn-ghost !py-2.5 border-rose-500/40 text-rose-400 hover:bg-rose-500/15 hover:text-rose-300">
                  <AlertTriangle className="h-4 w-4" /> Delete account
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

function Field({
  label, icon: Icon, value, onChange, type = "text", placeholder,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-orbit-muted mb-1.5">
        <Icon className="h-3.5 w-3.5 inline mr-1.5" />
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-orbit-muted" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-orbit-indigo/50 focus:bg-white/10 outline-none text-white placeholder:text-orbit-muted/60 transition"
        />
      </div>
    </div>
  );
}

function ToggleRow({
  icon: Icon, label, hint, value, onChange,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  hint: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10">
      <div className="flex items-start gap-3 min-w-0">
        <div className="h-9 w-9 shrink-0 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-orbit-muted">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="font-medium text-white text-sm">{label}</div>
          <div className="text-xs text-orbit-muted">{hint}</div>
        </div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={"relative h-6 w-11 rounded-full transition shrink-0 " + (value ? "bg-grad-primary" : "bg-white/10")}
      >
        <span
          className={
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all " +
            (value ? "left-[22px]" : "left-0.5")
          }
        />
      </button>
    </div>
  );
}
