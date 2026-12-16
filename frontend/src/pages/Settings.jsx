import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiClock, FiTrash2, FiMoon, FiLogOut, FiCheck } from "react-icons/fi";
import { PageHeader, Button } from "../components/ui";

function Settings() {
  const navigate = useNavigate();
  const [defaultFrequency, setDefaultFrequency] = useState(
    () => localStorage.getItem("defaultFrequency") || "Daily"
  );
  const [confirmDelete, setConfirmDelete] = useState(
    () => localStorage.getItem("confirmDelete") !== "false"
  );
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );
  const [saved, setSaved] = useState(false);

  const triggerSaved = () => {
    setSaved(false);
    setTimeout(() => {
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
      }, 1200);
    }, 10);
  };

  const handleFrequencyChange = (e) => {
    const value = e.target.value;
    setDefaultFrequency(value);
    localStorage.setItem("defaultFrequency", value);
    triggerSaved();
  };

  const handleConfirmDeleteToggle = () => {
    const nextVal = !confirmDelete;
    setConfirmDelete(nextVal);
    localStorage.setItem("confirmDelete", String(nextVal));
    triggerSaved();
  };

  const handleDarkModeToggle = () => {
    const nextVal = !darkMode;
    setDarkMode(nextVal);
    localStorage.setItem("darkMode", String(nextVal));
    document.body.classList.toggle("dark-mode", nextVal);
    triggerSaved();
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("userUpdated"));
    navigate("/login");
  };

  return (
    <div className="settings-view">
      <PageHeader
        pretitle="PREFERENCES"
        title="Settings"
        subtitle="Configure your habit defaults, appearance, and active session."
        action={
          saved && (
            <span className="settings-saved-pill" role="status">
              <FiCheck /> Saved
            </span>
          )
        }
      />

      <section className="dashboard-section">
        <div className="section-header-compact">
          <div>
            <span className="section-pretitle">GENERAL</span>
            <h3 className="section-title">Habit &amp; Appearance Preferences</h3>
            <p className="section-subtitle">Saved automatically to this browser.</p>
          </div>
        </div>

        <div className="settings-rows-card">
          <div className="setting-row">
            <div className="setting-info">
              <div className="setting-icon-box"><FiClock /></div>
              <div className="setting-text">
                <strong>Default Frequency</strong>
                <p>Pre-selected frequency when creating new habits.</p>
              </div>
            </div>
            <select
              value={defaultFrequency}
              onChange={handleFrequencyChange}
              className="settings-select-field"
              style={{ width: "auto", minWidth: "120px" }}
              aria-label="Default Frequency"
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
            </select>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <div className="setting-icon-box"><FiTrash2 /></div>
              <div className="setting-text">
                <strong>Confirm Before Delete</strong>
                <p>Display confirmation dialog before removing a habit.</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={confirmDelete}
              className={`toggle-switch-btn ${confirmDelete ? "active" : ""}`}
              onClick={handleConfirmDeleteToggle}
              aria-label="Toggle delete confirmation"
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <div className="setting-icon-box"><FiMoon /></div>
              <div className="setting-text">
                <strong>Dark Theme</strong>
                <p>Switch between light SaaS mode and dark theme.</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              className={`toggle-switch-btn ${darkMode ? "active" : ""}`}
              onClick={handleDarkModeToggle}
              aria-label="Toggle dark mode"
            >
              <span className="toggle-thumb" />
            </button>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header-compact">
          <div>
            <span className="section-pretitle">SESSION</span>
            <h3 className="section-title">Account Session</h3>
            <p className="section-subtitle">Manage your active session and sign out.</p>
          </div>
        </div>

        <div className="settings-rows-card">
          <div className="setting-row">
            <div className="setting-info">
              <div className="setting-icon-box danger"><FiLogOut /></div>
              <div className="setting-text">
                <strong>Sign Out</strong>
                <p>Safely log out of your current HabitTrack session.</p>
              </div>
            </div>
            <Button variant="danger" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Settings;
