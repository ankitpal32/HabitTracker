import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiChevronDown, FiUser, FiSettings, FiLogOut } from "react-icons/fi";
import { Dropdown } from "./ui";

function Topbar({ pageTitle, user, avatar, onOpenMobileMenu, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="saas-topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <FiMenu />
        </button>
        <h2 className="topbar-page-title">{pageTitle}</h2>
      </div>

      <div className="topbar-right">
        <Dropdown
          isOpen={dropdownOpen}
          onClose={() => setDropdownOpen(false)}
          trigger={
            <button
              type="button"
              className="navbar-user-trigger"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
            >
              <div className="navbar-user-avatar">
                {avatar ? (
                  <img src={avatar} alt="User avatar" />
                ) : (
                  user?.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>
              <span className="navbar-user-name">{user?.name || "User"}</span>
              <FiChevronDown style={{ fontSize: "14px", color: "var(--text-secondary)" }} />
            </button>
          }
        >
          <div className="dropdown-user-meta">
            <strong>{user?.name || "User"}</strong>
            <span>{user?.email || ""}</span>
          </div>
          <NavLink
            to="/profile"
            className="dropdown-menu-link"
            role="menuitem"
            onClick={() => setDropdownOpen(false)}
          >
            <FiUser /> Profile
          </NavLink>
          <NavLink
            to="/settings"
            className="dropdown-menu-link"
            role="menuitem"
            onClick={() => setDropdownOpen(false)}
          >
            <FiSettings /> Settings
          </NavLink>
          <div className="dropdown-divider-line" />
          <button
            type="button"
            className="dropdown-menu-link danger"
            role="menuitem"
            onClick={() => {
              setDropdownOpen(false);
              onLogout();
            }}
          >
            <FiLogOut /> Logout
          </button>
        </Dropdown>
      </div>
    </header>
  );
}

export default Topbar;
