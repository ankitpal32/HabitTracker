import { Link } from "react-router-dom";
import { FiArrowRight, FiGithub } from "react-icons/fi";
import logo from "../images/logo.png";

function Footer({ showCta = true }) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {showCta && (
        <section className="footer-cta-band" aria-label="Get started call to action">
          <div className="footer-cta-card">
            <span className="section-pretitle">GET STARTED</span>
            <h2>Make Every Day Count.</h2>
            <p>
              Small steps today. Meaningful progress tomorrow. Start building routines that last.
            </p>
            <Link to="/register" className="btn-primary ui-btn-lg">
              Get Started <FiArrowRight />
            </Link>
          </div>
        </section>
      )}

      <footer className="site-footer" aria-label="Site footer">
        <div className="site-footer-main">
          {/* Column 1 — Brand */}
          <div>
            <Link to="/" className="home-brand">
              <img src={logo} alt="Habit Tracker Logo" className="home-brand-logo" />
              <span>Habit Tracker</span>
            </Link>
            <p className="footer-brand-desc">
              Build better routines, stay consistent, and celebrate your everyday progress.
            </p>
            <div className="footer-social-row">
              <a
                href="https://github.com/ankitpal32/HabitTracker"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Habit Tracker on GitHub"
              >
                <FiGithub />
              </a>
            </div>
          </div>

          {/* Column 2 — Product */}
          <nav aria-label="Product links">
            <h3 className="footer-col-title">Product</h3>
            <ul className="footer-link-list">
              <li>
                <a href="/#features" className="footer-nav-link">Features</a>
              </li>
              <li>
                <a href="/#how-it-works" className="footer-nav-link">How It Works</a>
              </li>
              <li>
                <Link to="/dashboard" className="footer-nav-link">Dashboard</Link>
              </li>
              <li>
                <Link to="/achievements" className="footer-nav-link">Achievements</Link>
              </li>
            </ul>
          </nav>

          {/* Column 3 — Explore */}
          <nav aria-label="Explore links">
            <h3 className="footer-col-title">Explore</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/progress" className="footer-nav-link">Progress</Link>
              </li>
              <li>
                <Link to="/calendar" className="footer-nav-link">Habit Calendar</Link>
              </li>
              <li>
                <Link to="/history" className="footer-nav-link">History</Link>
              </li>
              <li>
                <a href="/#faq" className="footer-nav-link">FAQ</a>
              </li>
            </ul>
          </nav>

          {/* Column 4 — Account & Information */}
          <nav aria-label="Account and information links">
            <h3 className="footer-col-title">Account &amp; Information</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/login" className="footer-nav-link">Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="footer-nav-link">Create Account</Link>
              </li>
              <li>
                <Link to="/about" className="footer-nav-link">About</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-nav-link">Contact</Link>
              </li>
              <li>
                <Link to="/privacy" className="footer-nav-link">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="footer-nav-link">Terms of Service</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="site-footer-bottom">
          <div className="site-footer-bottom-inner">
            <span>&copy; {currentYear} Habit Tracker. All rights reserved.</span>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="footer-nav-link">Privacy Policy</Link>
              <Link to="/terms" className="footer-nav-link">Terms of Service</Link>
            </div>
            <span>Built for daily consistency.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
