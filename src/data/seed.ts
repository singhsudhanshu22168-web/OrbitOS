import type {
  AIAgent,
  Badge,
  Challenge,
  ChatMessage,
  Community,
  CommunityEvent,
  Course,
  DigitalTwinHackathon,
  EngagementPrediction,
  Job,
  LeaderboardEntry,
  LearningPath,
  ManagerKPIs,
  Milestone,
  Project,
  Roadmap,
  SkillScore,
  User,
  Venue,
} from "@/types";

const names = [
  "Aarav Sharma",
  "Priya Patel",
  "Diego Ramirez",
  "Yuki Tanaka",
  "Amina Diallo",
  "Liam O'Connor",
  "Sofia Rossi",
  "Noah Becker",
  "Zara Khan",
  "Mateo Costa",
  "Chloe Martin",
  "Ethan Park",
  "Maya Rodriguez",
  "Lucas Fischer",
  "Aisha Mohammed",
  "Oliver Wang",
  "Ivy Chen",
  "Kai Novak",
  "Nora Ahmed",
  "Theo Laurent",
  "Isla García",
  "Finn Murphy",
  "Leila Hassan",
  "Arjun Mehta",
];

const roles = ["member", "member", "member", "member", "mentor", "mentor", "member", "manager"] as const;
const chapters = ["North America", "Europe", "India", "SEA", "LATAM", "Africa", "Oceania"];
const timezones = [
  "America/New_York",
  "Europe/London",
  "Asia/Kolkata",
  "Asia/Singapore",
  "America/Sao_Paulo",
  "Africa/Lagos",
  "Australia/Sydney",
  "Europe/Berlin",
  "America/Los_Angeles",
];

const skillPool: SkillScore[] = [
  { name: "TypeScript", category: "language", score: 92, evidence: ["orbit-core", "nebula-ui"] },
  { name: "Python", category: "language", score: 88, evidence: ["ai-pipelines", "data-lake"] },
  { name: "Rust", category: "language", score: 74, evidence: ["wasm-runtime"] },
  { name: "Go", category: "language", score: 80, evidence: ["edge-gateway"] },
  { name: "React", category: "framework", score: 95, evidence: ["orbit-core", "nebula-ui"] },
  { name: "Next.js", category: "framework", score: 90, evidence: ["orbit-core"] },
  { name: "Node.js", category: "framework", score: 86, evidence: ["api-gateway"] },
  { name: "FastAPI", category: "framework", score: 82, evidence: ["ai-pipelines"] },
  { name: "LangChain", category: "framework", score: 79, evidence: ["ai-pipelines"] },
  { name: "AWS", category: "cloud", score: 84, evidence: ["infra-terraform"] },
  { name: "Docker/K8s", category: "cloud", score: 81, evidence: ["infra-terraform"] },
  { name: "PostgreSQL", category: "data", score: 87, evidence: ["api-gateway", "data-lake"] },
  { name: "Redis", category: "data", score: 78, evidence: ["api-gateway"] },
  { name: "PyTorch", category: "data", score: 72, evidence: ["ai-pipelines"] },
  { name: "Leadership", category: "soft", score: 88, evidence: ["mentor-x20"] },
  { name: "Collaboration", category: "soft", score: 90, evidence: ["team-former"] },
];

const pick = <T,>(arr: readonly T[] | T[], n: number): T[] => {
  const out: T[] = [];
  const seen = new Set<number>();
  while (out.length < n) {
    const idx = Math.floor(Math.random() * arr.length);
    if (seen.has(idx)) continue;
    seen.add(idx);
    out.push(arr[idx]);
  }
  return out;
};

const avatarFor = (seed: string) =>
  `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}&backgroundColor=5B5CFF,8B5CF6,22D3EE,0A0B1E`;

