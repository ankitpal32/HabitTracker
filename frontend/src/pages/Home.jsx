import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheck,
  FiZap,
  FiTrendingUp,
  FiCalendar,
  FiCheckSquare,
  FiAward,
  FiClock,
  FiCode,
  FiBookOpen,
  FiActivity,
  FiArrowRight,
  FiMenu,
  FiX,
  FiBarChart2,
  FiLayers,
  FiChevronDown,
  FiChevronUp
} from "react-icons/fi";
import { Tabs, Badge } from "../components/ui";
import ProgressChart from "../components/ProgressChart";
import CalendarHeatmap from "../components/CalendarHeatmap";
import AchievementCard from "../components/AchievementCard";
import Footer from "../components/Footer";
import logo from "../images/logo.png";

const DEMO_CHART_DATA = [
  { date: "Mon", label: "Mon", completed: 2, isToday: false },
  { date: "Tue", label: "Tue", completed: 3, isToday: false },
  { date: "Wed", label: "Wed", completed: 2, isToday: false },
  { date: "Thu", label: "Thu", completed: 3, isToday: false },
  { date: "Fri", label: "Fri", completed: 3, isToday: false },
  { date: "Sat", label: "Sat", completed: 2, isToday: false },
  { date: "Sun", label: "Sun", completed: 3, isToday: true }
];

const DEMO_CALENDAR_YEAR = new Date().getUTCFullYear();
const DEMO_CALENDAR_MONTH = new Date().getUTCMonth();
const pad2 = (n) => String(n).padStart(2, "0");
const ym = `${DEMO_CALENDAR_YEAR}-${pad2(DEMO_CALENDAR_MONTH + 1)}`;

const DEMO_HABITS = [
  {
    _id: "demo-1",
    name: "Coding Practice",
    frequency: "Daily",
    streak: 7,
    completedDates: [`${ym}-02`, `${ym}-03`, `${ym}-04`, `${ym}-05`, `${ym}-06`, `${ym}-07`, `${ym}-08`]
  },
  {
    _id: "demo-2",
    name: "Read 20 Pages",
    frequency: "Daily",
    streak: 4,
    completedDates: [`${ym}-03`, `${ym}-05`, `${ym}-06`, `${ym}-07`, `${ym}-08`]
  },
  {
    _id: "demo-3",
    name: "Morning Exercise",
    frequency: "Weekly",
    streak: 2,
    completedDates: [`${ym}-04`, `${ym}-08`]
  }
];

const DEMO_ACHIEVEMENT = {
  icon: <FiZap />,
  title: "Momentum",
  description: "Reach a 7 day streak.",
  target: 7,
  value: 7
};

const SHOWCASE_TABS = [
  { key: "dashboard", label: "Dashboard", icon: <FiLayers /> },
  { key: "habits", label: "Habits", icon: <FiCheckSquare /> },
  { key: "analytics", label: "Progress", icon: <FiBarChart2 /> },
  { key: "calendar", label: "Calendar", icon: <FiCalendar /> },
  { key: "achievements", label: "Achievements", icon: <FiAward /> }
];

