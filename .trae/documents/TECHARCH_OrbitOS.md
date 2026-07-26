# Technical Architecture Document — OrbitOS

## 1. Architecture Design

```mermaid
flowchart TB
    subgraph UI_Layer["Frontend · Next.js 14 (App Router)"]
        direction LR
        L["Landing / Auth"]
        MD["Manager Dashboard"]
        MTD["Mentor Dashboard"]
        MBD["Member Dashboard"]
        ON["Onboarding Wizard"]
        EC["Engagement Center"]
        TF["Team Formation"]
        MM["Mentor Match"]
        CAI["AI Community Assistant"]
        EV["Events Hub"]
        PJ["Projects Hub"]
        SK["Skill Profile"]
        AN["Analytics"]
        CC["Career Coach"]
        AG["AI Agents Gallery"]
    end

    subgraph State["State & UX Layer"]
        TK["TanStack Query (Server State)"]
        ZS["Zustand (UI State)"]
        MT["Motion (Animations)"]
        CH["Recharts / D3 (Charts)"]
    end

    subgraph AI["AI Agent Layer"]
        A1["Onboarding AI Agent"]
        A2["Engagement Prediction Agent"]
        A3["Hackathon Team Agent"]
        A4["Mentor Match Agent"]
        A5["FAQ Assistant Agent (RAG)"]
        A6["Event Intelligence Agent"]
        A7["Learning Coach Agent"]
        A8["Project Discovery Agent"]
        A9["Analytics Agent"]
        A10["Career Coach Agent"]
    end

    subgraph Services["Backend Services (Node.js / FastAPI)"]
        REST["REST / tRPC API"]
        AUTH["Clerk / Auth.js"]
        INT["Integrations: GitHub · LinkedIn · Discord · Slack · Luma · Calendar"]
        SCH["Schedule / Cron Engine"]
    end

    subgraph Data["Data & Storage"]
        PG["PostgreSQL (Primary)"]
        RD["Redis (Cache + Sessions)"]
        VEC["Vector DB (pgvector / Pinecone)"]
        EMB["Embedding Search (OpenAI)"]
    end

    subgraph LLM["LLM / Orchestration"]
        OAI["OpenAI GPT-4o / o1"]
        LC["LangChain"]
        RAG["RAG Pipeline"]
    end

    UI_Layer --> TK
    UI_Layer --> ZS
    TK --> REST
    REST --> AUTH
    REST --> INT
    REST --> SCH
    REST --> PG
    REST --> RD
    REST --> AI
    AI --> LC
    LC --> OAI
    LC --> VEC
    VEC --> EMB
    CHART["Charts Engine"] --> CH
    UI_Layer --> MT
    UI_Layer --> CHART
```

## 2. Technology Description

- **Frontend Framework**: Next.js 14 (App Router) + React 18 + TypeScript (strict mode)
- **Styling**: Tailwind CSS v3 + Tailwind CSS Animate + custom CSS variables for glassmorphism tokens
- **Build Tool**: Vite via Next.js Turbopack
- **State Management**: Zustand for client UI, TanStack Query (React Query) for server/cached state
- **Charts & Visualization**: Recharts (line, bar, pie, radar, area) + lightweight custom SVG heatmaps
- **Animations**: Framer Motion (page transitions, staggered reveals, hover lifts) + CSS keyframes for background loops
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form + Zod schemas
- **Date & Time**: date-fns (timezone-aware, locale-friendly)
- **Authentication UI**: Auth.js / Clerk-compatible login page + role-gated middleware
- **Backend (mock/local first)**: Next.js Route Handlers + mock data repositories, swapable to Express/FastAPI later
- **Database (for demo)**: In-memory store + seed data; schema designed for PostgreSQL with pgvector
- **AI Simulation**: Client-side deterministic AI response templates + setTimeout latency to emulate real LLM behavior, with clean adapter hooks to plug OpenAI/GPT + LangChain later
- **Integrations**: Placeholder UI + adapter interfaces for GitHub, LinkedIn, Discord, Slack, Luma, Google Calendar (stub API clients)

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| `/` | Landing page with hero, features, login CTAs |
| `/login` | Login screen with GitHub / LinkedIn / email options |
| `/onboarding` | Multi-step AI-powered onboarding wizard |
| `/dashboard/manager` | Community Manager bento dashboard + KPIs + Agents panel |
| `/dashboard/mentor` | Mentor dashboard — mentees, sessions, ratings, availability |
| `/dashboard/member` | Member dashboard — roadmap, AI coach pill, skill overview |
| `/onboarding/ai` | (sub-flow) AI conversational onboarding terminal |
| `/engagement` | Inactivity prediction, weekly challenges, leaderboard |
| `/team-formation` | Hackathon/project team builder with multi-factor match |
| `/mentor-match` | Mentor catalog with match scores and request flow |
| `/assistant` | 24×7 AI community assistant chat with RAG citations |
| `/events` | Events hub — personalized picks, filters, timeline, RSVP |
| `/projects` | Project discovery hub — OSS / community / startup / research |
| `/skills` | Skill profile — radar, repos, certificates, hackathons, heatmap |
| `/analytics` | Community analytics — multi-chart grid, chapter KPI compare |
| `/career` | Career & learning coach — paths, courses, jobs, resume AI |
| `/agents` | AI agents gallery — 10 specialized agents with controls + metrics |
| `/settings` | Account, integrations (GitHub/LinkedIn), preferences |

