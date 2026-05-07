<div align="center">

# TRACER
## Behavioral Intelligence Operating System

Behavior-first reflection, evidence-driven logging, and AI-guided pattern analysis for people who want clarity instead of noise.

<p>
  <img src="https://img.shields.io/badge/Frontend-React%2019-111827?style=for-the-badge&logo=react&logoColor=61dafb" alt="React 19" />
  <img src="https://img.shields.io/badge/Backend-Express%205-111827?style=for-the-badge&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/Database-MongoDB-111827?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB" />
  <img src="https://img.shields.io/badge/AI-Gemini-111827?style=for-the-badge&logo=google&logoColor=8ab4f8" alt="Gemini" />
</p>

<p>
  <img src="https://img.shields.io/badge/Auth-JWT-1f2937?style=for-the-badge" alt="JWT Auth" />
  <img src="https://img.shields.io/badge/UI-Tailwind%20CSS-1f2937?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Status-Active%20Development-1f2937?style=for-the-badge" alt="Active Development" />
  <img src="https://img.shields.io/badge/Experience-Premium%20Cinematic-1f2937?style=for-the-badge" alt="Premium UX" />
</p>

</div>

---

## Product Vision

TRACER is not a generic productivity tracker and it is not a motivational habit app.

It is a behavioral intelligence layer: a system designed to help users record what actually happened, resolve unfinished actions honestly, and interpret repeated evidence with more clarity than self-narrative usually allows.

Most productivity tools optimize planning, output, or surface-level consistency. TRACER is built around a sharper question:

> What does repeated behavior quietly prove?

The product exists to reduce emotional distortion, overconfident self-description, and vague reflection. It turns daily actions into evidence, then turns that evidence into identity-level guidance through structured analysis and AI-assisted interpretation.

The result is a calmer, more precise operating system for self-observation.

---

## Core Features

### Authentication System
Secure account creation and login flows powered by JWT-based authentication. Frontend auth state is stored locally and synchronized across the app, while protected backend routes validate bearer tokens before returning behavioral data.

### Behavioral Logging
Users can record actions as `pending`, `completed`, or `failed`, with support for planned time, actual time, and failure reasons. This keeps the system focused on behavioral truth rather than vague intention.

### Resolution Workflow
TRACER distinguishes between open loops and resolved outcomes. Users can revisit unfinished tasks, mark them completed or failed, and preserve the reason behind the outcome.

### AI Insight Generation
The analysis layer transforms behavioral history into structured feedback using Google Gemini when an API key is present, with a local fallback insight engine when AI is unavailable.

### Metrics and Pattern Detection
The platform calculates completion rate, failure rate, average effort, consistency, pending load, strongest behavioral signals, and repeated failure reasons.

### Protected Experience Design
Authenticated and guest states are intentionally different. Guests can preview the system architecture and product surfaces, while members unlock real logging, analysis, and behavioral history management.

### Premium UI System
The interface uses restrained motion, dark cinematic surfaces, high-contrast typography, clear interaction hierarchy, and low-noise layouts to support reflection rather than overwhelm it.

### Developer-Friendly Frontend Patterns
Shared route guards, an error boundary, toast notifications, modular page components, and a centralized API client help keep the client side predictable and maintainable.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router DOM 7, Vite 8 |
| Styling | Tailwind CSS, PostCSS, custom design tokens |
| Icons | Lucide React |
| Backend | Express 5, Node.js, CORS, dotenv |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| AI Layer | Google Gemini API (`gemini-1.5-flash` by default) |
| Validation | Service-layer validation utilities |
| DX Tooling | ESLint, nodemon, React Compiler, Vite |

---

## Architecture Overview

### Frontend
- React SPA with route-based pages for `Home`, `Logs`, `Insights`, `Login`, and `Signup`
- Shared navigation, footer, toast system, and error boundary
- Public-only auth pages and guarded member flows
- Local auth persistence through a centralized API utility

### Backend
- Express API split into routes, controllers, services, middleware, models, and utilities
- Focused route groups for auth, logs, analysis, and users
- MongoDB-backed persistence via Mongoose
- AI analysis isolated behind a service layer for resilience and future extensibility

### API Flow
1. Frontend calls `apiRequest(...)`
2. JWT is attached automatically when available
3. Express routes dispatch to controllers
4. Controllers read/write MongoDB documents
5. Analysis requests assemble metrics and patterns
6. Gemini or fallback logic returns structured insight payloads

### Authentication Flow
1. User signs up or logs in
2. Backend validates payload and issues a JWT-backed auth response
3. Frontend stores `{ user, token }` in local storage
4. Protected API requests send `Authorization: Bearer <token>`
5. Backend middleware verifies token and hydrates `req.user`