const FAQ_ITEMS = [
  {
    q: "How does Habit Tracker work?",
    a: "Create daily or weekly habits, check them off each day from your dashboard or habits view, and review your streaks, completion charts, calendar heatmap, and history."
  },
  {
    q: "How do I create and manage habits?",
    a: "Click Add Habit to create a routine with a name and frequency (Daily or Weekly). You can edit, search, filter, or delete habits at any time."
  },
  {
    q: "How does completion tracking work?",
    a: "Clicking Mark Complete records today's UTC date on your habit, sets its daily status to Done, and updates your dashboard progress immediately."
  },
  {
    q: "How are streaks calculated?",
    a: "Completing a habit on consecutive days increments its streak by 1. If a Daily habit is missed for a day, its streak resets cleanly."
  },
  {
    q: "Can I view my progress history?",
    a: "Yes. The Progress page shows 7-day and 30-day charts, the Calendar page provides a monthly heatmap, and the History page lists every check-in chronologically."
  },
  {
    q: "How do I register an account?",
    a: "Click Get Started to create an account with your full name, email address, and password. Duplicate email registrations are automatically prevented."
  },
  {
    q: "How is my data stored and secured?",
    a: "Passwords are hashed with bcryptjs, authentication uses signed JWT tokens, and every habit and completion record is isolated per user in MongoDB Atlas."
  }
];

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showcaseTab, setShowcaseTab] = useState("dashboard");
  const [openFaq, setOpenFaq] = useState(0);
  const [demoSelectedDate, setDemoSelectedDate] = useState(`${ym}-08`);

  const isAuthenticated = Boolean(localStorage.getItem("token"));

  return (
    <div className="home-view">
      {/* A. Navigation */}
      <header className="home-navbar">
        <div className="home-nav-container">
          <Link to="/" className="home-brand">
            <img src={logo} alt="Habit Tracker Logo" className="home-brand-logo" />
            <span>Habit Tracker</span>
          </Link>

          <nav className="home-nav-center" aria-label="Landing navigation">
            <a href="#features" className="home-nav-link">Features</a>
            <a href="#how-it-works" className="home-nav-link">How It Works</a>
            <a href="#product" className="home-nav-link">Product</a>
            <a href="#faq" className="home-nav-link">FAQ</a>
          </nav>

          <div className="home-nav-links">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary">
                Go to Dashboard <FiArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/login" className="home-nav-link">Sign In</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="home-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="home-mobile-dropdown">
            <a href="#features" className="home-nav-link" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="home-nav-link" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#product" className="home-nav-link" onClick={() => setMobileMenuOpen(false)}>Product</a>
            <a href="#faq" className="home-nav-link" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary" onClick={() => setMobileMenuOpen(false)}>
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="home-nav-link" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="btn-primary" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
              </>
            )}
          </div>
        )}
      </header>

      {/* B & C. Hero Section + Realistic Product Preview */}
      <section className="home-hero-section">
        <div className="hero-grid-layout">
          <div className="hero-text-content">
            <span className="hero-badge">HABIT TRACKER WORKSPACE</span>
            <h1 className="hero-main-title">Small Habits. Big Progress.</h1>
            <p className="hero-sub-headline">
              Make consistency a part of your everyday life.
            </p>
            <p className="hero-lead-text">
              Track your daily habits, understand your progress, and build routines that help you move forward — one day at a time.
            </p>

            <div className="hero-cta-group">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary ui-btn-lg">
                  Go to Dashboard <FiArrowRight />
                </Link>
              ) : (
                <Link to="/register" className="btn-primary ui-btn-lg">
                  Get Started <FiArrowRight />
                </Link>
              )}
              <a href="#features" className="btn-secondary ui-btn-lg">
                Explore Features
              </a>
            </div>
          </div>

          <div className="hero-preview-wrapper" aria-label="Illustrative product preview">
            <div className="preview-card-frame">
              <div className="preview-card-header">
                <div>
                  <span className="preview-pretitle">Sample Preview</span>
                  <h3 className="preview-heading">Today&apos;s Routine</h3>
                </div>
                <Badge tone="success">
                  <FiZap /> 7 Day Streak
                </Badge>
              </div>

              <div className="preview-habits-list">
                {DEMO_HABITS.map((h, i) => (
                  <div className="preview-habit-row" key={h._id}>
                    <div className="preview-row-left">
                      <div className={`preview-icon-box ${i === 0 ? "violet" : i === 1 ? "green" : "orange"}`}>
                        {i === 0 ? <FiCode /> : i === 1 ? <FiBookOpen /> : <FiActivity />}
                      </div>
                      <div className="preview-row-meta">
                        <strong className="preview-row-title">{h.name}</strong>
                        <span className="preview-row-sub">{h.frequency} &bull; {h.streak} day streak</span>
                      </div>
                    </div>
                    <span className={`preview-status-check ${i < 2 ? "done" : ""}`}>
                      {i < 2 ? <FiCheck /> : null}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Features Section (6 features) */}
      <section id="features" className="home-section">
        <div className="home-section-head">
          <span className="section-pretitle">FEATURES</span>
          <h2>Everything you need to stay consistent</h2>
          <p>Focused tools designed around real daily execution.</p>
        </div>

        <div className="home-features-grid">
          <article className="home-feature-card">
            <div className="home-feature-icon"><FiCheckSquare /></div>
            <h3>Daily Habit Tracking</h3>
            <p>Organize daily and weekly routines and mark completions in a single click.</p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon"><FiZap /></div>
            <h3>Streak Tracking</h3>
            <p>Automatic streak calculation keeps your consecutive-day momentum visible.</p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon"><FiTrendingUp /></div>
            <h3>Progress Analytics</h3>
            <p>Review 7-day and 30-day completion trends, habit rates, and day-of-week insights.</p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon"><FiCalendar /></div>
            <h3>Interactive Habit Calendar</h3>
            <p>Inspect your monthly heatmap and click any date to view completed habits.</p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon"><FiAward /></div>
            <h3>Achievement Milestones</h3>
            <p>Unlock milestone badges as your habits, completions, and streaks grow.</p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon"><FiClock /></div>
            <h3>Completion History</h3>
            <p>Browse a chronological log of all past check-ins grouped by date.</p>
          </article>
        </div>
      </section>

      {/* E. How It Works */}
      <section id="how-it-works" className="home-section">
        <div className="home-section-head">
          <span className="section-pretitle">HOW IT WORKS</span>
          <h2>Three simple steps to build momentum</h2>
          <p>Start small, stay consistent, and review your progress clearly.</p>
        </div>

        <div className="home-steps-grid">
          <div className="home-step-card">
            <span className="home-step-num">01</span>
            <h3>Create Your Habits</h3>
            <p style={{ margin: "6px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
              Choose routines you want to build.
            </p>
          </div>
          <div className="home-step-card">
            <span className="home-step-num">02</span>
            <h3>Track Your Progress</h3>
            <p style={{ margin: "6px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
              Record your daily completion.
            </p>
          </div>
          <div className="home-step-card">
            <span className="home-step-num">03</span>
            <h3>Build Consistency</h3>
            <p style={{ margin: "6px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>
              Review your progress and keep improving.
            </p>
          </div>
        </div>
      </section>

      {/* F. Product Showcase */}
      <section id="product" className="home-section">
        <div className="home-section-head">
          <span className="section-pretitle">PRODUCT</span>
          <h2>Inside the Habit Tracker workspace</h2>
          <p>Explore the dashboard, habit management, charts, calendar, and achievements (illustrative sample data).</p>
        </div>

        <div className="showcase-card">
          <Tabs
            items={SHOWCASE_TABS}
            activeKey={showcaseTab}
            onChange={setShowcaseTab}
            ariaLabel="Product showcase views"
          />

          {showcaseTab === "dashboard" && (
            <div className="showcase-grid">
              <div className="showcase-copy">
                <h3>Dashboard Overview</h3>
                <p>See today&apos;s completion progress, active streaks, and pending routines at a glance.</p>
                <ul className="showcase-bullets">
                  <li><FiCheck style={{ color: "var(--success)" }} /> Real-time KPI cards for active habits and streaks</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> 7-day completion chart &amp; consistency strip</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Quick Add Habit modal from anywhere</li>
                </ul>
              </div>
              <div className="showcase-preview-box">
                <ProgressChart data={DEMO_CHART_DATA} maxValue={3} height={180} />
              </div>
            </div>
          )}

          {showcaseTab === "habits" && (
            <div className="showcase-grid">
              <div className="showcase-copy">
                <h3>Habit Management</h3>
                <p>Create, edit, filter, and complete your routines without clutter.</p>
                <ul className="showcase-bullets">
                  <li><FiCheck style={{ color: "var(--success)" }} /> Daily and Weekly frequency options</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Search and status filtering</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Configurable delete confirmation</li>
                </ul>
              </div>
              <div className="showcase-preview-box">
                <div className="preview-habits-list">
                  {DEMO_HABITS.map((h, i) => (
                    <div className="preview-habit-row" key={h._id}>
                      <div className="preview-row-left">
                        <div className={`preview-icon-box ${i === 0 ? "violet" : i === 1 ? "green" : "orange"}`}>
                          {i === 0 ? <FiCode /> : i === 1 ? <FiBookOpen /> : <FiActivity />}
                        </div>
                        <div className="preview-row-meta">
                          <strong className="preview-row-title">{h.name}</strong>
                          <span className="preview-row-sub">{h.frequency} &bull; {h.streak} day streak</span>
                        </div>
                      </div>
                      <Badge tone={i < 2 ? "success" : "neutral"}>{i < 2 ? "Done" : "Pending"}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {showcaseTab === "analytics" && (
            <div className="showcase-grid">
              <div className="showcase-copy">
                <h3>Progress Charts</h3>
                <p>Inspect 7-day and 30-day completion trends and day-of-week patterns.</p>
                <ul className="showcase-bullets">
                  <li><FiCheck style={{ color: "var(--success)" }} /> Interactive bar charts with date tooltips</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Per-habit consistency breakdown</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Current and longest streak metrics</li>
                </ul>
              </div>
              <div className="showcase-preview-box">
                <ProgressChart data={DEMO_CHART_DATA} maxValue={3} height={190} />
              </div>
            </div>
          )}

          {showcaseTab === "calendar" && (
            <div className="showcase-grid">
              <div className="showcase-copy">
                <h3>Monthly Calendar Heatmap</h3>
                <p>Visualize active days across any month and inspect completions by date.</p>
                <ul className="showcase-bullets">
                  <li><FiCheck style={{ color: "var(--success)" }} /> Activity intensity levels</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Month navigation &amp; Today jump</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Click any date to view completed habits</li>
                </ul>
              </div>
              <div className="showcase-preview-box">
                <CalendarHeatmap
                  year={DEMO_CALENDAR_YEAR}
                  month={DEMO_CALENDAR_MONTH}
                  habits={DEMO_HABITS}
                  selectedDate={demoSelectedDate}
                  onSelectDate={setDemoSelectedDate}
                  onPrevMonth={() => {}}
                  onNextMonth={() => {}}
                  onToday={() => {}}
                />
              </div>
            </div>
          )}

          {showcaseTab === "achievements" && (
            <div className="showcase-grid">
              <div className="showcase-copy">
                <h3>Achievement Milestones</h3>
                <p>Stay motivated with 6 milestone badges tied directly to your real streaks and check-ins.</p>
                <ul className="showcase-bullets">
                  <li><FiCheck style={{ color: "var(--success)" }} /> Creation, completion, and streak milestones</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Clear progress bars for locked badges</li>
                  <li><FiCheck style={{ color: "var(--success)" }} /> Automatic unlock states</li>
                </ul>
              </div>
              <div className="showcase-preview-box">
                <AchievementCard item={DEMO_ACHIEVEMENT} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* G. Benefits Section */}
      <section className="home-section">
        <div className="home-section-head">
          <span className="section-pretitle">BENEFITS</span>
          <h2>Why Habit Tracker works</h2>
          <p>Clear structure for turning daily intentions into lasting routines.</p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="home-feature-icon"><FiCheckSquare /></div>
            <div>
              <h3 style={{ margin: "0 0 4px", fontSize: "16px" }}>Make daily routines easier to track</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                Keep all your daily and weekly habits in one organized workspace.
              </p>
            </div>
          </div>

          <div className="benefit-card">
            <div className="home-feature-icon"><FiTrendingUp /></div>
            <div>
              <h3 style={{ margin: "0 0 4px", fontSize: "16px" }}>See progress clearly</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                Track daily percentages, completion trends, and per-habit consistency rates.
              </p>
            </div>
          </div>

          <div className="benefit-card">
            <div className="home-feature-icon"><FiCalendar /></div>
            <div>
              <h3 style={{ margin: "0 0 4px", fontSize: "16px" }}>Understand consistency</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                Spot strong days and gaps immediately with the monthly activity heatmap.
              </p>
            </div>
          </div>

          <div className="benefit-card">
            <div className="home-feature-icon"><FiAward /></div>
            <div>
              <h3 style={{ margin: "0 0 4px", fontSize: "16px" }}>Recognize milestones &amp; review history</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                Unlock achievement badges and browse your complete chronological check-in log.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* H. FAQ Section */}
      <section id="faq" className="home-section">
        <div className="home-section-head">
          <span className="section-pretitle">FAQ</span>
          <h2>Frequently asked questions</h2>
          <p>Everything you need to know about Habit Tracker.</p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div className="faq-item" key={item.q}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                {isOpen && <div className="faq-answer">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* I & J. Footer CTA + Main Footer */}
      <Footer showCta={true} />
    </div>
  );
}

export default Home;