## 4. API Definitions (TypeScript Interfaces)

```typescript
// ── Core Domain Types ──────────────────────────────────────────────────
export type Role = "manager" | "mentor" | "member";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  github?: string;
  linkedin?: string;
  timezone: string;
  joinedAt: string;
  points: number;
  level: number;
  badges: Badge[];
  skills: SkillScore[];
  experience: "beginner" | "intermediate" | "advanced" | "expert";
  goals: string[];
  bio: string;
}

export interface SkillScore {
  name: string;
  category: "language" | "framework" | "cloud" | "data" | "soft";
  score: number; // 0-100
  evidence: string[]; // repo names, hackathons, certs
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  earnedAt: string;
  description: string;
}

// ── Dashboard / KPIs ───────────────────────────────────────────────────
export interface ManagerKPIs {
  totalMembers: number;
  activeMembers: number;
  inactiveMembers: number;
  weeklyEngagement: number;
  eventAttendanceRate: number;
  mentorMatchRate: number;
  teamSuccessRate: number;
  chapterGrowthMoM: number;
  kpiTrend: { label: string; value: number }[];
}

// ── AI Agents ──────────────────────────────────────────────────────────
export type AgentId =
  | "onboarding"
  | "engagement"
  | "team-formation"
  | "mentor-match"
  | "faq"
  | "event-intel"
  | "learning-coach"
  | "project-discovery"
  | "analytics"
  | "career-coach";

export interface AIAgent {
  id: AgentId;
  name: string;
  description: string;
  icon: string;
  status: "idle" | "running" | "paused";
  active: boolean;
  lastAction: string;
  lastRunAt: string;
  weeklyActions: number;
}

// ── Onboarding ─────────────────────────────────────────────────────────
export interface OnboardingMessage {
  id: string;
  sender: "ai" | "member";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export interface Roadmap {
  id: string;
  title: string;
  milestones: Milestone[];
  recommendedChannels: string[];
  recommendedMentorId?: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: "locked" | "upcoming" | "in-progress" | "done";
  dueDate: string;
  skills: string[];
}

// ── Engagement ─────────────────────────────────────────────────────────
export interface EngagementPrediction {
  memberId: string;
  memberName: string;
  avatar: string;
  riskScore: number; // 0-100, higher = more likely to churn
  lastActive: string;
  suggestedAction: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  startAt: string;
  endAt: string;
  participants: number;
  skills: string[];
}

// ── Team Formation ─────────────────────────────────────────────────────
export interface HackathonTeam {
  id: string;
  name: string;
  members: User[];
  matchScore: number;
  skillCoverage: SkillScore[];
  timezoneSpan: number; // hours
}

export interface TeamMatchCriteria {
  teamSize: number;
  minDiversity: number;
  timezoneTolerance: number;
  weightSkills: number;
  weightTimezone: number;
  weightExperience: number;
  weightCollabHistory: number;
}

// ── Mentor Matching ────────────────────────────────────────────────────
export interface MentorMatch {
  mentor: User;
  matchScore: number;
  skillOverlap: string[];
  domainFit: string;
  availability: "high" | "medium" | "low";
  rating: number;
  reviewCount: number;
}

// ── Events ─────────────────────────────────────────────────────────────
export type EventType =
  | "hackathon"
  | "workshop"
  | "meetup"
  | "webinar"
  | "open-source";

export interface CommunityEvent {
  id: string;
  title: string;
  type: EventType;
  startAt: string;
  endAt: string;
  location: string;
  image: string;
  tags: string[];
  aiMatchScore: number;
  rsvpCount: number;
  description: string;
}

// ── Projects ───────────────────────────────────────────────────────────
export type ProjectKind =
  | "open-source"
  | "community"
  | "startup"
  | "research";

export interface Project {
  id: string;
  title: string;
  kind: ProjectKind;
  description: string;
  languages: string[];
  topics: string[];
  skillLevel: "beginner" | "intermediate" | "advanced";
  stars: number;
  contributors: number;
  activitySparkline: number[];
  repoUrl?: string;
  aiMatchScore: number;
}

// ── Analytics ──────────────────────────────────────────────────────────
export interface AnalyticsSeries {
  label: string;
  data: { label: string; value: number }[];
}

// ── Response Envelopes ────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  meta?: { page?: number; pageSize?: number; total?: number };
  error?: string;
}
```

