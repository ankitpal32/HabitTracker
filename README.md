# Habit Tracker

A full-stack MERN habit-tracking web application for building daily and weekly routines, recording UTC check-ins, maintaining automatic streaks, and reviewing consistency through charts, a monthly calendar heatmap, and chronological history.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-habittracker--two--iota.vercel.app-4F46E5?style=flat-square)](https://habittracker-two-iota.vercel.app/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%2F%20Mongoose%209-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Live Demo](#live-demo)
- [Key Features](#key-features)
- [Application Screenshots](#application-screenshots)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Database Configuration](#database-configuration)
- [Running the Application Locally](#running-the-application-locally)
- [API Documentation](#api-documentation)
- [Authentication and Security](#authentication-and-security)
- [Available Scripts](#available-scripts)
- [Testing](#testing)
- [Deployment Information](#deployment-information)
- [Future Improvements](#future-improvements)
- [Contributing Guidelines](#contributing-guidelines)
- [License](#license)
- [Developer Information and Contact](#developer-information-and-contact)

---

## Project Overview

Habit Tracker provides a focused personal workspace without social feeds or unnecessary gamification. Users can create daily or weekly habits, mark completions in a single click, review automatic streak counts, inspect 7-day and 30-day progress charts, browse a monthly activity heatmap, and review their complete chronological check-in log.

Public pages (`/`, `/about`, `/contact`, `/privacy`, `/terms`, `/login`, `/register`) are accessible without signing in, while all workspace routes (`/dashboard`, `/habits`, `/progress`, `/calendar`, `/history`, `/achievements`, `/profile`, `/settings`) are protected by JWT authentication.

---

## Live Demo

- **Production URL:** [https://habittracker-two-iota.vercel.app/](https://habittracker-two-iota.vercel.app/)
- **Source Repository:** [https://github.com/ankitpal32/HabitTracker](https://github.com/ankitpal32/HabitTracker)

---

## Key Features

Every feature listed below is implemented and verified in the repository source code:

- **User Registration & Authentication:** Account creation with duplicate-email prevention, password hashing with `bcryptjs`, and signed 7-day JWT sessions.
- **Public Marketing, Info & Legal Pages:** Landing page (`/`), About (`/about`), Contact (`/contact` backed by MongoDB), Privacy Policy (`/privacy` referencing India's DPDP Act, 2023 and DPDP Rules, 2025), and Terms & Conditions (`/terms`).
- **Habit Management (CRUD):** Create, edit, search, filter, and delete habits with `Daily` or `Weekly` frequency options.
- **One-Click Daily Check-Ins:** Mark habits completed for today's UTC date (`YYYY-MM-DD`). Repeated clicks on the same day are safely idempotent.
- **Automatic Streak Calculation:** Consecutive daily completions increment `streak`; missing a day resets `Daily` habit streaks automatically when habits are fetched.
- **Overview Dashboard:** Displays active habit totals, today's completion progress, active streaks, pending routines, and quick habit creation.
- **Progress Analytics:** Interactive 7-day and 30-day bar charts with date tooltips and per-habit consistency breakdowns.
- **Monthly Calendar Heatmap:** Activity intensity heatmap across any month with month navigation, Today jump, and date selection.
- **Completion History:** Chronological timeline of past check-ins grouped by date.
- **Achievement Milestones:** Up to 6 milestone badges tied directly to actual habit counts, total completions, and streaks.
- **User Profile Management:** Edit display name and email, change passwords securely, and select a local profile avatar (stored in browser `localStorage`).
- **Settings & Preferences:** Toggle dark/light theme, default habit frequency, delete confirmation prompts, and collapsible sidebar state.
- **Contact Form:** Validated public inquiry form persisted directly to MongoDB via `POST /api/contact`.
- **Global Smooth Scrolling & Navigation:** Automatic scroll-to-top on route changes, smooth hash-link scrolling (`/#capabilities`, `/#method`, `/#faq`), floating Back-to-Top button, subtle page transitions, and `prefers-reduced-motion` support.

---

## Application Screenshots

> Screenshots have not been captured into the repository yet. Once captured, save them under a `screenshots/` folder at the repository root and update the table below with Markdown image links (for example, `![Dashboard](screenshots/dashboard.png)`).

| View | Route | Planned File Path | Status |
| --- | --- | --- | --- |
| Home Page | `/` | `screenshots/home.png` | Pending |
| Login & Registration | `/login`, `/register` | `screenshots/auth.png` | Pending |
| Dashboard | `/dashboard` | `screenshots/dashboard.png` | Pending |
| Habit Management | `/habits` | `screenshots/habits.png` | Pending |
| Progress Analytics | `/progress` | `screenshots/progress.png` | Pending |
| Calendar Heatmap | `/calendar` | `screenshots/calendar.png` | Pending |
| Achievements | `/achievements` | `screenshots/achievements.png` | Pending |
| Profile | `/profile` | `screenshots/profile.png` | Pending |
| Settings | `/settings` | `screenshots/settings.png` | Pending |

---

## Technology Stack

Versions are taken directly from `package.json`, `backend/package.json`, and `frontend/package.json`:

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| **Frontend** | React | `^19.2.8` | UI component library |
| | React DOM | `^19.2.8` | DOM rendering |
| | React Router DOM | `^7.18.2` | Client-side routing & protected routes |
| | Axios | `^1.19.0` | HTTP client with JWT request/response interceptors |
| | React Icons | `^5.7.0` | Tabler (`tb`) and Feather (`fi`) icon sets |
| | Vanilla CSS | — | Custom semantic token system (light & dark themes) |
| **Backend** | Node.js | 18+ recommended | Server runtime |
| | Express | `^5.2.1` | REST API framework & routing |
| | CORS | `^2.8.6` | Origin-aware cross-origin middleware |
| | dotenv | `^17.4.2` | Environment variable loading |
| **Database** | MongoDB Atlas | — | Cloud document database |
| | Mongoose | `^9.9.2` | Schema validation, indexing & connection pooling |
| **Auth & Security** | bcryptjs | `^3.0.3` | Password hashing (10 salt rounds) |
| | jsonwebtoken | `^9.0.3` | Signed JWT token generation & verification |
| **Dev & Build Tools** | Vite | `^8.2.0` | Frontend dev server & production bundler |
| | `@vitejs/plugin-react` | `^6.0.4` | React Fast Refresh & JSX transform |
| | ESLint | `^10.8.0` | Static linting (`eslint-plugin-react-hooks`, `react-refresh`) |
| | Nodemon | `^3.1.14` | Backend auto-restart during development |
| | Postman | — | API test collection (`Postman/HabitTracker.postman_collection.json`) |
| **Deployment** | Vercel | v2 config | Hosts static Vite build + `/api` serverless Express handler |

---

## Project Architecture

The application follows a decoupled client–server architecture deployed as a unified project on Vercel:

- In **development**, Vite serves the React SPA (`http://localhost:5173`) and Axios defaults to `http://localhost:3000/api` for the Express backend.
- In **production**, Vercel serves the static bundle from `frontend/dist` and rewrites `/api/(.*)` requests to `api/index.js`, which exports the Express app from `backend/server.js`.
- Database connections are cached globally in `backend/config/db.js` to reuse pools cleanly across serverless invocations.

```mermaid
flowchart LR
    User["Browser (React 19 SPA)"] -->|HTTPS / REST + Bearer JWT| API["Express 5 API (backend/server.js)"]
    API -->|Auth Middleware| Routes["authRoutes / habitRoutes / contactRoutes"]
    Routes -->|Mongoose 9 ODM| DB[("MongoDB Atlas (HabitTracker)")]
```

---

## Folder Structure

```text
HabitTracker/
├── api/
│   └── index.js                          # Vercel serverless entry point exporting Express app
├── backend/
│   ├── config/
│   │   ├── db.js                         # Cached MongoDB Atlas connection manager
│   │   └── jwt.js                        # JWT secret helper (requires JWT_SECRET in prod)
│   ├── controllers/
│   │   ├── authController.js             # Register, login, profile, password handlers
│   │   ├── contactController.js          # Contact form validation & DB persistence
│   │   └── habitController.js            # Habit CRUD & UTC streak completion logic
│   ├── middleware/
│   │   └── authMiddleware.js             # Bearer JWT verification guard (protect)
│   ├── models/
│   │   ├── ContactMessage.js             # Contact inquiry schema
│   │   ├── Habit.js                      # Habit & completion history schema
│   │   └── User.js                       # User account schema
│   ├── routes/
│   │   ├── authRoutes.js                 # /api/auth endpoints
│   │   ├── contactRoutes.js              # /api/contact endpoint
│   │   └── habitRoutes.js                # /api/habits endpoints
│   ├── tests/
│   │   └── integration.test.js           # Node.js built-in test runner suite
│   ├── .env.example                      # Backend environment template
│   ├── package.json
│   └── server.js                         # Express app setup, CORS, health checks, routes
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                       # Reusable Badge, Button, Card, Input, Modal, Tabs, Toast, etc.
│   │   │   ├── AchievementCard.jsx
│   │   │   ├── BackToTop.jsx             # Accessible floating scroll-to-top button
│   │   │   ├── BrandMark.jsx             # Reusable geometric SVG brand mark
│   │   │   ├── CalendarHeatmap.jsx
│   │   │   ├── Footer.jsx                # Public footer (Brand + Product, Explore, Account, Legal)
│   │   │   ├── HabitCard.jsx
│   │   │   ├── HabitFormModal.jsx
│   │   │   ├── Layout.jsx                # Authenticated app shell (Sidebar + Topbar + Mobile Nav)
│   │   │   ├── PageTransition.jsx        # Subtle fade/slide route entrance wrapper
│   │   │   ├── ProgressChart.jsx
│   │   │   ├── ProtectedRoute.jsx        # Redirects unauthenticated visitors to /login
│   │   │   ├── PublicLayout.jsx          # Shared public header/footer layout
│   │   │   ├── ScrollToTop.jsx           # Global route scroll reset & smooth hash navigation
│   │   │   ├── Sidebar.jsx
│   │   │   └── Topbar.jsx
│   │   ├── images/
│   │   │   └── logo.png
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Calendar.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Habits.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Home.css
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Privacy.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Progress.jsx
│   │   │   ├── PublicInfoPage.jsx        # Legacy info page component (unrouted)
│   │   │   ├── Register.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── Terms.jsx
│   │   ├── services/
│   │   │   └── api.js                    # Axios instance, base URL resolver & error formatter
│   │   ├── utils/                        # Habit icon & navigation config helpers
│   │   ├── App.css
│   │   ├── App.jsx                       # Route definitions & global scroll/back-to-top wiring
│   │   ├── index.css                     # Master semantic color & typography tokens
│   │   └── main.jsx
│   ├── .env.example                      # Frontend environment template
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Postman/
│   └── HabitTracker.postman_collection.json
├── .env.example                          # Root environment template
├── package.json                          # Root scripts & backend deps for serverless build
├── vercel.json                           # Vercel build & rewrite configuration
└── README.md
```

---

## Installation and Setup

### Prerequisites

- **Node.js** `v18` or higher
- **npm** (bundled with Node.js)
- **MongoDB Atlas** cluster URI (or a local MongoDB instance)

### 1. Clone the Repository

```bash
git clone https://github.com/ankitpal32/HabitTracker.git
cd HabitTracker
```

### 2. Install Dependencies

Install dependencies at the root, backend, and frontend:

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

### 3. Configure Environment Variables

Copy the example templates and populate your own values (never commit real `.env` files):

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

---

## Environment Variables

All variable names below are verified directly from `backend/config/db.js`, `backend/config/jwt.js`, `backend/server.js`, and `frontend/src/services/api.js`.

### Backend / Root (`.env` or `backend/.env`)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `MONGODB_URI` | Yes | — | MongoDB connection string (`MONGO_URI` is also accepted as a fallback) |
| `MONGODB_DB_NAME` | No | `HabitTracker` | Target database name passed to Mongoose |
| `JWT_SECRET` | Yes (production) | Dev fallback key | Secret used to sign and verify 7-day JWTs (required when `NODE_ENV=production`) |
| `PORT` | No | `3000` | Port for local Express server |
| `NODE_ENV` | No | — | Set to `production` in production environments |
| `FRONTEND_URL` | No | — | Optional allowed CORS origin if frontend is hosted on a separate domain |
| `CLIENT_URL` | No | — | Optional additional allowed CORS origin |

### Frontend (`frontend/.env`)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `VITE_API_URL` | No | `http://localhost:3000` (dev) / relative `/api` (prod) | Backend base URL override without trailing `/api` |

---

## Database Configuration

`backend/config/db.js` connects using Mongoose with connection pooling (`maxPoolSize: 10`), `bufferCommands: false`, and global caching for serverless compatibility. Three collections are created automatically as records are inserted:

- **`users`**: `name` (max 50 chars), `email` (unique, lowercase), `password` (bcrypt hash), `createdAt`, `updatedAt`.
- **`habits`**: `userId` (indexed ref to `User`), `name` (max 100 chars), `frequency` (`Daily` default), `streak` (min 0), `completedToday` (Boolean), `completedDates` (`[String]` of UTC `YYYY-MM-DD`), `lastCompletedDate`, `createdAt`, `updatedAt`.
- **`contactmessages`**: `name` (max 80 chars), `email` (lowercase), `subject` (max 140 chars), `message` (10–2000 chars), `createdAt`, `updatedAt`.

---

## Running the Application Locally

Start the backend and frontend in two separate terminals from the repository root:

**Terminal 1 — Backend API (`http://localhost:3000`):**

```bash
npm run dev:backend
```

**Terminal 2 — Frontend Client (`http://localhost:5173`):**

```bash
npm run dev:frontend
```

Verify backend and database connectivity by opening `http://localhost:3000/api/health`.

---

## API Documentation

All API routes are mounted at both `/api/...` and `/...`. Protected routes require the header:

```text
Authorization: Bearer <jwt_token>
```

### Health Check

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Reports backend status, MongoDB readiness, and env configuration flags (aliases: `/health`, `/api/health/db`, `/health/db`) |

Example `200` response:

```json
{
  "status": "ok",
  "backend": "running",
  "database": "connected",
  "jwtConfigured": true,
  "dbConfigured": true
}
```

### Authentication (`/api/auth`)

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate credentials and receive a 7-day JWT |
| `GET` | `/api/auth/me` | Protected | Fetch authenticated user's profile (excludes password) |
| `PUT` | `/api/auth/profile` | Protected | Update authenticated user's `name` and `email` |
| `PUT` | `/api/auth/password` | Protected | Change authenticated user's password |

**`POST /api/auth/register` — Request:**

```json
{
  "name": "Ankit Pal",
  "email": "user@example.com",
  "password": "Password@123"
}
```

**`POST /api/auth/register` — `201` Response:**

```json
{
  "message": "Registration successful",
  "user": {
    "id": "64f0...",
    "name": "Ankit Pal",
    "email": "user@example.com"
  }
}
```

**`POST /api/auth/login` — `200` Response:**

```json
{
  "message": "Login successful",
  "token": "<jwt_token>",
  "user": {
    "id": "64f0...",
    "name": "Ankit Pal",
    "email": "user@example.com"
  }
}
```

### Habits (`/api/habits`)

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/habits` | Protected | List all habits for the logged-in user (auto-resets stale `completedToday` / missed `Daily` streaks) |
| `GET` | `/api/habits/:id` | Protected | Retrieve a single habit by ObjectId |
| `POST` | `/api/habits` | Protected | Create a new habit (`name` required, `frequency` defaults to `Daily`) |
| `PUT` | `/api/habits/:id` | Protected | Update habit fields (`name`, `frequency`, `streak`, `completedToday`, `lastCompletedDate`, `completedDates`) |
| `PUT` | `/api/habits/:id/complete` | Protected | Mark habit complete for today's UTC date and update streak |
| `DELETE` | `/api/habits/:id` | Protected | Permanently delete a habit owned by the user |

**`POST /api/habits` — Request:**

```json
{
  "name": "Read 20 Pages",
  "frequency": "Daily"
}
```

**`PUT /api/habits/:id/complete` — `200` Response:** Returns the updated habit document containing `completedToday: true`, incremented `streak`, `lastCompletedDate`, and updated `completedDates` array.

### Contact (`/api/contact`)

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/contact` | Public | Validate and save a contact inquiry to MongoDB |

**`POST /api/contact` — Request:**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Feedback",
  "message": "Sharing feedback about Habit Tracker."
}
```

**`POST /api/contact` — `201` Response:**

```json
{
  "message": "Your message has been sent and recorded.",
  "id": "6b26..."
}
```

---

## Authentication and Security

- **Password Hashing:** `bcryptjs` with 10 salt rounds before persistence.
- **Session Tokens:** Signed JWT (`jsonwebtoken`, 7-day expiry) verified via `backend/middleware/authMiddleware.js`.
- **Per-User Data Isolation:** All habit queries filter by `userId: req.userId`.
- **CORS Restrictions:** Production mode allows same-origin requests plus explicitly configured `CLIENT_URL`, `FRONTEND_URL`, and Vercel deployment URLs.
- **Current Limitations (documented transparently):**
  - JWT tokens are stored in browser `localStorage` rather than `HttpOnly` cookies.
  - Profile avatars selected on `/profile` are stored only in browser `localStorage`.
  - No automated self-service account deletion, 2FA, or email verification/password-reset flow is currently implemented.

---

## Available Scripts

### Root (`package.json`)

| Command | Description |
| --- | --- |
| `npm run dev:backend` | Start backend in watch mode (`cd backend && npm run dev`) |
| `npm run dev:frontend` | Start Vite frontend dev server (`cd frontend && npm run dev`) |
| `npm start` | Start backend with Node (`node backend/server.js`) |
| `npm run build` | Install frontend deps and build production bundle |

### Backend (`backend/package.json`)

| Command | Description |
| --- | --- |
| `npm run dev` | Run `nodemon server.js` |
| `npm start` | Run `node server.js` |

### Frontend (`frontend/package.json`)

| Command | Description |
| --- | --- |
| `npm run dev` | Launch Vite dev server |
| `npm run lint` | Run ESLint across `frontend/` |
| `npm run build` | Build production bundle into `frontend/dist` |
| `npm run preview` | Preview the built production bundle locally |

---

## Testing

### Integration Tests

The repository includes an integration test suite at `backend/tests/integration.test.js` using Node.js's built-in `node:test` and `node:assert/strict` modules. Test writes are isolated into a separate database (`HabitTracker_AuditTest`).

```bash
node --test backend/tests/integration.test.js
```

> Note: Running this integration suite requires a reachable `MONGODB_URI` in your environment. It was not executed during this documentation-only update.

### Postman Collection

Import [`Postman/HabitTracker.postman_collection.json`](./Postman/HabitTracker.postman_collection.json) into Postman to test authentication and habit CRUD endpoints interactively.

### Frontend Lint & Build Verification

```bash
cd frontend
npm run lint
npm run build
```

Verified in this session: `npm run lint` exited with code `0`, and `npm run build` succeeded (`134 modules transformed`, output written to `frontend/dist/`).

---

## Deployment Information

Deployment is configured via [`vercel.json`](./vercel.json):

- **Build command:** `cd frontend && npm install && npm run build`
- **Output directory:** `frontend/dist`
- **Rewrites:**
  - `/api/(.*)` → `/api` (handled by `api/index.js`)
  - `/((?!api/).*)` → `/index.html` (SPA fallback)

Configure `MONGODB_URI`, `JWT_SECRET`, and (optionally) `MONGODB_DB_NAME` in your Vercel project environment settings before deploying. Leave `VITE_API_URL` unset on Vercel so the frontend uses relative `/api` requests automatically.

---

## Future Improvements

- Automated self-service account deletion and data export.
- `HttpOnly` cookie-based session storage to replace `localStorage` JWTs.
- Email verification and password-reset flows.
- Optional habit reminders and browser notifications.
- Automated frontend component and end-to-end tests.

---

## Contributing Guidelines

1. Fork the repository and create a feature branch from `main`.
2. Keep changes focused and follow the existing code style.
3. Run `cd frontend && npm run lint && npm run build` before opening a pull request.
4. Do not commit `.env` files, credentials, or sensitive data.
5. Open a pull request describing what changed and how it was tested.

---

## License

No `LICENSE` file is currently present in this repository. All rights remain with the repository owner unless a license file is added.

---

## Developer Information and Contact

- **Developer:** Ankit Pal
- **Portfolio:** [https://www.ankitpal.xyz/](https://www.ankitpal.xyz/)
- **GitHub:** [https://github.com/ankitpal32](https://github.com/ankitpal32)
- **Repository:** [https://github.com/ankitpal32/HabitTracker](https://github.com/ankitpal32/HabitTracker)
- **Live Demo:** [https://habittracker-two-iota.vercel.app/](https://habittracker-two-iota.vercel.app/)
- **In-App Contact Form:** Available at `/contact` on the live site