export const users: User[] = names.map((n, i) => {
  const skills = pick(skillPool, 4 + (i % 4)).map((s) => ({
    ...s,
    score: Math.max(40, Math.min(98, s.score + Math.round((Math.random() - 0.5) * 20))),
  }));
  const role = i === 0 ? "manager" : i < 4 ? "mentor" : "member";
  const level = 1 + Math.floor(Math.random() * 25);
  return {
    id: `u_${i.toString().padStart(3, "0")}`,
    name: n,
    email: `${n.split(" ")[0].toLowerCase()}@orbit.dev`,
    avatar: avatarFor(n),
    role,
    github: `github.com/${n.split(" ")[0].toLowerCase()}`,
    linkedin: `linkedin.com/in/${n.split(" ").join("").toLowerCase()}`,
    timezone: timezones[i % timezones.length],
    joinedAt: new Date(Date.now() - i * 86400000 * 4).toISOString(),
    points: level * 240 + Math.floor(Math.random() * 2000),
    level,
    badges: [],
    skills,
    experience: (["beginner", "intermediate", "advanced", "expert"] as const)[i % 4],
    goals: pick(
      ["Master Rust", "Land ML role", "Build startup", "Lead OSS project", "Speak at conference", "Get AWS cert", "Contribute to Linux", "Learn systems design"],
      3
    ),
    bio: "Building the future of community intelligence, one pull request at a time.",
    chapter: chapters[i % chapters.length],
  };
});

// Seed badges for first 12 users
const badgeTemplates = [
  { name: "First PR", icon: "code", description: "Merged your first pull request" },
  { name: "Onboarded", icon: "sparkles", description: "Completed AI onboarding" },
  { name: "Hackathon Winner", icon: "trophy", description: "Won a global hackathon" },
  { name: "Mentor Pro", icon: "graduation", description: "Mentored 10+ members" },
  { name: "Community Builder", icon: "users", description: "Onboarded 25 members" },
  { name: "OSS Legend", icon: "star", description: "1,000+ contributions" },
  { name: "Speaker", icon: "mic", description: "Spoke at a community event" },
  { name: "Speed Runner", icon: "zap", description: "Completed challenge in < 24h" },
];
users.forEach((u, i) => {
  u.badges = pick(badgeTemplates, 2 + (i % 4)).map((b, j) => ({
    id: `b_${u.id}_${j}`,
    name: b.name,
    icon: b.icon,
    description: b.description,
    earnedAt: new Date(Date.now() - j * 86400000 * 10).toISOString(),
  }));
});

export const currentUser: User = {
  ...users[0],
  role: "manager",
  name: "You — Orion Admin",
  email: "you@orbit.dev",
};

// ── Manager KPIs ──────────────────────────────────────────────────────
export const managerKPIs: ManagerKPIs = {
  totalMembers: 4826,
  activeMembers: 3127,
  inactiveMembers: 1699,
  weeklyEngagement: 72.4,
  eventAttendanceRate: 81.3,
  mentorMatchRate: 78.6,
  teamSuccessRate: 86.1,
  chapterGrowthMoM: 12.8,
  kpiTrend: Array.from({ length: 12 }, (_, i) => ({
    label: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
    value: 240 + i * 32 + Math.round(Math.sin(i) * 40),
  })),
};

