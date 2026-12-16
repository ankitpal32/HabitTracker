import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Footer from "../components/Footer";
import logo from "../images/logo.png";

const PAGE_CONTENT = {
  about: {
    pretitle: "ABOUT",
    title: "About Habit Tracker",
    intro:
      "Habit Tracker is a focused productivity application designed to help you build daily and weekly routines, track streaks, and review your consistency over time.",
    sections: [
      {
        heading: "What Habit Tracker Provides",
        body: "Create daily or weekly habits, mark completions in one click, monitor streak progress, inspect monthly activity heatmaps, and unlock achievement milestones."
      },
      {
        heading: "Built with Modern Full-Stack Architecture",
        body: "Powered by React and Vite on the frontend and Node.js, Express, and MongoDB Atlas on the backend, with JWT authentication and bcrypt password hashing."
      }
    ]
  },
  contact: {
    pretitle: "CONTACT",
    title: "Contact & Project Support",
    intro:
      "Habit Tracker is maintained on GitHub. You can report bugs, inspect the source code, or open an issue directly on the project repository.",
    sections: [
      {
        heading: "GitHub Repository",
        body: "Visit github.com/ankitpal32/HabitTracker to view project documentation, report issues, or follow updates."
      }
    ]
  },
  privacy: {
    pretitle: "LEGAL",
    title: "Privacy Policy",
    intro:
      "Habit Tracker respects your privacy and stores only the information required to operate your account and habit tracking workspace.",
    sections: [
      {
        heading: "Account & Habit Data",
        body: "Your name, email address, hashed password (via bcryptjs), habits, streaks, and completion dates are stored in MongoDB Atlas and isolated to your authenticated user ID."
      },
      {
        heading: "Browser Storage",
        body: "Your signed JWT session token, UI theme preference, default habit frequency, delete confirmation preference, and optional local profile avatar are stored in your browser's localStorage."
      }
    ]
  },
  terms: {
    pretitle: "LEGAL",
    title: "Terms of Service",
    intro:
      "By creating an account or using Habit Tracker, you agree to use the service responsibly for personal habit and routine tracking.",
    sections: [
      {
        heading: "Your Account",
        body: "You are responsible for maintaining the confidentiality of your login credentials. You may update your profile, change your password, or delete your habits at any time."
      },
      {
        heading: "Service Availability",
        body: "Habit Tracker is provided as-is for personal productivity tracking without warranty of uninterrupted availability."
      }
    ]
  }
};

function PublicInfoPage({ pageKey }) {
  const data = PAGE_CONTENT[pageKey] || PAGE_CONTENT.about;
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  return (
    <div className="home-view">
      <header className="home-navbar">
        <div className="home-nav-container">
          <Link to="/" className="home-brand">
            <img src={logo} alt="Habit Tracker Logo" className="home-brand-logo" />
            <span>Habit Tracker</span>
          </Link>
          <div className="home-nav-links" style={{ display: "flex" }}>
            <Link to="/" className="home-nav-link">
              <FiArrowLeft style={{ verticalAlign: "middle", marginRight: "4px" }} />
              Home
            </Link>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary">
                Dashboard
              </Link>
            ) : (
              <Link to="/register" className="btn-primary">
                Get Started
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="public-info-main page-enter">
        <article className="public-info-card">
          <span className="page-pretitle">{data.pretitle}</span>
          <h1>{data.title}</h1>
          <p style={{ margin: 0, color: "var(--color-text-secondary)", fontSize: "15px" }}>
            {data.intro}
          </p>

          {data.sections.map((sec) => (
            <section className="public-info-section" key={sec.heading}>
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </section>
          ))}
        </article>
      </main>

      <Footer showCta={true} />
    </div>
  );
}

export default PublicInfoPage;
