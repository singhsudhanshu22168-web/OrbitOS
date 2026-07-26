import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import FloatingChat from "@/components/FloatingChat";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Onboarding from "@/pages/Onboarding";
import ManagerDashboard from "@/pages/dashboard/Manager";
import MentorDashboard from "@/pages/dashboard/Mentor";
import MemberDashboard from "@/pages/dashboard/Member";
import Engagement from "@/pages/Engagement";
import TeamFormation from "@/pages/TeamFormation";
import MentorMatch from "@/pages/MentorMatch";
import Assistant from "@/pages/Assistant";
import Events from "@/pages/Events";
import Projects from "@/pages/Projects";
import Skills from "@/pages/Skills";
import Analytics from "@/pages/Analytics";
import Career from "@/pages/Career";
import DevOrbit from "@/pages/DevOrbit";
import Agents from "@/pages/Agents";
import Leaderboard from "@/pages/Leaderboard";
import Settings from "@/pages/Settings";

function AnimatedRoutes() {
  const location = useLocation();
  const showChat = !["/", "/login"].includes(location.pathname);
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard/manager" element={<ManagerDashboard />} />
            <Route path="/dashboard/mentor" element={<MentorDashboard />} />
            <Route path="/dashboard/member" element={<MemberDashboard />} />
            <Route path="/engagement" element={<Engagement />} />
            <Route path="/team-formation" element={<TeamFormation />} />
            <Route path="/mentor-match" element={<MentorMatch />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/events" element={<Events />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/career" element={<Career />} />
            <Route path="/devorbit" element={<DevOrbit />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<MemberDashboard />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      {showChat && <FloatingChat />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppShell>
        <AnimatedRoutes />
      </AppShell>
    </Router>
  );
}
