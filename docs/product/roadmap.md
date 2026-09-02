# Product & Technical Roadmap

- **Status:** Complete Delivery Candidate
- **Date:** 2026-09-02
- **Purpose:** Track capabilities and milestones delivered for the Habit Shaper application.

## Done (Implemented Core Capabilities)

- [x] **Core Stack Bootstrap:** React 19, Vite, TypeScript strict mode, and Tailwind CSS v4.
- [x] **App Shell & Composition:** Root error boundary (`ErrorBoundary`), fallback UI (`ErrorPage`), and TanStack Query + Auth provider wiring (`AppProviders`).
- [x] **Declarative Client Routing:** `react-router-dom` v7 configuration in `src/app/routes.tsx` with dynamic code-splitting, `ProtectedRoute` guard, and `Suspense` fallback.
- [x] **Catch-All 404 Route:** `NotFoundPage` handling unmatched client URLs.
- [x] **Centralized API Architecture:** `apiClient` with native `fetch`, Bearer token auto-attachment, uppercase `API_ENDPOINTS` constants, and `ApiError` normalization.
- [x] **Authentication (Frontend & Backend):**
  - User registration and login with email and password (minimum 8 characters).
  - JWT token storage in `localStorage` and auto-session re-hydration.
  - Public `/login` and `/register` views with responsive UI and validation.
- [x] **Habit Building Module:**
  - Create positive habits (e.g. Meditate, Exercise, Read).
  - Daily completion marking with instant streak increment.
  - Weekly completion rate calculation (% and missed days per week).
  - Edit and delete actions.
- [x] **Habit Breaking Module:**
  - Create negative habits to break (e.g. Smoking, Junk Food, Doomscrolling).
  - Clean streak tracking (consecutive days without the habit).
  - Log Relapse modal with trigger notes and immediate clean streak reset to 0.
  - Daily relapse prevention lock.
- [x] **Goal Management Module:**
  - Add, edit, and remove goals linked to specific habits.
  - Target streak settings with progress bar and auto-calculated target date.
  - Goal achieved badge when streak target is reached.
  - Direct "Set Goal" action from habit cards and header toolbar.
- [x] **Backend & Database Service:**
  - Fastify + Node.js + TypeScript layered architecture (Controller -> Service -> Repository).
  - MySQL database integration with automated table migrations and demo seeder.
- [x] **Containerization:**
  - Root `compose.yml` multi-container orchestration (Frontend, Backend, MySQL) ready for one-command review via `docker compose up -d`.