// ── AI Agents ─────────────────────────────────────────────────────────
export const agents: AIAgent[] = [
  {
    id: "onboarding",
    name: "Onboarding Agent",
    description: "Welcomes new members, scans GitHub/LinkedIn, crafts personalised roadmaps.",
    icon: "sparkles",
    status: "running",
    active: true,
    lastAction: "Onboarded 4 new members into EU chapter",
    lastRunAt: "2 minutes ago",
    weeklyActions: 127,
    color: "from-indigo-500 to-violet-500",
  },
  {
    id: "engagement",
    name: "Engagement Prediction",
    description: "Forecasts churn, nudges members, launches weekly challenges.",
    icon: "pulse",
    status: "running",
    active: true,
    lastAction: "Flagged 23 at-risk members, nudged 112",
    lastRunAt: "47 minutes ago",
    weeklyActions: 842,
    color: "from-rose-500 to-amber-500",
  },
  {
    id: "team-formation",
    name: "Hackathon Team Agent",
    description: "Auto-balances teams using skills, timezone, collab history.",
    icon: "users-round",
    status: "running",
    active: true,
    lastAction: "Formed 14 teams for GlobalHack 2026",
    lastRunAt: "3 hours ago",
    weeklyActions: 63,
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "mentor-match",
    name: "Mentor Match Agent",
    description: "Matches mentees to mentors using domain, goals, ratings, availability.",
    icon: "handshake",
    status: "idle",
    active: true,
    lastAction: "Matched 38 pairs in India chapter",
    lastRunAt: "6 hours ago",
    weeklyActions: 204,
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "faq",
    name: "FAQ Assistant (RAG)",
    description: "24×7 conversational assistant for docs, rules, onboarding.",
    icon: "bot",
    status: "running",
    active: true,
    lastAction: "Answered 317 questions with 96% satisfaction",
    lastRunAt: "Just now",
    weeklyActions: 2841,
    color: "from-cyan-500 to-sky-500",
  },
  {
    id: "event-intel",
    name: "Event Intelligence",
    description: "Ranks hackathons/workshops/webinars to each member's stack.",
    icon: "calendar-range",
    status: "running",
    active: true,
    lastAction: "Recommended 1,284 personalised events",
    lastRunAt: "1 hour ago",
    weeklyActions: 512,
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "learning-coach",
    name: "Learning Coach Agent",
    description: "Builds learning paths, courses, certifications.",
    icon: "book-open",
    status: "idle",
    active: true,
    lastAction: "Updated 94 personal learning paths",
    lastRunAt: "5 hours ago",
    weeklyActions: 318,
    color: "from-sky-500 to-indigo-500",
  },
  {
    id: "project-discovery",
    name: "Project Discovery",
    description: "Matches members to OSS, startup, research projects by skill level.",
    icon: "compass",
    status: "running",
    active: true,
    lastAction: "Surfaced 284 high-fit projects",
    lastRunAt: "2 hours ago",
    weeklyActions: 417,
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    id: "analytics",
    name: "Analytics Agent",
    description: "Produces weekly KPI digest, anomaly detection, chapter compare.",
    icon: "bar-chart",
    status: "idle",
    active: true,
    lastAction: "Published Monday weekly digest",
    lastRunAt: "Yesterday",
    weeklyActions: 32,
    color: "from-teal-500 to-emerald-500",
  },
  {
    id: "career-coach",
    name: "Career Coach Agent",
    description: "Recommends internships, jobs, resume improvements, OSS CV builders.",
    icon: "briefcase",
    status: "running",
    active: true,
    lastAction: "Reviewed 54 resumes, placed 9 candidates",
    lastRunAt: "90 minutes ago",
    weeklyActions: 197,
    color: "from-indigo-500 to-cyan-500",
  },
];

// ── Roadmap ───────────────────────────────────────────────────────────
export const roadmap: Roadmap = {
  id: "rm_001",
  title: "Full-Stack AI Engineer Path",
  milestones: [
    {
      id: "m1",
      title: "Foundations of TS & React",
      description: "Nail the essentials with 4 core projects.",
      status: "done",
      dueDate: "2026-02-01",
      skills: ["TypeScript", "React"],
    },
    {
      id: "m2",
      title: "Ship a Next.js SaaS",
      description: "Build, deploy, and iterate on a real product.",
      status: "in-progress",
      dueDate: "2026-08-15",
      skills: ["Next.js", "PostgreSQL", "AWS"],
    },
    {
      id: "m3",
      title: "LLM Orchestration with LangChain",
      description: "RAG pipelines, agents, eval harness.",
      status: "upcoming",
      dueDate: "2026-11-01",
      skills: ["LangChain", "Python", "PyTorch"],
    },
    {
      id: "m4",
      title: "Lead an OSS project",
      description: "Found or maintain a 1k+ star repository.",
      status: "locked",
      dueDate: "2027-02-01",
      skills: ["Leadership", "Collaboration"],
    },
  ],
  recommendedChannels: ["#ai-builders", "#frontend", "#devops", "#open-source", "#career"],
  recommendedMentorId: "u_001",
};

// ── Engagement ────────────────────────────────────────────────────────
export const engagementPredictions: EngagementPrediction[] = users
  .slice(5, 5 + 8)
  .map((u, i) => ({
    memberId: u.id,
    memberName: u.name,
    avatar: u.avatar,
    riskScore: Math.round(50 + i * 5.5),
    lastActive: `${1 + i} day${i > 0 ? "s" : ""} ago`,
    suggestedAction: pick(
      [
        "Invite to frontend weekly hack",
        "Assign friendly mentor check-in",
        "Recommend trending OSS project",
        "Send challenge participation nudge",
      ],
      1
    )[0],
    chapter: u.chapter,
  }));