### AI Request Lifecycle
1. User opens the insight workflow
2. Server loads recent logs for the authenticated user
3. Base metrics and patterns are computed
4. Gemini receives a constrained JSON-only behavioral coaching prompt
5. If Gemini fails or is not configured, fallback insight logic responds safely

---

## Folder Structure

```text
Tracer/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── analysisController.js
│   │   ├── authController.js
│   │   ├── logController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Log.js
│   │   └── User.js
│   ├── routes/
│   │   ├── analysisRoutes.js
│   │   ├── authRoutes.js
│   │   ├── logRoutes.js
│   │   └── userRoutes.js
│   ├── services/
│   │   ├── authService.js
│   │   └── geminiInsightService.js
│   ├── utils/
│   │   ├── analysisHelpers.js
│   │   ├── authResponse.js
│   │   ├── authValidation.js
│   │   └── generateToken.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── PublicOnlyRoute.jsx
│   │   ├── Skeleton.jsx
│   │   ├── Toast.jsx
│   │   └── ToastContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Insights.jsx
│   │   ├── Login.jsx
│   │   ├── Logs.jsx
│   │   └── Signup.jsx
│   ├── utils/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── eslint.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Installation Guide

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Tracer
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
cd ..
```

### 4. Configure environment variables

Create local environment files from the provided examples:

```bash
cp .env.example .env
cp server/.env.example server/.env
```

### 5. Run the frontend

```bash
npm run dev
```

### 6. Run the backend

In a separate terminal:

```bash
cd server
npm run dev
```

### 7. Production build

```bash
npm run build
```

### 8. Preview the frontend build

```bash
npm run preview
```

---

## Environment Variables

### Frontend `.env`

```env
VITE_API_URL=http://127.0.0.1:5050
```

### Backend `server/.env`

```env
MONGO_URI=your_mongodb_connection_string
MONGO_DB_NAME=tracer
JWT_SECRET=your_strong_jwt_secret
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-1.5-flash
PORT=5050
```

### Variable Reference

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Frontend API base URL |
| `MONGO_URI` | MongoDB connection string |
| `MONGO_DB_NAME` | Database name used by Mongoose |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `CLIENT_URL` | Allowed frontend origins for CORS |
| `GEMINI_API_KEY` | Enables Gemini insight generation |
| `GEMINI_MODEL` | Overrides the default Gemini model |
| `PORT` | Backend server port |

---

## Git Ignore Protection

Sensitive files and generated artifacts should never be committed.

Recommended entries:

```gitignore
.env
server/.env
node_modules
server/node_modules
dist
coverage
build
```

The current project already ignores common logs, editor files, and `dist`, but environment secrets should always remain local to your machine.

---

## Security Notes

- Never commit `MONGO_URI`, `JWT_SECRET`, or `GEMINI_API_KEY`
- Use a strong JWT secret in production
- Restrict MongoDB network access and IP allowlists
- Keep `CLIENT_URL` explicit in deployed environments
- Treat Gemini API usage as a server-side concern only
- Prefer HTTPS, secure hosting, and rotated secrets for public deployments

---

## UI / UX Philosophy

TRACER is intentionally restrained.

The interface is designed around:

- precision over spectacle
- calm surfaces over dashboard noise
- honest interaction states over motivational decoration
- premium motion and spacing over clutter
- behavioral clarity over generic productivity tropes

The product language is cinematic, but the interaction model stays quiet. The goal is not to impress with density. The goal is to create an environment where reflection feels direct, calm, and credible.

---

## Responsive Design

The frontend uses adaptive layouts built with Tailwind utility patterns across:

- desktop navigation and mobile menu states
- multi-column hero and panel compositions
- stacked forms and analytics cards on smaller screens
- guest and authenticated layouts with responsive spacing

The UI also includes accessible interaction patterns such as visible focus states, readable contrast, and guarded auth navigation flows.

---

## Developer Experience

TRACER is structured to stay readable as it grows.

- Modular backend split by responsibility
- Service-layer auth and AI orchestration
- Centralized API client for auth-aware requests
- Route guards for public/member experiences
- Shared UI primitives for toasts, error recovery, and skeleton loading
- Design tokens and utility classes for a consistent visual system

This makes the codebase approachable for iteration, easier to demo, and more stable for future feature expansion.

---

## Future Roadmap

- richer behavioral trend timelines
- recurring pattern clustering and longitudinal summaries
- deeper analysis confidence and evidence traceability
- exportable reports for coaching, reflection, or journaling
- more granular user settings and profile preferences
- production deployment hardening and observability
- expanded AI orchestration with model selection and audit-friendly prompts

---

## Development Commands

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
cd server
npm run dev
npm start
```

---

## Notes

This repository currently does not use a formal software license.

Built for learning, experimentation, and product exploration.
