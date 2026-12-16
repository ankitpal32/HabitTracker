import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiArrowLeft,
  FiZap,
  FiEdit3
} from "react-icons/fi";
import { Input, Button } from "../components/ui";
import logo from "../images/logo.png";

const DEMO_NAME = "Demo Recruiter";
const DEMO_EMAIL = "demo@habittrack.com";
const DEMO_PASSWORD = "Password@123";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const getPasswordStrength = () => {
    if (!password) return "";
    let score = 0;
    if (password.length >= 6) score += 1;
    if (/[A-Z]/.test(password) || /[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) return "Weak";
    if (score === 2) return "Medium";
    return "Strong";
  };

  const passwordStrength = getPasswordStrength();

  const handleAutofillDemo = () => {
    setName(DEMO_NAME);
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setConfirmPassword(DEMO_PASSWORD);
    setError("");
    setSuccess("");
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    if (loading) return;

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill all required fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password
      });

      setSuccess(
        response.data.message || "Account created successfully! Redirecting to login..."
      );

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      console.error("Registration error:", err);
      setError(
        getErrorMessage(err, "Registration failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-viewport">
      <Link to="/" className="auth-back-nav">
        <FiArrowLeft /> Back to Home
      </Link>

      <div className="auth-card-box page-enter">
        <div className="auth-brand-header">
          <img src={logo} alt="HabitTrack Logo" className="auth-brand-logo" />
          <h1 className="auth-heading">Create an account</h1>
          <p className="auth-description">
            Start tracking, building streaks, and elevating your daily habits.
          </p>
        </div>

        {error && (
          <div className="auth-inline-alert error" role="alert">
            <FiAlertCircle />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="auth-inline-alert success" role="status">
            <FiCheckCircle />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="auth-form-body">
          <Input
            label="Full Name"
            type="text"
            placeholder="e.g. Ankit Pal"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
              setSuccess("");
            }}
            disabled={loading}
            autoComplete="name"
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
              setSuccess("");
            }}
            disabled={loading}
            autoComplete="email"
          />

          <div>
            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
                setSuccess("");
              }}
              disabled={loading}
              autoComplete="new-password"
            />

            {password && (
              <div className="strength-meter-wrap">
                <div className="strength-label-row">
                  <span>Strength</span>
                  <span className={`strength-val ${passwordStrength.toLowerCase()}`}>
                    {passwordStrength}
                  </span>
                </div>
                <div className="strength-bars">
                  <div className={`bar ${passwordStrength ? "active " + passwordStrength.toLowerCase() : ""}`} />
                  <div className={`bar ${passwordStrength === "Medium" || passwordStrength === "Strong" ? "active " + passwordStrength.toLowerCase() : ""}`} />
                  <div className={`bar ${passwordStrength === "Strong" ? "active strong" : ""}`} />
                </div>
              </div>
            )}
          </div>

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Repeat your password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
              setSuccess("");
            }}
            disabled={loading}
            autoComplete="new-password"
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            style={{ width: "100%", marginTop: "4px" }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <div className="auth-divider">
          <span>or recruiter autofill</span>
        </div>

        <div className="demo-auth-box">
          <span className="demo-auth-title">
            <FiZap /> Recruiter Quick Fill
          </span>
          <p className="demo-auth-hint">
            Populate sample registration information with one click.
          </p>
          <div className="demo-auth-actions">
            <button
              type="button"
              className="btn-demo-quick"
              onClick={handleAutofillDemo}
              disabled={loading}
            >
              <FiEdit3 /> Autofill Demo Details
            </button>
          </div>
        </div>

        <p className="auth-bottom-text">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
