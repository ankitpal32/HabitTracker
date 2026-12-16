import { NavLink, Link } from "react-router-dom";
import { FiLogOut, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { NAV_ITEMS } from "../utils/navigation";
import logo from "../images/logo.png";

function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile, onLogout }) {
  const workspaceItems = NAV_ITEMS.filter((i) => i.group === "workspace");
  const accountItems = NAV_ITEMS.filter((i) => i.group === "account");

  const renderLinks = (onItemClick) => (
    <>
      <span className="sidebar-section-label">Workspace</span>
      {workspaceItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onItemClick}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon className="sidebar-nav-icon" />
            <span className="sidebar-nav-label">{item.label}</span>
          </NavLink>
        );
      })}

      <span className="sidebar-section-label">Account</span>
      {accountItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onItemClick}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon className="sidebar-nav-icon" />
            <span className="sidebar-nav-label">{item.label}</span>
          </NavLink>
        );
      })}
    </>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`saas-sidebar ${collapsed ? "collapsed" : ""}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-brand-row">
          <Link to="/dashboard" className="sidebar-brand-link">
            <img src={logo} alt="Habit Tracker Logo" className="sidebar-logo-img" />
            <span className="sidebar-brand-name">Habit Tracker</span>
          </Link>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>

        <nav className="sidebar-nav-scroll">{renderLinks()}</nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-nav-item"
            style={{ width: "100%", color: "var(--danger)" }}
            onClick={onLogout}
            title={collapsed ? "Logout" : undefined}
          >
            <FiLogOut className="sidebar-nav-icon" />
            <span className="sidebar-nav-label">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <>
          <div className="mobile-drawer-backdrop" onClick={onCloseMobile} />
          <aside className="mobile-drawer-panel" aria-label="Mobile navigation">
            <div
              className="sidebar-brand-row"
              style={{ padding: "0 6px 12px", marginBottom: "8px" }}
            >
              <Link
                to="/dashboard"
                className="sidebar-brand-link"
                onClick={onCloseMobile}
              >
                <img src={logo} alt="Habit Tracker Logo" className="sidebar-logo-img" />
                <span className="sidebar-brand-name">Habit Tracker</span>
              </Link>
              <button
                type="button"
                className="sidebar-collapse-btn"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
              >
                <FiX />
              </button>
            </div>

            <nav className="sidebar-nav-scroll" style={{ padding: 0 }}>
              {renderLinks(onCloseMobile)}
            </nav>

            <div className="sidebar-footer" style={{ padding: "12px 0 0" }}>
              <button
                type="button"
                className="sidebar-nav-item"
                style={{ width: "100%", color: "var(--danger)" }}
                onClick={() => {
                  onCloseMobile();
                  onLogout();
                }}
              >
                <FiLogOut className="sidebar-nav-icon" />
                <span className="sidebar-nav-label">Logout</span>
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Sidebar;
