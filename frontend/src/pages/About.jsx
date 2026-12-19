import { Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout";

function About() {
  return (
    <PublicLayout showCta={true}>
      <article className="public-info-card">
        <span className="page-pretitle">ABOUT</span>
        <h1>About Habit Tracker</h1>
        <p className="public-info-lead">
          Habit Tracker is a focused web application built to help individuals define daily and weekly routines, record check-ins without friction, and review their consistency over time.
        </p>

        <section className="public-info-section">
          <h2>Why It Was Built</h2>
          <p>
            Many productivity tools pack in social feeds, noisy notifications, and complex point systems that get in the way of simply doing the work. Habit Tracker was built to provide a calm, structured workspace focused on one thing: helping you show up consistently and see an honest record of your effort.
          </p>
        </section>

        <section className="public-info-section">
          <h2>What You Can Do</h2>
          <ul className="public-info-list">
            <li>
              <strong>Create and organize habits:</strong> Add routines with Daily or Weekly cadences, search and filter your list, and update or remove habits anytime.
            </li>
            <li>
              <strong>One-click UTC check-ins:</strong> Mark habits complete for today&apos;s UTC date directly from your Dashboard or Habits view.
            </li>
            <li>
              <strong>Automatic streak tracking:</strong> Consecutive completions increment your streak automatically, while missed days reset Daily streaks cleanly.
            </li>
            <li>
              <strong>Progress charts &amp; monthly heatmap:</strong> Review 7-day and 30-day completion trends, per-habit consistency rates, and an interactive monthly calendar heatmap.
            </li>
            <li>
              <strong>History &amp; milestone badges:</strong> Browse a chronological log of past check-ins and unlock six milestone badges tied to your actual habit count, completions, and streaks.
            </li>
          </ul>
        </section>

        <section className="public-info-section">
          <h2>Technology Stack</h2>
          <p>
            The frontend is built with React 19, Vite, and React Router. The backend API runs on Node.js and Express 5, using MongoDB Atlas (via Mongoose) for data storage, bcryptjs for password hashing, and JSON Web Tokens (JWT) for session authentication.
          </p>
        </section>

        <section className="public-info-section">
          <h2>Questions or Feedback</h2>
          <p>
            If you have a question about how the application works or want to report an issue, reach out through the{" "}
            <Link to="/contact" className="public-inline-link">Contact page</Link>{" "}
            or inspect the source code on{" "}
            <a
              href="https://github.com/ankitpal32"
              target="_blank"
              rel="noopener noreferrer"
              className="public-inline-link"
            >
              GitHub
            </a>.
          </p>
        </section>
      </article>
    </PublicLayout>
  );
}

export default About;
