# Product Overview: Habit Shaper

## Product Vision

**Habit Shaper** is a lightweight, web-based application designed to help users build positive habits and break negative ones through daily tracking, streak management, and goal alignment.

The application adheres to clean engineering principles:
- Declarative client routing and route-level code splitting.
- Centralized, typed API transport communicating with the Node.js/TypeScript backend.
- Server-state caching and synchronization via TanStack Query.
- Reusable, accessible UI primitives styled with Tailwind CSS v4.
- Robust error boundary and fallback states.

## Target Core Features (Coding Test Specification)

1. **Habit Building:**
   - Create habits to build (meditate, exercise, read, learn languages, etc.).
   - Daily completion marking.
   - Streak tracking (consecutive days of completion).
   - Weekly completion rate tracking (days missed per week).
2. **Habit Breaking:**
   - Create habits to break (smoking, junk food, doomscrolling, etc.).
   - Clean streak tracking (consecutive days without the habit: day 1, day 2, ...).
   - Streak reset on relapse.
3. **Goal Management:**
   - Add, edit, and remove goals.
   - Link each goal to a habit (either "build" or "break" type).
4. **Authentication:**
   - User registration and login via email and password (no email verification required).

## Current Starter Surface

- **Entry Page (`/`):** Minimal, lightweight Habit Shaper placeholder page.
- **Route Error & Loading Shells:** `LoadingPage` for Suspense and `ErrorPage` for `ErrorBoundary`.
- **Wildcard 404:** `NotFoundPage` handling unmatched URLs.

## Core Rules & Invariants

| Principle | Enforcement |
|---|---|
| Routing single source of truth | Managed solely in `src/app/routes.tsx` |
| Zero direct network calls in UI | All remote calls must pass through `src/lib/api/*` and `src/hooks/*` |
| Graceful degradation on crash | Trapped by `ErrorBoundary` in `src/app/error-boundary.tsx` |
| Token-driven styling | Tailwind CSS variables in `src/index.css` |

## Terminology

| Term | Definition |
|---|---|
| **App Shell** | The root wrapper (`src/app/App.tsx`) providing error boundaries, query providers, and route routing. |
| **Route Table** | The central JSX router tree declared in `src/app/routes.tsx`. |
| **Feature Component** | Domain-specific UI blocks composed under `src/components/features/*`. |
| **UI Primitive** | Reusable, unstyled or token-styled presentational components under `src/components/ui/*`. |
| **Server State** | Remote asynchronous data cached, refetched, and synchronized via `@tanstack/react-query`. |
| **ApiError** | Normalized JavaScript error class encapsulating HTTP status codes and error payloads. |
