import {
  FiHome,
  FiCheckSquare,
  FiBarChart2,
  FiCalendar,
  FiClock,
  FiUser,
  FiSettings
} from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";

export const NAV_ITEMS = [
  { to: "/dashboard", label: "Overview", icon: FiHome, group: "workspace" },
  { to: "/habits", label: "Habits", icon: FiCheckSquare, group: "workspace" },
  { to: "/progress", label: "Progress", icon: FiBarChart2, group: "workspace" },
  { to: "/calendar", label: "Calendar", icon: FiCalendar, group: "workspace" },
  { to: "/history", label: "History", icon: FiClock, group: "workspace" },
  { to: "/achievements", label: "Achievements", icon: FaTrophy, group: "workspace" },
  { to: "/profile", label: "Profile", icon: FiUser, group: "account" },
  { to: "/settings", label: "Settings", icon: FiSettings, group: "account" }
];
