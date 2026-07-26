import {
  LayoutDashboard,
  Rocket,
  LineChart,
  UsersRound,
  GraduationCap,
  BotMessageSquare,
  CalendarRange,
  Compass,
  TrendingUp,
  Award,
  UserCog,
  Settings,
  LogOut,
  Sparkles,
  BarChart3,
  Briefcase,
  Globe2,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  Menu,
  Home,
} from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useUI, useSession } from "@/store";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type NavItem = {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Array<"manager" | "mentor" | "member" | "all">;
  badge?: string;
};

const nav: NavItem[] = [
  { label: "Landing", to: "/", icon: Home, roles: ["all"] },
  {
    label: "Manager Dashboard",
    to: "/dashboard/manager",
    icon: LayoutDashboard,
    roles: ["manager"],
  },
  {
    label: "Mentor Dashboard",
    to: "/dashboard/mentor",
    icon: GraduationCap,
    roles: ["mentor", "manager"],
  },
  {
    label: "Member Dashboard",
    to: "/dashboard/member",
    icon: UserCog,
    roles: ["member", "mentor", "manager"],
  },
  { label: "Smart Onboarding", to: "/onboarding", icon: Rocket, roles: ["all"], badge: "AI" },
  { label: "Engagement Center", to: "/engagement", icon: TrendingUp, roles: ["manager", "member"], badge: "Live" },
  { label: "Team Formation", to: "/team-formation", icon: UsersRound, roles: ["all"] },
  { label: "Mentor Match", to: "/mentor-match", icon: GraduationCap, roles: ["all"] },
  { label: "Community Assistant", to: "/assistant", icon: BotMessageSquare, roles: ["all"], badge: "24x7" },
  { label: "Events Hub", to: "/events", icon: CalendarRange, roles: ["all"] },
  { label: "DevOrbit", to: "/devorbit", icon: Globe2, roles: ["all"], badge: "New" },
  { label: "Project Discovery", to: "/projects", icon: Compass, roles: ["all"] },
  { label: "Skill Profile", to: "/skills", icon: LineChart, roles: ["all"] },
  { label: "Analytics", to: "/analytics", icon: BarChart3, roles: ["manager"] },
  { label: "Career Coach", to: "/career", icon: Briefcase, roles: ["member", "mentor"], badge: "AI" },
  { label: "AI Agents", to: "/agents", icon: Sparkles, roles: ["manager"], badge: "10" },
  { label: "Leaderboard", to: "/leaderboard", icon: Award, roles: ["all"] },
  { label: "Settings", to: "/settings", icon: Settings, roles: ["all"] },
];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-2xl bg-grad-primary shadow-glow" />
        <div className="absolute inset-1 rounded-xl bg-orbit-panel/80 backdrop-blur flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-orbit-neon" />
        </div>
      </div>
      <div className="leading-tight">
        <div className="font-display text-lg tracking-wide text-white">OrbitOS</div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-orbit-muted">
          Community OS
        </div>
      </div>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebar } = useUI();
  const { user, setRole } = useSession();
  const location = useLocation();
  const navigate = useNavigate();
  const isRoot = location.pathname === "/";
  const isAuth = location.pathname === "/login";

  if (isRoot || isAuth) {
    return <>{children}</>;
  }

  const shownNav = nav.filter(
    (n) => n.roles.includes("all") || n.roles.includes(user.role)
  );

  return (
    <div className="min-h-screen flex">
      <AnimatePresence initial={false}>
        <motion.aside
          key="sidebar"
          initial={false}
          animate={{ width: sidebarOpen ? 288 : 84 }}
          className="relative shrink-0 border-r border-white/10 bg-orbit-panel/60 backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-mesh-1 opacity-40 pointer-events-none" />
          <div className="relative h-full flex flex-col px-4 py-5 gap-4">
            <div className="flex items-center justify-between">
              {sidebarOpen ? (
                <Logo />
              ) : (
                <div className="relative h-10 w-10 mx-auto">
                  <div className="absolute inset-0 rounded-2xl bg-grad-primary shadow-glow" />
                  <div className="absolute inset-1 rounded-xl bg-orbit-panel/80 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-orbit-neon" />
                  </div>
                </div>
              )}
              <button
                onClick={() => setSidebar(!sidebarOpen)}
                className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-orbit-muted hover:text-white transition"
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            </div>

            {sidebarOpen && (
              <div className="mt-1">
                <div className="text-[10px] uppercase tracking-[0.2em] text-orbit-muted mb-2 px-2">
                  View as
                </div>
                <div className="flex rounded-xl border border-white/10 bg-white/5 p-1 gap-1 text-xs">
                  {(["member", "mentor", "manager"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={cn(
                        "flex-1 rounded-lg px-2 py-1.5 capitalize transition",
                        user.role === r
                          ? "bg-grad-primary text-white shadow-glow"
                          : "text-orbit-muted hover:text-white"
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <nav className="flex-1 overflow-y-auto scrollbar-thin -mx-2 px-2 pt-2">
              <ul className="space-y-1">
                {shownNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        className={({ isActive }) =>
                          cn(
                            "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                            isActive
                              ? "bg-white/10 text-white shadow-glow border border-white/10"
                              : "text-orbit-muted hover:text-white hover:bg-white/5 border border-transparent"
                          )
                        }
                      >
                        <Icon className={cn("h-4.5 w-4.5 shrink-0 h-[18px] w-[18px]", "")} />
                        {sidebarOpen && (
                          <>
                            <span className="flex-1">{item.label}</span>
                            {item.badge && (
                              <span className="chip chip-accent !py-0.5 !px-2 !text-[10px]">
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {sidebarOpen && (
              <div className="glass p-3 ring-gradient relative">
                <div className="flex items-center gap-2 text-orbit-neon text-xs font-medium">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Fleet Status
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-orbit-neon" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orbit-cyan" />
                  </span>
                  <span className="text-xs text-orbit-muted">
                    <span className="text-emerald-400">8 active</span> · 2 idle
                  </span>
                </div>
                <button
                  onClick={() => navigate("/agents")}
                  className="mt-2 w-full btn-ghost !py-2 !px-3 !text-xs"
                >
                  Open Agents Gallery
                </button>
              </div>
            )}

            <div className={cn("pt-3 border-t border-white/10 flex items-center gap-3", sidebarOpen ? "" : "justify-center")}>
              <button className="h-10 w-10 shrink-0 rounded-full overflow-hidden ring-2 ring-orbit-violet/40">
                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
              </button>
              {sidebarOpen && (
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{user.name}</div>
                  <div className="text-xs text-orbit-muted truncate">
                    Lvl {user.level} · {user.points.toLocaleString()} pts
                  </div>
                </div>
              )}
              {sidebarOpen && (
                <button
                  onClick={() => navigate("/login")}
                  className="h-8 w-8 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-orbit-muted hover:text-white transition"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </motion.aside>
      </AnimatePresence>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-orbit-panel/40 backdrop-blur-xl">
          <div className="flex items-center gap-3 px-6 py-3">
            <button
              onClick={() => setSidebar(!sidebarOpen)}
              className="lg:hidden h-9 w-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-orbit-muted hover:text-white"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden md:flex items-center gap-2 h-9 w-full max-w-xl rounded-xl border border-white/10 bg-white/5 px-3">
              <Search className="h-4 w-4 text-orbit-muted" />
              <input
                placeholder="Search members, projects, events, docs…  (⌘K)"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-orbit-muted"
              />
              <span className="chip !py-0.5 !px-2 !text-[10px]">
                <Sparkles className="h-3 w-3" /> AI
              </span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1 text-xs">
                {eventsChips.map((c) => (
                  <button
                    key={c.l}
                    onClick={() => navigate(c.t)}
                    className="rounded-lg px-2.5 py-1.5 text-orbit-muted hover:text-white hover:bg-white/10 transition"
                  >
                    {c.l}
                  </button>
                ))}
              </div>
              <button className="relative h-9 w-9 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-orbit-muted hover:text-white hover:bg-white/10 transition">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-orbit-rose" />
              </button>
              <img src={user.avatar} alt="me" className="h-9 w-9 rounded-full object-cover ring-2 ring-orbit-violet/40" />
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 animate-grid-move" />
            <div className="relative px-6 py-6 2xl:px-10 2xl:py-8">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}

const eventsChips = [
  { l: "Dashboard", t: "/dashboard/member" },
  { l: "Events", t: "/events" },
  { l: "Projects", t: "/projects" },
  { l: "Agents", t: "/agents" },
];
