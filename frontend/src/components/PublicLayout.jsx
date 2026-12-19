import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TbArrowRight, TbMenu2, TbX } from "react-icons/tb";
import BrandMark from "./BrandMark";
import Footer from "./Footer";
import "../pages/Home.css";

function PublicLayout({ children, showCta = true }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

      <header className="lp-header">
        <div className="lp-nav-inner">
          <Link to="/" className="lp-brand">
            <BrandMark size={30} />
            <span>Habit Tracker</span>
          </Link>

          <nav className="lp-nav-links" aria-label="Primary navigation">
            <Link to="/" className="lp-nav-link">Home</Link>
            <Link to="/about" className="lp-nav-link">About</Link>
            <Link to="/contact" className="lp-nav-link">Contact</Link>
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
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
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

      <main id="main-content" className="public-info-main page-enter">
        {children}
      </main>

      <Footer showCta={showCta} />
    </div>
  );
}

export default PublicLayout;
