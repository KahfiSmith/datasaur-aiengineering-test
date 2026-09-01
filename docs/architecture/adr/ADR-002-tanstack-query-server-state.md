# ADR-002: Server-State Management with TanStack Query

**Status:** accepted  
**Date:** 2026-09-01  
**Deciders:** Core Engineering Team  

## Context

Handling asynchronous server state (caching, deduplication, retry logic, background refetching, loading states, and mutation feedback) using manual `useState` and `useEffect` patterns leads to:
1. Race conditions during component mount/unmount.
2. Duplicated state tracking boilerplate across multiple components.
3. Lack of centralized cache invalidation mechanisms.
4. Difficulty synchronizing state across non-parent/child components without cumbersome global context.

## Decision

We chose **`@tanstack/react-query` v5** as the standard server-state management library for all asynchronous remote data operations.

- A single `QueryClient` instance is configured in `src/app/query-client.ts` with balanced defaults:
  - `staleTime: 60_000` (1 minute before data is considered stale)
  - `gcTime: 5 * 60_000` (5 minutes garbage collection threshold)
  - `refetchOnWindowFocus: false` (prevents unexpected background network spam)
  - `retry: 1` (fail fast on queries)
  - `retry: 0` for mutations (mutations must not automatically repeat)
- The query client is provided once at root level in `src/app/providers.tsx`.
- All query and mutation logic is encapsulated in custom hooks in `src/hooks/*` (e.g. `useAppStatus`).

## Consequences

### Positive
- **Declarative Server State:** Components declare what data they need; TanStack Query manages request deduplication, background caching, and garbage collection.
- **Hook Encapsulation:** Query keys and fetching options are co-located within dedicated hook modules, hiding library specifics from UI presentation layers.
- **Robust Devtools:** Native compatibility with TanStack Query Devtools simplifies inspection and debugging of active cache keys.

### Negative / Trade-offs
- Additional bundle dependency (~13KB gzipped).
- Requires discipline to prevent developers from bypassing hooks with ad-hoc `fetch` inside UI components.
