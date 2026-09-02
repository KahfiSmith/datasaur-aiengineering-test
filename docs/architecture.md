# Architecture

> For dedicated modular architecture documentation, see [Architecture Overview](architecture/overview.md) and [Architecture Decision Records (ADRs)](architecture/adr/README.md).

## Goal
Deliver a clean, robust, and maintainable full-stack application separating UI concerns, API abstractions, domain state, and backend services.

## Runtime Flow
1. `src/main.tsx` bootstraps React and imports global Tailwind CSS tokens.
2. `src/app/App.tsx` composes the app shell: `ErrorBoundary` -> `AppProviders` -> `AppRoutes`.
3. `src/app/providers.tsx` wires `QueryClientProvider` and `AuthProvider`.
4. `src/app/routes.tsx` declares client routes using `react-router-dom` with `<ProtectedRoute />`.
5. `src/pages/*` orchestrate route-level views, delegating to feature components.

## High-Level Structure
- `src/app/*`: app shell, query client, providers, error boundary, router
- `src/pages/*`: route-level pages (`index`, `login`, `register`, `not-found`, `error`, `loading`)
- `src/components/features/*`: feature UI composition (`Header`, `ProtectedRoute`, `HabitCardBuild`, `HabitCardBreak`, `GoalCard`, modals)
- `src/components/ui/*`: reusable presentational primitives (`Button`, `Loader`)
- `src/hooks/*`: domain data hooks (`useAuth`, `useHabits`, `useGoals`)
- `src/lib/api/*`: API client (`apiClient`) and endpoint dictionary (`API_ENDPOINTS`)
- `src/lib/utils/*`: utility helpers (`cn`)
- `src/types/*`: shared TypeScript domain contracts

## Layer Responsibilities & Boundaries
- **Page layer (`src/pages/*`):** Route-level orchestration.
- **Feature layer (`src/components/features/*`):** Domain UI composition, modal logic, and cards.
- **UI primitive layer (`src/components/ui/*`):** Dumb, reusable components without business or domain awareness.
- **Hook layer (`src/hooks/*`):** Reusable state and mutation hooks interfacing with TanStack Query and Context.
- **API layer (`src/lib/api/*`):** HTTP transport using native `fetch`, error normalization, and route constants.
- **Type layer (`src/types/*`):** Strongly-typed domain models and DTO interfaces.

## Dependency Direction
Preferred direction:
`pages -> components/features -> components/ui + hooks -> lib/api | lib/utils -> types`

## Routing Strategy
- Active route source of truth: `src/app/routes.tsx`.
- Protected routes are grouped under `<ProtectedRoute />` which verifies authenticated session and redirects unauthenticated users to `/login`.
- Public routes: `/login`, `/register`, and `*` (Not Found).
