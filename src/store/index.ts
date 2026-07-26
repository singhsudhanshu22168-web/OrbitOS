import { create } from "zustand";
import type { Role } from "@/types";
import { currentUser as seedUser } from "@/data/seed";

interface SessionState {
  authenticated: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: Role;
    level: number;
    points: number;
    chapter: string;
  };
  setRole: (r: Role) => void;
  toggleAuthenticated: () => void;
}

export const useSession = create<SessionState>((set) => ({
  authenticated: true,
  user: {
    id: seedUser.id,
    name: seedUser.name,
    email: seedUser.email,
    avatar: seedUser.avatar,
    role: seedUser.role,
    level: seedUser.level,
    points: seedUser.points,
    chapter: seedUser.chapter,
  },
  setRole: (r) => set((s) => ({ user: { ...s.user, role: r } })),
  toggleAuthenticated: () => set((s) => ({ authenticated: !s.authenticated })),
}));

interface UIState {
  sidebarOpen: boolean;
  setSidebar: (v: boolean) => void;
  toggleSidebar: () => void;
  chatOpen: boolean;
  setChatOpen: (v: boolean) => void;
  lastVisited: string;
  setLastVisited: (r: string) => void;
}

export const useUI = create<UIState>((set) => ({
  sidebarOpen: true,
  setSidebar: (v) => set({ sidebarOpen: v }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  chatOpen: false,
  setChatOpen: (v) => set({ chatOpen: v }),
  lastVisited: "/",
  setLastVisited: (r) => set({ lastVisited: r }),
}));
