import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start"
          });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const rafId = window.requestAnimationFrame(() => {
          scrollToTarget();
        });
        return () => window.cancelAnimationFrame(rafId);
      }
      return undefined;
    }

    if (pathnameChanged) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    return undefined;
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
