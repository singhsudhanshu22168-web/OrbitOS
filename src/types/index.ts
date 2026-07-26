// ── Core Domain Types for OrbitOS ─────────────────────────────────────

export type Role = "manager" | "mentor" | "member";

export interface SkillScore {
  name: string;
  category: "language" | "framework" | "cloud" | "data" | "soft";
  score: number;
  evidence: string[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  earnedAt: string;
  description: string;
}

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
  chapter: string;
}

// ── KPIs & Analytics ──────────────────────────────────────────────────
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

// ── AI Agents ─────────────────────────────────────────────────────────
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
  color: string;
}

// ── Onboarding & Roadmap ──────────────────────────────────────────────
export interface OnboardingMessage {
  id: string;
  sender: "ai" | "member";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: "locked" | "upcoming" | "in-progress" | "done";
  dueDate: string;
  skills: string[];
}

export interface Roadmap {
  id: string;
  title: string;
  milestones: Milestone[];
  recommendedChannels: string[];
  recommendedMentorId?: string;
}

// ── Engagement ────────────────────────────────────────────────────────
export interface EngagementPrediction {
  memberId: string;
  memberName: string;
  avatar: string;
  riskScore: number;
  lastActive: string;
  suggestedAction: string;
  chapter: string;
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

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  points: number;
  level: number;
  weeklyDelta: number;
  chapter: string;
}

// ── Team Formation ────────────────────────────────────────────────────
export interface HackathonTeam {
  id: string;
  name: string;
  members: User[];
  matchScore: number;
  skillCoverage: SkillScore[];
  timezoneSpan: number;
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

// ── Mentor Matching ───────────────────────────────────────────────────
export interface MentorMatch {
  mentor: User;
  matchScore: number;
  skillOverlap: string[];
  domainFit: string;
  availability: "high" | "medium" | "low";
  rating: number;
  reviewCount: number;
}

// ── Events ────────────────────────────────────────────────────────────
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
  host: string;
}

// ── Projects ──────────────────────────────────────────────────────────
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
  owner: string;
}

// ── Assistant ─────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
  citations?: { source: string; title: string; snippet: string }[];
  suggestions?: string[];
}

// ── Careers & Learning ────────────────────────────────────────────────
export interface LearningPath {
  id: string;
  title: string;
  topic: string;
  duration: string;
  steps: { title: string; status: "done" | "current" | "next" | "locked" }[];
  aiMatch: number;
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  duration: string;
  level: string;
  rating: number;
  aiMatch: number;
  skills: string[];
}

export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  type: "Internship" | "Full-time" | "Contract";
  salary: string;
  aiMatch: number;
  skills: string[];
}

// ── DevOrbit: Communities, Venues & Digital Twin ───────────────────────
export type CommunityCategory =
  | "tech"
  | "design"
  | "startup"
  | "opensource"
  | "ai-ml"
  | "web3"
  | "gamedev"
  | "student";

export interface Community {
  id: string;
  name: string;
  description: string;
  category: CommunityCategory;
  memberCount: number;
  city: string;
  tags: string[];
  color: string;
  activeHackathons: number;
  growth: number;
  joined: boolean;
}

export type VenueType = "knowledge-hub" | "workshop-space" | "coworking" | "auditorium";

export interface Venue {
  id: string;
  name: string;
  type: VenueType;
  city: string;
  address: string;
  capacity: number;
  amenities: string[];
  rating: number;
  pricePerDay: number;
  availableSlots: string[];
}

export type HackathonTwinStatus = "draft" | "scheduled" | "live" | "completed";

export interface DigitalTwinHackathon {
  id: string;
  communityId: string;
  title: string;
  theme: string;
  date: string;
  venueId: string;
  teamSize: number;
  expectedParticipants: number;
  status: HackathonTwinStatus;
  invitedMemberIds: string[];
}

// ── Response envelope ─────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  meta?: { page?: number; pageSize?: number; total?: number };
  error?: string;
}