## 5. Server Architecture Diagram (Next.js App Router + API Route Handlers)

```mermaid
flowchart LR
    subgraph Middleware["Next.js Middleware"]
        MW["Auth + Role Guard"]
    end

    subgraph Pages["App Router · Page Components"]
        P1["app/page.tsx  (Landing)"]
        P2["app/dashboard/manager/page.tsx"]
        P3["app/dashboard/mentor/page.tsx"]
        P4["app/dashboard/member/page.tsx"]
        P5["app/* (feature pages)"]
    end

    subgraph ServerComponents["Server Components + Actions"]
        SA["Server Actions (Mutations)"]
        SC["RSC Data Fetching"]
    end

    subgraph Routes["Route Handlers (app/api/*)"]
        R1["api/auth/*"]
        R2["api/dashboard/*"]
        R3["api/agents/*"]
        R4["api/onboarding/*"]
        R5["api/engagement/*"]
        R6["api/teams/*"]
        R7["api/mentors/*"]
        R8["api/events/*"]
        R9["api/projects/*"]
        R10["api/skills/*"]
        R11["api/analytics/*"]
        R12["api/career/*"]
        R13["api/assistant/*"]
    end

    subgraph Repositories["Data Layer (Repository Pattern)"]
        REP["Repositories: User / Event / Project / Agent..."]
    end

    subgraph AI["AI Adapters"]
        OAI["OpenAI Client Adapter"]
        LCA["LangChain Agent Runner Adapter"]
        SIM["Deterministic Simulator (dev mode)"]
    end

    subgraph Mock["Seeded In-Memory Store"]
        SEED["Seed Data + Seed Scripts"]
    end

    MW --> Pages
    Pages --> SC
    Pages --> SA
    SA --> Routes
    SC --> Routes
    Routes --> REP
    REP --> SEED
    REP --> AI
    AI --> OAI
    AI --> LCA
    AI --> SIM
```

## 6. Data Model

### 6.1 Data Model Definition (Mermaid ER Diagram)