export const challenges: Challenge[] = [
  {
    id: "c1",
    title: "7-Day RAG Sprint",
    description: "Build a RAG-powered chatbot over any open dataset.",
    points: 750,
    startAt: "2026-07-20",
    endAt: "2026-07-27",
    participants: 412,
    skills: ["LangChain", "Python", "PostgreSQL"],
  },
  {
    id: "c2",
    title: "Orbit UI Rebuild",
    description: "Recreate any OrbitOS glass panel in your stack of choice.",
    points: 400,
    startAt: "2026-07-24",
    endAt: "2026-07-31",
    participants: 198,
    skills: ["React", "CSS", "Design"],
  },
  {
    id: "c3",
    title: "OSS 10 PRs Challenge",
    description: "Land 10 pull requests across community projects.",
    points: 1200,
    startAt: "2026-07-01",
    endAt: "2026-07-31",
    participants: 267,
    skills: ["Git", "Collaboration"],
  },
];

export const leaderboard: LeaderboardEntry[] = users.slice(1).map((u, i) => ({
  rank: i + 1,
  userId: u.id,
  name: u.name,
  avatar: u.avatar,
  points: u.points + Math.floor(Math.random() * 4000),
  level: u.level,
  weeklyDelta: Math.round((Math.random() - 0.3) * 12),
  chapter: u.chapter,
}));
leaderboard.sort((a, b) => b.points - a.points);
leaderboard.forEach((e, i) => (e.rank = i + 1));

// ── Teams ─────────────────────────────────────────────────────────────
export const hackathonTeams = [
  {
    id: "t1",
    name: "Nebula Coders",
    members: pick(users, 4),
    matchScore: 92,
    skillCoverage: pick(skillPool, 5),
    timezoneSpan: 6,
  },
  {
    id: "t2",
    name: "QuantaLoop",
    members: pick(users.filter((u) => u.id !== "u_000"), 4),
    matchScore: 88,
    skillCoverage: pick(skillPool, 5),
    timezoneSpan: 4,
  },
  {
    id: "t3",
    name: "Midnight Forge",
    members: pick(users.filter((u) => u.id !== "u_000" && u.id !== "u_001"), 4),
    matchScore: 81,
    skillCoverage: pick(skillPool, 5),
    timezoneSpan: 9,
  },
  {
    id: "t4",
    name: "Aurora AI",
    members: pick(users.filter((u) => !["u_000", "u_001", "u_002"].includes(u.id)), 4),
    matchScore: 95,
    skillCoverage: pick(skillPool, 5),
    timezoneSpan: 2,
  },
  {
    id: "t5",
    name: "Echo Protocol",
    members: pick(users.filter((u) => !["u_000", "u_001", "u_002", "u_003"].includes(u.id)), 4),
    matchScore: 79,
    skillCoverage: pick(skillPool, 5),
    timezoneSpan: 11,
  },
  {
    id: "t6",
    name: "Hyperion Labs",
    members: pick(users.filter((u) => !["u_000", "u_001", "u_002", "u_003", "u_004"].includes(u.id)), 4),
    matchScore: 86,
    skillCoverage: pick(skillPool, 5),
    timezoneSpan: 5,
  },
];

// ── Mentor Matches ────────────────────────────────────────────────────
export const mentorMatches = users
  .filter((u) => u.role === "mentor")
  .map((m, i) => ({
    mentor: m,
    matchScore: 78 + i * 5,
    skillOverlap: pick(["TypeScript", "React", "AWS", "LangChain", "Python", "Rust", "PostgreSQL"], 3 + (i % 2)),
    domainFit: ["Full-stack AI", "Systems & Infra", "ML Research", "Community Growth", "Open Source Strategy"][i % 5],
    availability: (["high", "medium", "low"] as const)[i % 3],
    rating: 4.4 + Math.random() * 0.5,
    reviewCount: 18 + i * 11,
  }));

