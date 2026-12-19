import { useState } from "react";
import { TbAlertCircle, TbBrandGithub, TbBrandLinkedin, TbCircleCheck, TbSend } from "react-icons/tb";
import PublicLayout from "../components/PublicLayout";
import { Button, Input } from "../components/ui";
import api, { getErrorMessage } from "../services/api";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Message must be at least 10 characters long.");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/contact", {
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage
      });

      setSuccess(response.data?.message || "Your message has been sent and recorded.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(getErrorMessage(err, "Unable to send your message. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout showCta={false}>
      <article className="public-info-card">
        <span className="page-pretitle">CONTACT</span>
        <h1>Contact &amp; Inquiries</h1>
        <p className="public-info-lead">
          Have a question, bug report, or privacy request? Send a message below and it will be recorded directly in the application database.
        </p>

        {error && (
          <div className="auth-inline-alert error" role="alert" style={{ marginTop: "18px" }}>
            <TbAlertCircle />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="auth-inline-alert success" role="status" style={{ marginTop: "18px" }}>
            <TbCircleCheck />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="contact-form-grid" noValidate>
          <div className="contact-form-row-2">
            <Input
              label="Your Name"
              type="text"
              placeholder="e.g. Ankit Pal"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              maxLength={80}
              disabled={loading}
              required
            />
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
              required
            />
          </div>

          <Input
            label="Subject"
            type="text"
            placeholder="What is your message about?"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setError("");
            }}
            maxLength={140}
            disabled={loading}
            required
          />

          <div className="ui-field">
            <label className="ui-label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              className="ui-input contact-textarea"
              rows={5}
              placeholder="Write your message (at least 10 characters)..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setError("");
              }}
              maxLength={2000}
              disabled={loading}
              required
            />
          </div>

          <div className="contact-submit-row">
            <Button type="submit" variant="primary" size="lg" loading={loading}>
              <TbSend /> {loading ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </form>

        <section className="public-info-section">
          <h2>Developer Profiles</h2>
          <p>
            You can also view the project or reach the developer via these verified profiles:
          </p>
          <div className="contact-links-row">
            <a
              href="https://github.com/ankitpal32"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <TbBrandGithub /> GitHub (@ankitpal32)
            </a>
            <a
              href="https://www.linkedin.com/in/ankitpal32/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <TbBrandLinkedin /> LinkedIn
            </a>
          </div>
        </section>
      </article>
    </PublicLayout>
  );
}

export default Contact;