```mermaid
erDiagram
    USERS ||--o{ SKILLS : has
    USERS ||--o{ BADGES : "has earned"
    USERS ||--o{ ROADMAPS : follows
    ROADMAPS ||--o{ MILESTONES : contains
    USERS ||--o{ MEMBERSHIPS : has
    CHAPTERS ||--o{ MEMBERSHIPS : contains
    USERS ||--o{ MENTOR_RELATIONSHIPS : "is mentor of"
    USERS ||--o{ MENTOR_RELATIONSHIPS : "is mentee of"
    TEAMS ||--o{ TEAM_MEMBERS : has
    USERS ||--o{ TEAM_MEMBERS : "belongs to"
    HACKATHONS ||--o{ TEAMS : hosts
    EVENTS ||--o{ RSVPS : has
    USERS ||--o{ RSVPS : submits
    PROJECTS ||--o{ CONTRIBUTIONS : has
    USERS ||--o{ CONTRIBUTIONS : makes
    USERS ||--o{ CERTIFICATES : holds
    USERS ||--o{ MESSAGES : sends
    AI_AGENT_RUNS }o--|| USERS : "triggered by"
    NOTIFICATIONS }o--|| USERS : "sent to"

    USERS {
        uuid id PK
        string name
        string email
        string avatar_url
        string role
        string github_url
        string linkedin_url
        string timezone
        datetime joined_at
        int points
        int level
        jsonb skills_raw
    }
    SKILLS {
        uuid id PK
        uuid user_id FK
        string name
        string category
        int score
        jsonb evidence
    }
    BADGES {
        uuid id PK
        uuid user_id FK
        string name
        string icon
        string description
        datetime earned_at
    }
    CHAPTERS {
        uuid id PK
        string name
        string region
    }
    MEMBERSHIPS {
        uuid user_id FK
        uuid chapter_id FK
        string status
    }
    ROADMAPS {
        uuid id PK
        uuid user_id FK
        string title
        jsonb channels
    }
    MILESTONES {
        uuid id PK
        uuid roadmap_id FK
        string title
        string status
        date due_date
        jsonb skills
    }
    MENTOR_RELATIONSHIPS {
        uuid id PK
        uuid mentor_id FK
        uuid mentee_id FK
        string status
        decimal rating
    }
    HACKATHONS {
        uuid id PK
        string title
        date start_at
    }
    TEAMS {
        uuid id PK
        uuid hackathon_id FK
        string name
        decimal match_score
    }
    TEAM_MEMBERS {
        uuid team_id FK
        uuid user_id FK
    }
    EVENTS {
        uuid id PK
        string type
        string title
        datetime start_at
        jsonb tags
    }
    RSVPS {
        uuid user_id FK
        uuid event_id FK
        string status
    }
    PROJECTS {
        uuid id PK
        string kind
        string title
        jsonb languages
        jsonb topics
        string skill_level
    }
    CONTRIBUTIONS {
        uuid project_id FK
        uuid user_id FK
        int count
        date week
    }
    CERTIFICATES {
        uuid id PK
        uuid user_id FK
        string title
        date issued_at
    }
    MESSAGES {
        uuid id PK
        uuid sender_id FK
        text content
        datetime created_at
    }
    AI_AGENT_RUNS {
        uuid id PK
        string agent_id
        uuid user_id FK
        text action
        datetime created_at
    }
    NOTIFICATIONS {
        uuid id PK
        uuid user_id FK
        string kind
        text content
        boolean read
    }
```

### 6.2 DDL Snippet (PostgreSQL + pgvector-ready)

```sql
-- Core tables
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    avatar_url TEXT,
    role TEXT NOT NULL CHECK (role IN ('manager','mentor','member')),
    github_url TEXT,
    linkedin_url TEXT,
    timezone TEXT DEFAULT 'UTC',
    joined_at TIMESTAMPTZ DEFAULT now(),
    points INT DEFAULT 0,
    level INT DEFAULT 1,
    skills_raw JSONB DEFAULT '{}'::jsonb
);

CREATE TABLE skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    score INT CHECK (score BETWEEN 0 AND 100),
    evidence JSONB DEFAULT '[]'::jsonb
);
CREATE INDEX ON skills(user_id);

CREATE TABLE badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    icon TEXT,
    description TEXT,
    earned_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    start_at TIMESTAMPTZ NOT NULL,
    end_at TIMESTAMPTZ,
    location TEXT,
    tags JSONB DEFAULT '[]'::jsonb,
    image TEXT
);

CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    languages JSONB DEFAULT '[]'::jsonb,
    topics JSONB DEFAULT '[]'::jsonb,
    skill_level TEXT CHECK (skill_level IN ('beginner','intermediate','advanced')),
    stars INT DEFAULT 0,
    contributors INT DEFAULT 0,
    activity_sparkline JSONB DEFAULT '[]'::jsonb,
    repo_url TEXT
);

-- Vector + embeddings placeholder (drop-in when pgvector is active)
-- CREATE EXTENSION IF NOT EXISTS vector;
-- CREATE TABLE knowledge_embeddings (
--     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--     content TEXT NOT NULL,
--     source TEXT,
--     embedding vector(1536)
-- );
```
