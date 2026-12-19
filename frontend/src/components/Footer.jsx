import { Link } from "react-router-dom";
import { TbArrowRight, TbBrandGithub, TbBrandLinkedin } from "react-icons/tb";
import BrandMark from "./BrandMark";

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
              Get Started <TbArrowRight />
            </Link>
          </div>
        </section>
      )}

      <footer className="site-footer" aria-label="Site footer">
        <div className="site-footer-main">
          {/* Brand */}
          <div className="footer-brand-col">
            <Link to="/" className="home-brand">
              <BrandMark size={28} />
              <span>Habit Tracker</span>
            </Link>
            <p className="footer-brand-desc">
              Build better routines, stay consistent, and celebrate your everyday progress.
            </p>
            <div className="footer-social-row">
              <a
                href="https://github.com/ankitpal32"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Habit Tracker creator on GitHub"
              >
                <TbBrandGithub aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/ankitpal32/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Habit Tracker creator on LinkedIn"
              >
                <TbBrandLinkedin aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Group 1 — Product */}
          <nav aria-label="Product links">
            <h3 className="footer-col-title">Product</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/#capabilities" className="footer-nav-link">Capabilities</Link>
              </li>
              <li>
                <Link to="/#method" className="footer-nav-link">Method</Link>
              </li>
              <li>
                <Link to="/#faq" className="footer-nav-link">FAQ</Link>
              </li>
            </ul>
          </nav>

          {/* Group 2 — Explore */}
          <nav aria-label="Explore links">
            <h3 className="footer-col-title">Explore</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/about" className="footer-nav-link">About</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-nav-link">Contact</Link>
              </li>
            </ul>
          </nav>

          {/* Group 3 — Account */}
          <nav aria-label="Account links">
            <h3 className="footer-col-title">Account</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/login" className="footer-nav-link">Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="footer-nav-link">Create Account</Link>
              </li>
            </ul>
          </nav>

          {/* Group 4 — Legal */}
          <nav aria-label="Legal links">
            <h3 className="footer-col-title">Legal</h3>
            <ul className="footer-link-list">
              <li>
                <Link to="/privacy" className="footer-nav-link">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="footer-nav-link">Terms &amp; Conditions</Link>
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
              <Link to="/terms" className="footer-nav-link">Terms &amp; Conditions</Link>
            </div>
            <span>Built for daily consistency.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
