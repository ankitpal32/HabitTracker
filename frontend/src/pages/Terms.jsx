import { Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout";

function Terms() {
  return (
    <PublicLayout showCta={false}>
      <article className="public-info-card">
        <span className="page-pretitle">LEGAL</span>
        <h1>Terms &amp; Conditions</h1>
        <p className="legal-meta-bar">Last updated: December 19, 2026</p>
        <p className="public-info-lead">
          By creating an account or using Habit Tracker, you agree to these Terms &amp; Conditions. Please read them carefully.
        </p>

        <section className="public-info-section">
          <h2>1. Account Registration &amp; Responsibilities</h2>
          <p>
            To use the habit tracking workspace, you must register with a name, a valid email address, and a password of at least 6 characters. You agree to provide accurate registration details and to use the service only for lawful, personal productivity tracking.
          </p>
        </section>

        <section className="public-info-section">
          <h2>2. Account Credentials</h2>
          <p>
            You are responsible for keeping your password and active browser session secure. Do not share your login credentials or active JWT session token with others. If you believe your account has been accessed without permission, change your password immediately from your Profile page.
          </p>
        </section>

        <section className="public-info-section">
          <h2>3. Acceptable Use</h2>
          <p>
            You agree not to misuse the application, attempt unauthorized access to other users&apos; data, overload the API or Contact form with automated spam, or interfere with the normal operation of the service.
          </p>
        </section>

        <section className="public-info-section">
          <h2>4. Habit Data &amp; User-Generated Content</h2>
          <p>
            You retain ownership of the habit names, routines, and check-in history you create inside Habit Tracker. By storing this data in the application, you grant us permission only to store, process, and display it back to you as required to operate the service.
          </p>
        </section>

        <section className="public-info-section">
          <h2>5. Service Availability &amp; Maintenance</h2>
          <p>
            Habit Tracker is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis. We may update, modify, or temporarily pause parts of the service for maintenance, bug fixes, or hosting updates without prior notice.
          </p>
        </section>

        <section className="public-info-section">
          <h2>6. Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, Habit Tracker and its developer are not liable for any indirect, incidental, or consequential damages, or for any loss of habit records or streak data arising from service interruptions, browser storage clearing, or third-party hosting outages.
          </p>
        </section>

        <section className="public-info-section">
          <h2>7. Account Suspension or Termination</h2>
          <p>
            Automated account deletion and self-service suspension controls are not currently built into the application. However, the project maintainer reserves the right to remove or restrict accounts that abuse the service or violate these terms. You may request manual removal of your account data via the{" "}
            <Link to="/contact" className="public-inline-link">Contact page</Link>.
          </p>
        </section>

        <section className="public-info-section">
          <h2>8. Changes to These Terms</h2>
          <p>
            These Terms &amp; Conditions may be updated as the application evolves. Any changes will be reflected on this page with an updated revision date.
          </p>
        </section>

        <section className="public-info-section">
          <h2>9. Contact</h2>
          <p>
            If you have questions about these terms, please reach out through the{" "}
            <Link to="/contact" className="public-inline-link">Contact page</Link>.
          </p>
        </section>
      </article>
    </PublicLayout>
  );
}

export default Terms;
