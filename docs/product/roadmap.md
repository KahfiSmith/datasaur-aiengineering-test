# Product & Technical Roadmap

- **Status:** Working draft (planning artifact — distinguishes implemented foundation from future intent)
- **Date:** 2026-09-01
- **Purpose:** Track capabilities that exist in the repository versus planned enhancements, providing a clear build order.

## Done (Implemented Foundation)

- [x] **Core Stack Bootstrap:** React 19, Vite 7, TypeScript strict mode, and Tailwind CSS v4.
- [x] **App Shell & Composition:** Root error boundary (`ErrorBoundary`), fallback UI (`ErrorPage`), and TanStack Query provider wiring (`AppProviders`).
- [x] **Declarative Client Routing:** `react-router-dom` v7 configuration in `src/app/routes.tsx` with dynamic chunk code-splitting and `Suspense` fallback (`LoadingPage`).
- [x] **Catch-All 404 Route:** `NotFoundPage` handling unmatched client URLs.
- [x] **Centralized API Architecture:** `apiClient` with base URL resolution, query string formatting, and `ApiError` normalization.
- [x] **TanStack Query Setup:** Global `QueryClient` configured with production caching/retry defaults.
- [x] **Reusable UI Primitives:** `Button` (with variants and Radix Slot `asChild`) and `Loader` spinner.
- [x] **Documentation System:** Comprehensive modular documentation suite (`docs/*`) adapted from `nextjs-boilerplate`.

## Planned (Habit Shaper Delivery Order)

1. **Authentication (Frontend & Backend):**
   - User registration and login with email and password (no email verification required).
   - In-memory/session token persistence and client route guards.
2. **Habit Building Module:**
   - Create positive habits (e.g. meditate, exercise, read).
   - Daily completion marking.
   - Consecutive streak tracking.
   - Weekly completion rate calculation (% and missed days per week).
3. **Habit Breaking Module:**
   - Create negative habits to break (e.g. smoking, junk food, doomscrolling).
   - Clean streak tracking (consecutive days without the habit).
   - Relapse tracking and streak reset action.
4. **Goal Management Module:**
   - Add, edit, and remove goals.
   - Link goals to specific habits (either "build" or "break" type).
5. **Backend & Database Service:**
   - Node.js with TypeScript backend service.
   - MySQL database integration and schema migrations/seeds.
6. **Containerization:**
   - Root `compose.yml` orchestrating frontend, backend, and MySQL database.
   - One-command startup (`docker compose up`) with automatic schema bootstrap.

## Candidate (Not Committed)

- Light / dark mode theme switcher with system preference detection and localStorage persistence.
- Internationalization (i18n) framework.
- Dockerfile and Docker Compose configurations for static containerized hosting.

## Follow-Up Protocol

When any planned item ships:
1. Move the item to the **Done** section.
2. Create or update the corresponding feature doc using `docs/features/_TEMPLATE.md`.
3. Run verification quality gates (`pnpm lint`, `pnpm type-check`, `pnpm build`).
