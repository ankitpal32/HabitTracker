import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import {
  TbAlertCircle,
  TbArrowLeft,
  TbBolt,
  TbCheck,
  TbCircleCheck,
  TbEdit
} from "react-icons/tb";
import { Input, Button } from "../components/ui";
import BrandMark from "../components/BrandMark";

const DEMO_EMAIL = "demo@habittrack.com";
const DEMO_PASSWORD = "Password@123";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* Core login execution */
  const performLogin = async (targetEmail, targetPassword) => {
    if (loading) return;

    setError("");
    setSuccess("");

    if (!targetEmail.trim() || !targetPassword) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      let response;
      try {
        response = await api.post("/auth/login", {
          email: targetEmail.trim(),
          password: targetPassword
        });
      } catch (err) {
        if (
          targetEmail.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() &&
          (err.response?.status === 401 || err.response?.status === 400)
        ) {
          try {
            await api.post("/auth/register", {
              name: "Demo Recruiter",
              email: DEMO_EMAIL,
              password: DEMO_PASSWORD
            });
            response = await api.post("/auth/login", {
              email: DEMO_EMAIL,
              password: DEMO_PASSWORD
            });
          } catch {
            throw err;
          }
        } else {
          throw err;
        }
      }

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      window.dispatchEvent(new Event("userUpdated"));

      setSuccess("Login successful! Redirecting to dashboard...");
      setTimeout(() => {
        navigate("/dashboard");
      }, 450);
    } catch (err) {
      console.error("Login error:", err);
      setError(
        getErrorMessage(err, "Login failed. Please verify your credentials.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();
    performLogin(email, password);
  };

  const handleQuickDemoLogin = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    performLogin(DEMO_EMAIL, DEMO_PASSWORD);
  };

  const handleAutofill = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError("");
  };

  return (
    <div className="auth-viewport">
      <Link to="/" className="auth-back-nav">
        <TbArrowLeft /> Back to Home
      </Link>

      <div className="auth-split-shell page-enter">
        <aside className="auth-aside-panel" aria-label="Workspace overview">
          <Link to="/" className="auth-aside-brand">
            <BrandMark size={30} />
            <span>Habit Tracker</span>
          </Link>

          <div>
            <span className="auth-aside-kicker">Daily Consistency</span>
            <h2 className="auth-aside-title">Pick up right where you left off.</h2>
            <p className="auth-aside-copy">
              Your streaks, 7-day and 30-day completion charts, and monthly heatmap are ready.
            </p>
            <ul className="auth-aside-list">
              <li><TbCheck aria-hidden="true" /> One-click daily &amp; weekly check-ins</li>
              <li><TbCheck aria-hidden="true" /> Automatic UTC streak tracking</li>
              <li><TbCheck aria-hidden="true" /> Six milestone achievements</li>
            </ul>
          </div>

          <span className="auth-aside-foot">Habit Tracker Workspace</span>
        </aside>

        <div className="auth-card-box">
          <div className="auth-brand-header">
            <h1 className="auth-heading">Welcome back</h1>
            <p className="auth-description">
              Sign in to continue your habit streaks and routines.
            </p>
          </div>

          {error && (
            <div className="auth-inline-alert error" role="alert">
              <TbAlertCircle />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="auth-inline-alert success" role="status">
              <TbCircleCheck />
              <span>{success}</span>
            </div>
          )}

        <form onSubmit={handleLogin} className="auth-form-body">
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            disabled={loading}
            autoComplete="email"
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            disabled={loading}
            autoComplete="current-password"
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            style={{ width: "100%", marginTop: "4px" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="auth-divider">
          <span>or recruiter demo</span>
        </div>

        <div className="demo-auth-box">
          <span className="demo-auth-title">
            <TbBolt /> Quick Demo Access
          </span>
          <p className="demo-auth-hint">
            One-click instant login for reviewers to test all features.
          </p>
          <div className="demo-auth-actions">
            <button
              type="button"
              className="btn-demo-quick"
              onClick={handleQuickDemoLogin}
              disabled={loading}
            >
              <TbBolt /> {loading ? "Signing in..." : "Demo Login (1-Click)"}
            </button>
            <button
              type="button"
              className="btn-demo-fill"
              onClick={handleAutofill}
              disabled={loading}
            >
              <TbEdit /> Autofill
            </button>
          </div>
        </div>

        <p className="auth-bottom-text">
          Don&apos;t have an account? <Link to="/register">Create one</Link>
        </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
