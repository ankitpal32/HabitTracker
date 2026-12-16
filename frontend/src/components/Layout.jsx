import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { FiHome, FiCheckSquare, FiBarChart2, FiCalendar, FiSettings } from "react-icons/fi";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { NAV_ITEMS } from "../utils/navigation";

const getAvatarKey = (u) => (u?.id ? `profileImage_${u.id}` : "profileImage");

const MOBILE_TABS = [
  { to: "/dashboard", label: "Overview", icon: FiHome },
  { to: "/habits", label: "Habits", icon: FiCheckSquare },
  { to: "/progress", label: "Progress", icon: FiBarChart2 },
  { to: "/calendar", label: "Calendar", icon: FiCalendar },
  { to: "/settings", label: "Settings", icon: FiSettings }
];

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("sidebarCollapsed") === "true"
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [avatar, setAvatar] = useState(
    () => localStorage.getItem(getAvatarKey(user)) || ""
  );

  useEffect(() => {
    const handleUserUpdate = () => {
      let nextUser = null;
      try {
        nextUser = JSON.parse(localStorage.getItem("user")) || null;
      } catch {
        // Ignore malformed localStorage user JSON
      }
      setUser(nextUser);
      setAvatar(nextUser ? localStorage.getItem(getAvatarKey(nextUser)) || "" : "");
    };

    window.addEventListener("userUpdated", handleUserUpdate);
    return () => window.removeEventListener("userUpdated", handleUserUpdate);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleCollapse = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem("sidebarCollapsed", String(next));
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("userUpdated"));
    navigate("/login");
  };

  const currentNav = NAV_ITEMS.find((item) => item.to === location.pathname);
  const pageTitle = currentNav ? currentNav.label : "Habit Tracker";

  return (
    <div className="saas-shell">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={logout}
      />

      <div className="saas-main-col">
        <Topbar
          pageTitle={pageTitle}
          user={user}
          avatar={avatar}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onLogout={logout}
        />

        <main className="saas-content-body page-enter" key={location.pathname}>
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Quick mobile navigation">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                `mobile-bottom-link ${isActive ? "active" : ""}`
              }
            >
              <Icon style={{ fontSize: "18px" }} />
              <span>{tab.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default Layout;
