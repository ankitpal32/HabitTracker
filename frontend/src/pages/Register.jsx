import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle, FiArrowLeft, FiZap, FiEdit3 } from "react-icons/fi";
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* Password strength evaluation */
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

  /* Autofill demo details */
  const handleAutofillDemo = () => {
    setName(DEMO_NAME);
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setConfirmPassword(DEMO_PASSWORD);
    setError("");
  };

  /* Register user */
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

      <div className="auth-card-box">
        <div className="auth-brand-header">
          <img src={logo} alt="HabitTrack Logo" className="auth-brand-logo" />
          <h1 className="auth-heading">Create an account</h1>
          <p className="auth-description">
            Start tracking, building streaks, and elevating your daily habits.
          </p>
        </div>

        {error && (
          <div className="auth-inline-alert error">
            <FiAlertCircle />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="auth-inline-alert success">
            <FiCheckCircle />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="auth-form-body">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="e.g. Ankit Pal"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              disabled={loading}
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="ankit@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
                setSuccess("");
              }}
              disabled={loading}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                disabled={loading}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle-trigger"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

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

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Repeat your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
                disabled={loading}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle-trigger"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary auth-submit-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="auth-divider">
          <span>or recruiter autofill</span>
        </div>

        <div className="demo-auth-box">
          <div className="demo-auth-header">
            <span className="demo-auth-title">
              <FiZap /> Recruiter Quick Fill
            </span>
          </div>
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