// ── Events ────────────────────────────────────────────────────────────
const eventTitles = [
  ["GlobalHack 2026", "hackathon"],
  ["RAG from Scratch Workshop", "workshop"],
  ["Europe Meetup · Berlin", "meetup"],
  ["State of LLMs Webinar", "webinar"],
  ["OSS Sprint · Docs Week", "open-source"],
  ["AI Agents Hackathon", "hackathon"],
  ["Intro to Rust", "workshop"],
  ["India Meetup · Bengaluru", "meetup"],
  ["LIVE: Shipping to Prod", "webinar"],
  ["Hacktoberfest Prep", "open-source"],
  ["Systems Design Sprint", "workshop"],
  ["SEA Virtual Mixer", "meetup"],
] as const;
export const events: CommunityEvent[] = eventTitles.map(([title, type], i) => ({
  id: `e_${i}`,
  title,
  type,
  startAt: new Date(Date.now() + (i + 1) * 86400000 * (1 + i)).toISOString(),
  endAt: new Date(Date.now() + (i + 1) * 86400000 * (1 + i) + 86400000 * 1.5).toISOString(),
  location: ["Berlin, DE", "Online", "Bengaluru, IN", "NYC, USA", "Remote", "Singapore"][i % 6],
  image: `https://images.unsplash.com/${
    ["photo-1540575467063-178a50c2df87","photo-1519389950473-47ba0277781c","photo-1531482615713-2afd69097998","photo-1496181133206-80ce9b88a853","photo-1517245386807-bb43f82c33c4","photo-1454165804606-c3d57bc86b40"][i % 6]
  }?auto=format&fit=crop&w=900&q=70`,
  tags: pick(["AI/ML", "Web", "Systems", "DevOps", "OSS", "Rust", "TS", "Python", "Cloud"], 3),
  aiMatchScore: 70 + Math.round(Math.random() * 28),
  rsvpCount: 120 + Math.floor(Math.random() * 900),
  description: "A carefully curated, AI-matched experience designed for builders, hackers, and lifelong learners.",
  host: ["Orbit HQ", "Europe Chapter", "India Chapter", "NA Chapter", "Mentor Guild"][i % 5],
}));

// ── Projects ──────────────────────────────────────────────────────────
const projectTitles: [string, Project["kind"], string[]][] = [
  ["orbit-core", "open-source", ["TypeScript", "Next.js", "Tailwind"]],
  ["nebula-ui", "open-source", ["React", "RSC", "Design"]],
  ["pipecat-ai", "open-source", ["Python", "LangChain", "RAG"]],
  ["edge-gateway", "open-source", ["Go", "Cloud", "K8s"]],
  ["lumen-learn", "startup", ["Next.js", "PostgreSQL", "Stripe"]],
  ["pulse-sensing", "research", ["PyTorch", "Data", "CV"]],
  ["community-bot", "community", ["Node.js", "Discord", "TS"]],
  ["solar-tracker", "research", ["Embedded", "C++", "IoT"]],
  ["quanta-commerce", "startup", ["Next.js", "Stripe", "TS"]],
  ["wasm-runtime", "open-source", ["Rust", "WASM"]],
  ["hackmap", "community", ["React", "Mapbox", "TS"]],
  ["privacy-vault", "startup", ["Rust", "Crypto"]],
];
export const projects: Project[] = projectTitles.map(
  ([title, kind, languages], i) => ({
    id: `p_${i}`,
    title,
    kind,
    description:
      "A high-impact project carefully aligned to your skill trajectory. Features clean code, active maintainers, and friendly on-ramp issues.",
    languages,
    topics: pick(
      ["AI", "DX", "Performance", "Security", "Accessibility", "DevTools", "Community", "Data"],
      3
    ),
    skillLevel: (["beginner", "intermediate", "advanced"] as const)[i % 3],
    stars: 37 + Math.floor(Math.random() * 8000),
    contributors: 4 + Math.floor(Math.random() * 120),
    activitySparkline: Array.from({ length: 14 }, () => Math.floor(Math.random() * 20)),
    repoUrl: `github.com/orbit/${title}`,
    aiMatchScore: 68 + Math.round(Math.random() * 30),
    owner: users[i % users.length].name,
  })
);

