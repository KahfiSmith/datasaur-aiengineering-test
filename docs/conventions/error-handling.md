# Error Handling & Logging Conventions

## Purpose

Establish clear boundaries for catching, normalizing, displaying, and logging errors so that failures are gracefully presented to the user without exposing sensitive details or destabilizing the application shell.

## Multi-Tier Error Strategy

```text
┌─────────────────────────────────────────────────────────────┐
│ 1. Render Layer (React Errors)                              │
│    ErrorBoundary in src/app/error-boundary.tsx              │
│    Fallback UI: src/pages/error.tsx                         │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ 2. Server-State Layer (Async TanStack Query Errors)         │
│    Query retry policy (1 retry in query-client.ts)          │
│    Handled in hooks or UI components via query.isError       │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ 3. HTTP Transport Layer (Network & API Errors)              │
│    Normalized in src/lib/api/client.ts into ApiError        │
│    Preserves HTTP status code and parsed payload            │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ 4. Form & User Input Layer                                  │
│    Zod schema errors mapped via React Hook Form             │
│    Rendered inline under inputs in formState.errors         │
└─────────────────────────────────────────────────────────────┘
```

## 1. Render-Level Errors (`ErrorBoundary`)

- Component: `src/app/error-boundary.tsx`
- Fallback Page: `src/pages/error.tsx`
- Wraps the entire application inside `src/app/App.tsx`.
- Catches uncaught render crashes in child component trees.
- Displays a friendly user message with a "Try again" reset button that clears error state without full browser reload.

## 2. HTTP Transport Errors (`ApiError`)

Defined in `src/lib/api/client.ts`:

```ts
export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}
```

- Any non-2xx response from `fetch()` is intercepted.
- If the response payload contains `{ message: string }`, that string is used as the error message; otherwise defaults to `Request failed with status <status>`.
- Preserves raw status code (e.g. `400`, `401`, `403`, `404`, `500`).

## 3. Query & Mutation Errors

- The global `QueryClient` (`src/app/query-client.ts`) sets `retry: 1` for queries and `retry: 0` for mutations.
- UI components consuming query hooks check `isError` and render tailored error banners or empty states rather than crashing the page.

## Logging Policy

### Rules

1. **No Sensitive Data:** NEVER log passwords, access tokens, API keys, authorization headers, or personally identifiable information (PII).
2. **No Raw Stacks to Users:** Never render stack traces directly into UI alerts or production DOM nodes.
3. **Actionable Console Output:** In `ErrorBoundary`, `console.error` is permitted to assist in diagnosing unexpected client render failures.
4. **Development Only Warnings:** Diagnostic logs should be guarded or stripped before production builds.
