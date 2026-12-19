import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  TbArrowRight,
  TbAward,
  TbCalendarEvent,
  TbChartBar,
  TbCheck,
  TbChecklist,
  TbChevronDown,
  TbChevronUp,
  TbFlame,
  TbHistory,
  TbMenu2,
  TbX
} from "react-icons/tb";
import Footer from "../components/Footer";
import BrandMark from "../components/BrandMark";
import PageTransition from "../components/PageTransition";
import "./Home.css";

const CAPABILITIES = [
  {
    icon: <TbChecklist />,
    title: "Daily & Weekly Routines",
    desc: "Organize habits by cadence and record completions in a single click from your dashboard."
  },
  {
    icon: <TbFlame />,
    title: "Automatic Streak Engine",
    desc: "Consecutive UTC check-ins increment your streak automatically and reset cleanly when missed."
  },
  {
    icon: <TbChartBar />,
    title: "7 & 30-Day Progress Charts",
    desc: "Inspect completion trends, per-habit consistency rates, and day-of-week patterns."
  },
  {
    icon: <TbCalendarEvent />,
    title: "Monthly Activity Heatmap",
    desc: "Spot strong weeks and quiet days across any month, and click any date to review check-ins."
  },
  {
    icon: <TbAward />,
    title: "Six Milestone Badges",
    desc: "Unlock achievement cards tied directly to your real habit count, total completions, and streaks."
  },
  {
    icon: <TbHistory />,
    title: "Chronological Check-in Log",
    desc: "Browse every past completion grouped by date so nothing you built gets lost."
  }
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
    q: "How is my data stored and secured?",
    a: "Passwords are hashed with bcryptjs, authentication uses signed JWT tokens, and every habit and completion record is isolated per user in MongoDB Atlas."
  }
];

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const isAuthenticated = Boolean(localStorage.getItem("token"));

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="lp-root">
      <a href="#main-content" className="lp-skip-link">
        Skip to content
      </a>

      {/* Header */}
      <header className="lp-header">
        <div className="lp-nav-inner">
          <Link to="/" className="lp-brand">
            <BrandMark size={30} />
            <span>Habit Tracker</span>
          </Link>

          <nav className="lp-nav-links" aria-label="Primary navigation">
            <a href="#method" className="lp-nav-link">How It Works</a>
            <a href="#capabilities" className="lp-nav-link">Features</a>
            <a href="#faq" className="lp-nav-link">FAQ</a>
          </nav>

          <div className="lp-nav-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="lp-btn-primary">
                Go to Dashboard <TbArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/login" className="lp-nav-link">Sign In</Link>
                <Link to="/register" className="lp-btn-primary">Get Started</Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="lp-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <TbX /> : <TbMenu2 />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="lp-mobile-drawer" aria-label="Mobile navigation">
            <a href="#method" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#capabilities" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            {isAuthenticated ? (
              <Link to="/dashboard" className="lp-btn-primary" onClick={() => setMobileMenuOpen(false)}>
                Go to Dashboard <TbArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="lp-btn-primary" onClick={() => setMobileMenuOpen(false)}>
                  Get Started <TbArrowRight />
                </Link>
              </>
            )}
          </nav>
        )}
      </header>

      <main id="main-content">
        <PageTransition>
        {/* Hero Section */}
        <section className="lp-hero">
          <div className="lp-container">
            <div className="lp-hero-content">
              <div className="lp-eyebrow">
                <span className="lp-eyebrow-dot" aria-hidden="true" />
                <span>Habit Tracker Workspace</span>
              </div>
              <h1 className="lp-hero-title">Small Habits. Big Progress.</h1>
              <p className="lp-hero-subtitle">
                Make consistency a part of your everyday life.
              </p>
              <p className="lp-hero-lead">
                Track your daily and weekly habits, understand your progress with 7-day and 30-day charts, and build routines that help you move forward — one day at a time.
              </p>

              <div className="lp-hero-ctas">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="lp-btn-primary lp-btn-lg">
                    Go to Dashboard <TbArrowRight />
                  </Link>
                ) : (
                  <Link to="/register" className="lp-btn-primary lp-btn-lg">
                    Get Started <TbArrowRight />
                  </Link>
                )}
                <a href="#capabilities" className="lp-btn-secondary">
                  Explore Features
                </a>
              </div>

              <div className="lp-hero-facts">
                <span className="lp-hero-fact">
                  <TbCheck aria-hidden="true" /> Daily &amp; weekly cadences
                </span>
                <span className="lp-hero-fact">
                  <TbCheck aria-hidden="true" /> Automatic UTC streaks
                </span>
                <span className="lp-hero-fact">
                  <TbCheck aria-hidden="true" /> 7 &amp; 30-day charts
                </span>
                <span className="lp-hero-fact">
                  <TbCheck aria-hidden="true" /> Monthly calendar heatmap
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="method" className="lp-section">
          <div className="lp-container">
            <div className="lp-section-head">
              <span className="lp-section-kicker">How It Works</span>
              <h2 className="lp-section-title">Three simple steps to build momentum</h2>
              <p className="lp-section-desc">
                Start small, stay consistent, and review your progress clearly.
              </p>
            </div>

            <div className="lp-method-grid">
              <article className="lp-method-item">
                <span className="lp-method-num">01</span>
                <h3>Create Your Habits</h3>
                <p>
                  Add habits with a clear name and choose Daily or Weekly frequency so your routine matches real life.
                </p>
              </article>
              <article className="lp-method-item">
                <span className="lp-method-num">02</span>
                <h3>Track Your Progress</h3>
                <p>
                  Mark routines complete in one click. Each check-in logs today&apos;s UTC date and updates your streak immediately.
                </p>
              </article>
              <article className="lp-method-item">
                <span className="lp-method-num">03</span>
                <h3>Build Consistency</h3>
                <p>
                  Use 7-day and 30-day charts alongside your monthly heatmap to spot strong weeks and keep improving.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Capabilities / Features Section */}
        <section id="capabilities" className="lp-section lp-section-alt">
          <div className="lp-container">
            <div className="lp-cap-layout">
              <div className="lp-cap-sticky">
                <span className="lp-section-kicker">Features</span>
                <h2 className="lp-section-title">Everything you need to stay consistent</h2>
                <p className="lp-section-desc">
                  Focused tools designed around real daily execution, without clutter or distractions.
                </p>
              </div>

              <div className="lp-cap-list">
                {CAPABILITIES.map((item) => (
                  <article className="lp-cap-row" key={item.title}>
                    <div className="lp-cap-icon" aria-hidden="true">
                      {item.icon}
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="lp-section">
          <div className="lp-container">
            <div className="lp-faq-grid">
              <div>
                <span className="lp-section-kicker">FAQ</span>
                <h2 className="lp-section-title">Frequently asked questions</h2>
                <p className="lp-section-desc">
                  Everything you need to know about how routines, UTC streaks, and account data work.
                </p>
              </div>

              <div className="lp-faq-list">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div className="lp-faq-item" key={item.q}>
                      <button
                        type="button"
                        className="lp-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        {isOpen ? <TbChevronUp aria-hidden="true" /> : <TbChevronDown aria-hidden="true" />}
                      </button>
                      {isOpen && <div className="lp-faq-answer">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        </PageTransition>
      </main>

      <Footer showCta={true} />
    </div>
  );
}

export default Home;
