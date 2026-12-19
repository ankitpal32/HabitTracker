import { Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout";

function Privacy() {
  return (
    <PublicLayout showCta={false}>
      <article className="public-info-card">
        <span className="page-pretitle">LEGAL</span>
        <h1>Privacy Policy</h1>
        <p className="legal-meta-bar">Last updated: December 19, 2026</p>
        <p className="public-info-lead">
          This Privacy Policy explains what data Habit Tracker collects, how it is stored and used based on the application&apos;s actual codebase, and what limitations currently apply.
        </p>

        <section className="public-info-section">
          <h2>1. Information We Collect</h2>
          <ul className="public-info-list">
            <li>
              <strong>Account registration data:</strong> When you register, we collect your name, email address (stored in lowercase), and password.
            </li>
            <li>
              <strong>Habit &amp; progress data:</strong> When you use the workspace, we store each habit&apos;s name, frequency (Daily or Weekly), current streak count, completion status, and completion dates (UTC <code>YYYY-MM-DD</code> strings) linked to your user ID.
            </li>
            <li>
              <strong>Contact inquiries:</strong> If you submit the form on the Contact page, we store your name, email address, subject, and message in the database so we can review and respond.
            </li>
          </ul>
        </section>

        <section className="public-info-section">
          <h2>2. Authentication &amp; Browser Storage</h2>
          <p>
            Authentication uses signed JSON Web Tokens (JWT). When you sign in, your browser stores the following keys in <code>localStorage</code>:
          </p>
          <ul className="public-info-list">
            <li><code>token</code> — your signed JWT session token sent in the <code>Authorization</code> header for API requests.</li>
            <li><code>user</code> — basic profile details (ID, name, email) for rendering the UI.</li>
            <li><code>darkMode</code>, <code>defaultFrequency</code>, <code>confirmDelete</code>, <code>sidebarCollapsed</code> — local UI preferences.</li>
            <li><code>profileImage_&lt;userId&gt;</code> (or <code>profileImage</code>) — if you choose a profile picture in Profile settings, it is stored only in your browser&apos;s <code>localStorage</code> and is not uploaded to the backend database.</li>
          </ul>
        </section>

        <section className="public-info-section">
          <h2>3. Database Storage &amp; Third-Party Services</h2>
          <p>
            Account records, habits, and contact messages are stored in MongoDB Atlas via Mongoose, with habit queries scoped to your authenticated <code>userId</code>. Habit Tracker does not use third-party advertising networks, behavioral analytics trackers, or data brokers. For typography, the frontend loads stylesheet assets from Google Fonts (<code>fonts.googleapis.com</code>).
          </p>
        </section>

        <section className="public-info-section">
          <h2>4. Data Retention &amp; Deletion</h2>
          <p>
            You can edit or delete individual habits at any time from your Dashboard or Habits page. Automated self-service account deletion is not currently implemented in the application. To request deletion of your account or contact inquiry data, please submit a request through the{" "}
            <Link to="/contact" className="public-inline-link">Contact page</Link>.
          </p>
        </section>

        <section className="public-info-section">
          <h2>5. Security Practices &amp; Actual Limitations</h2>
          <p>
            Passwords are hashed using <code>bcryptjs</code> (10 salt rounds) before storage, and authenticated API endpoints require a valid JWT bearer token. In production deployments over HTTPS, traffic between your browser and the server is encrypted in transit.
          </p>
          <p style={{ marginTop: "10px" }}>
            <strong>Current limitations:</strong> JWT tokens are stored in browser <code>localStorage</code> rather than <code>HttpOnly</code> cookies; two-factor authentication, automated email verification, and automated password-reset emails are not implemented. No software system can guarantee absolute security.
          </p>
        </section>

        <section className="public-info-section">
          <h2>6. Indian Privacy Framework (DPDP Act, 2023 &amp; DPDP Rules, 2025)</h2>
          <p>
            Habit Tracker is developed in India. Under India&apos;s{" "}
            <strong>Digital Personal Data Protection Act, 2023</strong> (enacted August 11, 2023) and the{" "}
            <strong>Digital Personal Data Protection Rules, 2025</strong> (notified by the Ministry of Electronics and Information Technology on November 14, 2025), obligations are rolling out on a phased commencement timeline: Rules 1, 2, and 17–21 took immediate effect upon notification, Rule 4 (Consent Managers) takes effect after 1 year (November 2026), and substantive Data Fiduciary obligations under Rules 3, 5–16, and 22–23 take effect after 18 months (May 2027).
          </p>
          <p style={{ marginTop: "10px" }}>
            Official notifications and texts are published by the{" "}
            <a
              href="https://www.meity.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="public-inline-link"
            >
              Ministry of Electronics and Information Technology (MeitY)
            </a>{" "}
            and the{" "}
            <a
              href="https://www.pib.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="public-inline-link"
            >
              Press Information Bureau (PIB)
            </a>.
          </p>
          <p style={{ marginTop: "10px" }}>
            <strong>Important notice:</strong> Publishing this Privacy Policy does not by itself mean the application is legally certified or fully compliant with all provisions of the DPDP Act, 2023 or DPDP Rules, 2025. Before commercial or broad public operation, formal legal review and engineering additions (such as self-service account erasure, itemized consent notices, and breach-notification workflows) are recommended.
          </p>
        </section>

        <section className="public-info-section">
          <h2>7. Contact for Privacy Requests</h2>
          <p>
            For questions, corrections, or data deletion requests, please use the{" "}
            <Link to="/contact" className="public-inline-link">Contact page</Link>.
          </p>
        </section>
      </article>
    </PublicLayout>
  );
}

export default Privacy;
