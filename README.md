# 🚀 OrbitOS — AI-Powered Developer Community Operating System

> A cinematic, glassmorphic, AI-first community OS built for Community Managers, Mentors, and Members.
> Tech stack: **Vite · React 18 · TypeScript · Tailwind CSS · Zustand · Framer Motion · Recharts · Express**

---

## ✨ What's inside

| Area | Details |
|------|---------|
| **Design system** | Midnight navy + indigo/violet/cyan gradients, glassmorphism panels, noise overlays, gradient mesh backgrounds, animated grid, ring-gradient borders, Boska + Satoshi + JetBrains Mono typography, pulsing status dots, sparkline widgets. |
| **10 AI Agents** | Onboarding · Engagement Prediction · Hackathon Team · Mentor Match · FAQ Assistant (RAG) · Event Intelligence · Learning Coach · Project Discovery · Analytics · Career Coach |
| **3 Role Dashboards** | Community Manager (bento KPIs, Agents panel, growth, chapters, risk) · Mentor (mentees, calendar, sessions, ratings) · Member (skill radar, roadmap, AI events/projects) |
| **18 routes** | Landing, Login, Onboarding (4-step AI wizard), Manager/Mentor/Member dashboards, Engagement, Team Formation, Mentor Match, 24×7 AI Assistant, Events, Projects, Skills (heatmap + radar), Analytics, Career Coach, Agents Gallery, Leaderboard, Settings. |
| **State + data** | Zustand session + UI stores, fully-typed domain model, rich seed data (24 users, 10 agents, 12 events, 12 projects, learning paths, courses, jobs, challenges, leaderboard). |

---

## 📦 Setup in VS Code — 3 steps

### 1. Install Node.js (if you don't have it)
Minimum **Node 20+**. Check with:
```bash
node -v
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the app
For the full-stack (Vite frontend + Express backend on `:3001`):
```bash
npm run dev
```

Or just the frontend (Vite only):
```bash
npm run client:dev
```

Then open **http://localhost:5173/**.

### Other scripts
```bash
npm run check        # TypeScript type-check only
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # ESLint
```

---

## 🧭 Quick product tour

1. Open `/` → **Landing** (animated orbital rings + 10 AI agent features).
2. Click **"Enter OS"** → you land on the **Member Dashboard**.
3. In the sidebar, use the **View as** pill (top-left, below logo) to toggle:
   - `manager` → unlocks Command Center, Analytics, and the Agents Orchestration panel.
   - `mentor` → Mentor dashboard (mentees + calendar + ratings).
   - `member` → personal roadmap, skill radar, events, projects.
4. Click the **purple orb (OrbitAI)** bottom-right on any dashboard for the 24×7 RAG assistant.
5. Try the 10-agent gallery on `/agents` with toggle switches and live status dots.

---

## 📁 Project map

```
DebOrbit/
├─ api/                     Express backend (proxy at /api, :3001)
│  └─ routes/ auth.ts, app.ts, server.ts
├─ public/                  Static assets (favicon)
├─ src/
│  ├─ components/           AppShell (sidebar+topbar), FloatingChat, shared UI primitives
│  ├─ data/seed.ts          All mock domain data (users, agents, events, projects…)
│  ├─ hooks/                Shared React hooks
│  ├─ lib/utils.ts          cn (clsx + tailwind-merge) helper
│  ├─ pages/                18 page components
│  │  └─ dashboard/         Manager, Mentor, Member
│  ├─ store/index.ts        Zustand: useSession, useUI
│  ├─ types/index.ts        Domain TypeScript interfaces (User, Agent, Event…)
│  ├─ App.tsx               Animated routes + layout wrapper
│  ├─ main.tsx
│  └─ index.css             Global tokens, glass/btn/chip utilities
├─ index.html               Font preconnects (Boska / Satoshi / JetBrains Mono)
├─ tailwind.config.js       Orbit color tokens + custom keyframes
├─ vite.config.ts           Vite + React + tsconfig paths + /api → :3001 proxy
├─ package.json
└─ tsconfig.json
```

---

## 🧩 Swap AI simulation → real LLM

The current stack ships with deterministic UI simulations + RAG-like canned responses. To plug in real models:

1. Add `openai` + `langchain` + `@langchain/community` packages.
2. Add your `OPENAI_API_KEY` to a `.env` file (Vite uses `VITE_*` prefix on client, or proxy through the Express `/api/ai` route for safety).
3. Replace the `FloatingChat.tsx` and `Assistant.tsx` mock responses with real LangChain calls.
4. Enable pgvector via the DDL snippet in `TECHARCH_OrbitOS.md` § 6.2 for document embeddings.

Full architecture reference in `.trae/documents/TECHARCH_OrbitOS.md`.