// ── Assistant Chat ────────────────────────────────────────────────────
export const initialChatMessages: ChatMessage[] = [
  {
    id: "cm0",
    role: "system",
    content: "You are OrbitAI, a 24x7 community assistant. Be concise, helpful, cite docs.",
    createdAt: new Date(Date.now() - 3600_000).toISOString(),
  },
  {
    id: "cm1",
    role: "assistant",
    content:
      "Hey! I'm OrbitAI — I know every corner of the community docs, rules, and events. Ask me anything, or try a question below 👇",
    createdAt: new Date(Date.now() - 3500_000).toISOString(),
    suggestions: [
      "How do I join a chapter?",
      "Explain hackathon team rules",
      "What mentor should I pick?",
      "Show upcoming TS workshops",
    ],
  },
];

// ── Learning Paths / Courses / Jobs ───────────────────────────────────
export const learningPaths: LearningPath[] = [
  {
    id: "lp1",
    topic: "LLM App Developer",
    title: "From Zero → RAG → Multi-Agent",
    duration: "12 weeks",
    aiMatch: 96,
    steps: [
      { title: "Python + API fundamentals", status: "done" },
      { title: "Embeddings & Vector DBs", status: "done" },
      { title: "LangChain from scratch", status: "current" },
      { title: "RAG evaluation harness", status: "next" },
      { title: "Production agent patterns", status: "locked" },
      { title: "Capstone AI product launch", status: "locked" },
    ],
  },
  {
    id: "lp2",
    topic: "Cloud Native Engineer",
    title: "Containers → K8s → Platform",
    duration: "10 weeks",
    aiMatch: 88,
    steps: [
      { title: "Docker fundamentals", status: "done" },
      { title: "Kubernetes core", status: "current" },
      { title: "Terraform + IaC", status: "next" },
      { title: "Observability stack", status: "locked" },
      { title: "Platform engineering capstone", status: "locked" },
    ],
  },
  {
    id: "lp3",
    topic: "Rust Systems",
    title: "Ownership → Async → WASM",
    duration: "14 weeks",
    aiMatch: 81,
    steps: [
      { title: "The Rust book + excercism", status: "current" },
      { title: "Tokio + async patterns", status: "next" },
      { title: "FFI + WASM interop", status: "locked" },
      { title: "Ship a CLI to crates.io", status: "locked" },
    ],
  },
];

export const courses: Course[] = [
  {
    id: "co1",
    title: "Full-Stack LLM Apps",
    provider: "deeplearning.ai",
    duration: "14h",
    level: "Intermediate",
    rating: 4.9,
    aiMatch: 97,
    skills: ["LangChain", "RAG", "Next.js"],
  },
  {
    id: "co2",
    title: "Modern React Server Components",
    provider: "Frontend Masters",
    duration: "8h",
    level: "Advanced",
    rating: 4.8,
    aiMatch: 92,
    skills: ["Next.js", "React", "TypeScript"],
  },
  {
    id: "co3",
    title: "AWS Certified Developer",
    provider: "AWS",
    duration: "20h",
    level: "Associate",
    rating: 4.7,
    aiMatch: 84,
    skills: ["AWS", "Cloud"],
  },
  {
    id: "co4",
    title: "Rust for Systems Programmers",
    provider: "O'Reilly",
    duration: "16h",
    level: "Advanced",
    rating: 4.8,
    aiMatch: 79,
    skills: ["Rust", "Systems"],
  },
];

export const jobs: Job[] = [
  {
    id: "j1",
    role: "AI Platform Engineer (Intern)",
    company: "Orbit Labs",
    location: "Remote · EU/US",
    type: "Internship",
    salary: "$7k–$9k / mo",
    aiMatch: 96,
    skills: ["TS", "Next.js", "LangChain"],
  },
  {
    id: "j2",
    role: "Senior Full-Stack Engineer",
    company: "Nebula Cloud",
    location: "Berlin · Hybrid",
    type: "Full-time",
    salary: "€95k–€125k",
    aiMatch: 91,
    skills: ["React", "Go", "AWS"],
  },
  {
    id: "j3",
    role: "ML Research Engineer",
    company: "QuantaMind",
    location: "Remote · Global",
    type: "Full-time",
    salary: "$150k–$210k",
    aiMatch: 85,
    skills: ["PyTorch", "Python", "CUDA"],
  },
  {
    id: "j4",
    role: "Rust SDK Engineer",
    company: "Hyperion Systems",
    location: "Remote",
    type: "Contract",
    salary: "$120/hr",
    aiMatch: 78,
    skills: ["Rust", "WASM", "SDKs"],
  },
];

