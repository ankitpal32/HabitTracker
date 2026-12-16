import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import {
  FiHome,
  FiBarChart2,
  FiClock,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";
import logo from "../images/logo.png";

const getAvatarKey = (u) => (u?.id ? `profileImage_${u.id}` : "profileImage");

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [avatar, setAvatar] = useState(
    () => localStorage.getItem(getAvatarKey(user)) || "",
  );

  useEffect(() => {
    const handleUserUpdate = () => {
      let nextUser = null;
      try {
        nextUser = JSON.parse(localStorage.getItem("user")) || null;
      } catch {
        // Ignore malformed user JSON in localStorage
      }
      setUser(nextUser);
      setAvatar(nextUser ? localStorage.getItem(getAvatarKey(nextUser)) || "" : "");
    };

    window.addEventListener("userUpdated", handleUserUpdate);
    return () => window.removeEventListener("userUpdated", handleUserUpdate);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("userUpdated"));
    navigate("/login");
  };

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <header className="top-navbar">
        <div className="navbar-inner-container">
          {/* Left: Brand Logo & Wordmark */}
          <Link to="/dashboard" className="navbar-brand-link">
            <img src={logo} alt="HabitTrack Logo" className="navbar-logo-img" />
            <span className="navbar-brand-name">HabitTrack</span>
          </Link>

          {/* Center: Horizontal Navigation Links (Desktop) */}
          <nav className="desktop-navbar-nav">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "nav-link-item active" : "nav-link-item"
              }
            >
              <FiHome className="nav-item-icon" />
              <span>Dashboard</span>
            </NavLink>

            <NavLink
              to="/progress"
              className={({ isActive }) =>
                isActive ? "nav-link-item active" : "nav-link-item"
              }
            >
              <FiBarChart2 className="nav-item-icon" />
              <span>Progress</span>
            </NavLink>

            <NavLink
              to="/history"
              className={({ isActive }) =>
                isActive ? "nav-link-item active" : "nav-link-item"
              }
            >
              <FiClock className="nav-item-icon" />
              <span>History</span>
            </NavLink>

            <NavLink
              to="/achievements"
              className={({ isActive }) =>
                isActive ? "nav-link-item active" : "nav-link-item"
              }
            >
              <FaTrophy className="nav-item-icon" />
              <span>Achievements</span>
            </NavLink>
          </nav>

          {/* User Profile Menu */}
          <div className="navbar-actions-right">
            {/* User Dropdown */}
            <div className="navbar-user-dropdown-wrap">
              <button
                type="button"
                className="navbar-user-trigger"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
              >
                <div className="navbar-user-avatar">
                  {avatar ? (
                    <img src={avatar} alt="User avatar" />
                  ) : (
                    user?.name?.charAt(0).toUpperCase() || "U"
                  )}
                </div>
                <span className="navbar-user-name">{user?.name || "User"}</span>
                <FiChevronDown className="navbar-chevron-icon" />
              </button>

              {dropdownOpen && (
                <>
                  <div
                    className="dropdown-overlay"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="navbar-dropdown-panel">
                    <NavLink
                      to="/profile"
                      className="dropdown-menu-link"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FiUser /> Profile
                    </NavLink>
                    <NavLink
                      to="/settings"
                      className="dropdown-menu-link"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FiSettings /> Settings
                    </NavLink>
                    <div className="dropdown-divider-line" />
                    <button
                      type="button"
                      className="dropdown-menu-link danger"
                      onClick={() => {
                        setDropdownOpen(false);
                        logout();
                      }}
                    >
                      <FiLogOut /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              className="navbar-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Panel */}
        {mobileMenuOpen && (
          <>
            <div
              className="mobile-nav-backdrop"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="mobile-nav-panel">
              <div className="mobile-user-banner">
                <div className="navbar-user-avatar">
                  {avatar ? (
                    <img src={avatar} alt="User avatar" />
                  ) : (
                    user?.name?.charAt(0).toUpperCase() || "U"
                  )}
                </div>
                <div className="mobile-user-details">
                  <strong>{user?.name || "User"}</strong>
                  <span>{user?.email || ""}</span>
                </div>
              </div>

              <nav className="mobile-nav-list">
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FiHome className="mobile-nav-icon" /> <span>Dashboard</span>
                </NavLink>

                <NavLink
                  to="/progress"
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FiBarChart2 className="mobile-nav-icon" /> <span>Progress</span>
                </NavLink>

                <NavLink
                  to="/history"
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FiClock className="mobile-nav-icon" /> <span>History</span>
                </NavLink>

                <NavLink
                  to="/achievements"
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaTrophy className="mobile-nav-icon" /> <span>Achievements</span>
                </NavLink>

                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FiUser className="mobile-nav-icon" /> <span>Profile</span>
                </NavLink>

                <NavLink
                  to="/settings"
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FiSettings className="mobile-nav-icon" /> <span>Settings</span>
                </NavLink>

                <div className="mobile-nav-divider" />

                <button
                  type="button"
                  className="mobile-nav-link logout-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                >
                  <FiLogOut className="mobile-nav-icon" /> <span>Logout</span>
                </button>
              </nav>
            </div>
          </>
        )}
      </header>

      {/* Main Content Area */}
      <main className="app-content-body">{children}</main>
    </div>
  );
}

export default Layout;
