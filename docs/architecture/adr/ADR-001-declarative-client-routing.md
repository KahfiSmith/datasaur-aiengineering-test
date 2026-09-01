# ADR-001: Declarative Client Routing via React Router v7

**Status:** accepted  
**Date:** 2026-09-01  
**Deciders:** Core Engineering Team  

## Context

In client-side Single Page Applications (SPAs) built with Vite, routing can either be implemented using declarative JSX (`BrowserRouter`, `Routes`, `Route`) or data router objects (`createBrowserRouter`, `RouterProvider`). Additionally, route definitions can easily become scattered across components if not disciplined.

We needed a clean, unambiguous single source of truth for route definitions that supports:
1. Declarative composition.
2. Route code-splitting with `React.lazy` and `Suspense`.
3. Clear fallback boundaries for loading states and 404 (Not Found) handling.

## Decision

We chose **declarative routing** centralized in `src/app/routes.tsx` using `react-router-dom` v7:

```tsx
export function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

- `src/app/routes.tsx` is the sole authoritative place for route declarations.
- Every route page is dynamically imported via `React.lazy()`.
- Suspense wraps the entire `<Routes>` tree, rendering `src/pages/loading.tsx` during chunk loading.
- A wildcard `*` route always maps to `src/pages/not-found.tsx`.

## Consequences

### Positive
- **Single Source of Truth:** Developers instantly know where routes are registered.
- **Automatic Code-Splitting:** Route bundles are fetched only on demand, reducing initial bundle size.
- **Predictable Fallbacks:** Loading states and 404 states are handled consistently at the shell level.

### Negative / Trade-offs
- Does not use React Router v7 loader/action data-fetching APIs. Data fetching is instead delegated to TanStack Query, which provides superior caching, mutation lifecycle, and devtools integration for this SPA.
