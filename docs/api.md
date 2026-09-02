# API Documentation

> For dedicated modular documentation, see [API Architecture Overview](api/overview.md) and [Endpoint Dictionary](api/endpoints.md).

## Purpose
Define a consistent API integration layer so transport details stay centralized, typed, and predictable.

## Scope
This document applies to:
- `src/lib/api/*`
- `src/hooks/*` when consuming API functions through TanStack Query
- Shared API-related types in `src/types/*`

## Current Runtime Context
- Active API surface lives in `src/lib/api/*`.
- TanStack Query is the default server-state layer (`@tanstack/react-query`).
- Native `fetch` is encapsulated in `src/lib/api/client.ts`.
- `VITE_API_BASE_URL` is supported as an optional base URL (defaults to window origin).
- UI code does not call `fetch` directly; all domain calls go through hooks in `src/hooks/*`.
- Shared API contracts live in `src/types/api.ts` and are exported via `@/types`.

## Implemented API Surface
- **Auth:**
  - `API_ENDPOINTS.AUTH.REGISTER`: `/api/auth/register`
  - `API_ENDPOINTS.AUTH.LOGIN`: `/api/auth/login`
  - `API_ENDPOINTS.AUTH.ME`: `/api/auth/me`
- **Habits:**
  - `API_ENDPOINTS.HABITS.LIST`: `/api/habits`
  - `API_ENDPOINTS.HABITS.CREATE`: `/api/habits`
  - `API_ENDPOINTS.HABITS.UPDATE(id)`: `/api/habits/:id`
  - `API_ENDPOINTS.HABITS.DELETE(id)`: `/api/habits/:id`
  - `API_ENDPOINTS.HABITS.COMPLETE(id)`: `/api/habits/:id/complete`
  - `API_ENDPOINTS.HABITS.RELAPSE(id)`: `/api/habits/:id/relapse`
- **Goals:**
  - `API_ENDPOINTS.GOALS.LIST`: `/api/goals`
  - `API_ENDPOINTS.GOALS.CREATE`: `/api/goals`
  - `API_ENDPOINTS.GOALS.UPDATE(id)`: `/api/goals/:id`
  - `API_ENDPOINTS.GOALS.DELETE(id)`: `/api/goals/:id`

## API Module Contract
- `src/lib/api/endpoints.ts`
  - stores uppercase constant endpoints (`API_ENDPOINTS`) and path builders
  - no transport logic
- `src/lib/api/client.ts`
  - HTTP client wrapping browser native `fetch`
  - attaches JWT `Authorization: Bearer <token>` automatically when present
  - JSON serialization and error normalization into `ApiError`
- `src/lib/api/index.ts`
  - barrel export for `apiClient` and `API_ENDPOINTS`
- `src/types/index.ts`
  - shared domain and request contracts (`User`, `Habit`, `Goal`, `CreateGoalInput`, etc.)