// ── Contribution Heatmap (52 weeks × 7 days) ──────────────────────────
export function contributionHeatmap(): number[][] {
  const weeks = 52;
  const days = 7;
  const grid: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const row: number[] = [];
    for (let d = 0; d < days; d++) {
      const v = Math.random();
      if (v < 0.4) row.push(0);
      else if (v < 0.7) row.push(1);
      else if (v < 0.85) row.push(2);
      else if (v < 0.95) row.push(3);
      else row.push(4);
    }
    grid.push(row);
  }
  return grid;
}

// ── Chapter Growth ────────────────────────────────────────────────────
export const chapterGrowth = chapters.map((c, i) => ({
  chapter: c,
  members: 300 + Math.round(Math.sin(i) * 150 + i * 90 + 180),
  active: Math.round((0.55 + Math.random() * 0.25) * (300 + i * 90)),
  growth: 4 + Math.round(Math.random() * 14),
}));

// ── DevOrbit: Communities ────────────────────────────────────────────
export const communities: Community[] = [
  {
    id: "c1",
    name: "React Builders Guild",
    description: "Frontend engineers shipping production React & Next.js at scale.",
    category: "tech",
    memberCount: 4820,
    city: "Bengaluru",
    tags: ["React", "Next.js", "TypeScript"],
    color: "from-indigo-500/30 to-violet-500/30",
    activeHackathons: 2,
    growth: 12.4,
    joined: true,
  },
  {
    id: "c2",
    name: "AI/ML Collective",
    description: "Applied ML practitioners running paper reading groups and model jams.",
    category: "ai-ml",
    memberCount: 6210,
    city: "San Francisco",
    tags: ["PyTorch", "LLMs", "MLOps"],
    color: "from-cyan-500/30 to-sky-500/30",
    activeHackathons: 3,
    growth: 18.7,
    joined: true,
  },
  {
    id: "c3",
    name: "Open Source Foundry",
    description: "Maintainers and contributors coordinating across community-owned repos.",
    category: "opensource",
    memberCount: 3140,
    city: "Berlin",
    tags: ["Git", "CI/CD", "Maintainership"],
    color: "from-emerald-500/30 to-teal-500/30",
    activeHackathons: 1,
    growth: 7.1,
    joined: false,
  },
  {
    id: "c4",
    name: "Design Systems Circle",
    description: "Product designers and design engineers pairing on shared UI kits.",
    category: "design",
    memberCount: 2270,
    city: "London",
    tags: ["Figma", "Tokens", "A11y"],
    color: "from-rose-500/30 to-pink-500/30",
    activeHackathons: 0,
    growth: 5.6,
    joined: false,
  },
  {
    id: "c5",
    name: "Founders & Builders",
    description: "Early-stage startup founders trading playbooks and pitch feedback.",
    category: "startup",
    memberCount: 1980,
    city: "Singapore",
    tags: ["Fundraising", "GTM", "Product"],
    color: "from-amber-500/30 to-orange-500/30",
    activeHackathons: 1,
    growth: 9.8,
    joined: false,
  },
  {
    id: "c6",
    name: "Web3 Builders Node",
    description: "Smart contract and protocol engineers running audited hack sprints.",
    category: "web3",
    memberCount: 2650,
    city: "Lisbon",
    tags: ["Solidity", "Rust", "Protocols"],
    color: "from-violet-500/30 to-fuchsia-500/30",
    activeHackathons: 2,
    growth: 14.2,
    joined: false,
  },
  {
    id: "c7",
    name: "Indie GameDev Guild",
    description: "Solo and small-team devs shipping games with weekly game jams.",
    category: "gamedev",
    memberCount: 1540,
    city: "Tokyo",
    tags: ["Unity", "Godot", "Pixel Art"],
    color: "from-orange-500/30 to-rose-500/30",
    activeHackathons: 1,
    growth: 11.0,
    joined: false,
  },
  {
    id: "c8",
    name: "Campus Innovators Network",
    description: "Student chapters across universities running micro-hackathons.",
    category: "student",
    memberCount: 5390,
    city: "Delhi NCR",
    tags: ["Students", "Bootcamps", "First PRs"],
    color: "from-sky-500/30 to-indigo-500/30",
    activeHackathons: 4,
    growth: 21.3,
    joined: true,
  },
];

// ── DevOrbit: Venues (Knowledge Hubs & Workshop Spaces) ────────────────
export const venues: Venue[] = [
  {
    id: "v1",
    name: "Orbit Knowledge Hub — Indiranagar",
    type: "knowledge-hub",
    city: "Bengaluru",
    address: "100ft Road, Indiranagar",
    capacity: 220,
    amenities: ["Wi-Fi 1Gbps", "Livestream rig", "Breakout pods", "24x7 access"],
    rating: 4.8,
    pricePerDay: 450,
    availableSlots: ["Aug 2", "Aug 9", "Aug 16", "Aug 23"],
  },
  {
    id: "v2",
    name: "The Loft Workshop Space",
    type: "workshop-space",
    city: "San Francisco",
    address: "SoMa District",
    capacity: 80,
    amenities: ["Whiteboards", "3D printers", "Solder bench", "Catering"],
    rating: 4.6,
    pricePerDay: 620,
    availableSlots: ["Aug 4", "Aug 11", "Aug 18"],
  },
  {
    id: "v3",
    name: "Foundry Coworking Deck",
    type: "coworking",
    city: "Berlin",
    address: "Kreuzberg",
    capacity: 140,
    amenities: ["Standing desks", "Podcast booth", "Rooftop terrace"],
    rating: 4.5,
    pricePerDay: 380,
    availableSlots: ["Aug 5", "Aug 12", "Aug 19", "Aug 26"],
  },
  {
    id: "v4",
    name: "Nova Auditorium",
    type: "auditorium",
    city: "London",
    address: "South Bank",
    capacity: 500,
    amenities: ["Tiered seating", "AV production", "Green room", "Simulcast"],
    rating: 4.9,
    pricePerDay: 1400,
    availableSlots: ["Aug 9", "Aug 23"],
  },
  {
    id: "v5",
    name: "Orbit Knowledge Hub — Marina Bay",
    type: "knowledge-hub",
    city: "Singapore",
    address: "Marina Bay Financial Centre",
    capacity: 180,
    amenities: ["Wi-Fi 1Gbps", "Recording studio", "Mentor lounge"],
    rating: 4.7,
    pricePerDay: 510,
    availableSlots: ["Aug 3", "Aug 10", "Aug 17"],
  },
  {
    id: "v6",
    name: "Campus Innovation Lab",
    type: "workshop-space",
    city: "Delhi NCR",
    address: "Cyber Hub, Gurugram",
    capacity: 260,
    amenities: ["Hackathon kits", "Power strips per bench", "Snack bar"],
    rating: 4.4,
    pricePerDay: 300,
    availableSlots: ["Aug 2", "Aug 9", "Aug 16", "Aug 23", "Aug 30"],
  },
];

// ── DevOrbit: Digital Twin Hackathons ───────────────────────────────────
export const digitalTwinHackathons: DigitalTwinHackathon[] = [
  {
    id: "dt1",
    communityId: "c1",
    title: "React Render Rumble",
    theme: "Performance-first UI at scale",
    date: "2026-08-16",
    venueId: "v1",
    teamSize: 4,
    expectedParticipants: 120,
    status: "scheduled",
    invitedMemberIds: pick(users, 6).map((u) => u.id),
  },
  {
    id: "dt2",
    communityId: "c2",
    title: "LLM Agents Sprint",
    theme: "Build a multi-tool AI agent in 24h",
    date: "2026-08-23",
    venueId: "v2",
    teamSize: 3,
    expectedParticipants: 90,
    status: "live",
    invitedMemberIds: pick(users, 6).map((u) => u.id),
  },
  {
    id: "dt3",
    communityId: "c8",
    title: "Campus First Hack",
    theme: "First open-source contribution weekend",
    date: "2026-09-06",
    venueId: "v6",
    teamSize: 4,
    expectedParticipants: 260,
    status: "draft",
    invitedMemberIds: pick(users, 4).map((u) => u.id),
  },
];

export { skillPool };
