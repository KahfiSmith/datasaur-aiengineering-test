# API Architecture & Client Overview

## Purpose

Define a consistent, centralized API integration layer so transport details, base
URLs, authentication tokens, serialization, and error normalization remain decoupled
from UI pages and feature components.

## Scope

This document applies to:
- `src/lib/api/client.ts` - low-level HTTP transport wrapper
- `src/lib/api/endpoints.ts` - endpoint URL dictionary and path builders
- `src/lib/api/queries.ts` - typed, framework-agnostic request helper functions
- `src/lib/api/index.ts` - unified public module exports
- `src/hooks/*` - TanStack Query wrappers consuming API helpers
- `src/types/api.ts` - shared API request and response contracts

## Architecture Flow

```text
Feature UI / Page
       │
       ▼
Query Hook (src/hooks/use-app-status.ts)
       │  (TanStack Query: caching, refetching, lifecycle)
       ▼
Query Helper (src/lib/api/queries.ts)
       │  (Typed request method invocation)
       ▼
API Client (src/lib/api/client.ts)
       │  (Base URL resolution, headers, serialization, error normalization)
       ▼
Browser Fetch API / Network
```

## Transport Contract (`client.ts`)

The client provides a typed wrapper around the browser `fetch` API:

- **Base URL Resolution:**
  1. Explicit `options.baseUrl` if supplied.
  2. `import.meta.env.VITE_API_BASE_URL` if defined.
  3. `window.location.origin` as the fallback default.
- **Absolute URLs:** Paths beginning with `http://` or `https://` bypass base URL concatenation.
- **Query Parameters:** Plain object queries are serialized using `URLSearchParams`; `null` and `undefined` values are skipped.
- **Payload Handling:** Plain JavaScript objects are serialized with `JSON.stringify()` and automatically receive `Content-Type: application/json`.
- **Response Parsing:**
  - Status `204 No Content` returns `null`.
  - Headers containing `application/json` are parsed with `response.json()`.
  - Other responses resolve as raw text via `response.text()`.

### Error Normalization (`ApiError`)

When the server returns a non-2xx status code, the client throws a strongly typed `ApiError`:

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

- If the server response payload has a string `message` property, that string becomes `error.message`.
- Otherwise, the message defaults to `Request failed with status <status>`.

### Note on Axios Dependency

`axios` is installed in `package.json`, but `src/lib/api/client.ts` currently wraps native `fetch` to keep bundle size lightweight. Do not mix ad-hoc `axios` calls directly into pages or UI components. Keep all domain HTTP communication channeled through `src/lib/api/*`.

## Query Helper Layer (`queries.ts`)

Query functions are pure asynchronous functions that return promises. They contain no React hook calls, making them easily testable and reusable:

- `getQuery<TResponse>(path, options)`: Generic GET wrapper.
- `postQuery<TResponse, TBody>(path, body, options)`: Generic POST wrapper.
- `getAppStatus()`: Domain-specific function fetching system health status.

Example:
```ts
import { getQuery } from "@/lib/api/queries";
import { apiEndpoints } from "@/lib/api/endpoints";
import type { AppStatusResponse } from "@/types/api";

export function getAppStatus() {
  return getQuery<AppStatusResponse>(apiEndpoints.appStatus);
}
```

## Server-State Integration (TanStack Query)

Domain hooks in `src/hooks/*` bind query helpers to `@tanstack/react-query`:

```ts
import { useQuery } from "@tanstack/react-query";
import { getAppStatus } from "@/lib/api";

export function useAppStatus() {
  return useQuery({
    queryKey: ["app-status"],
    queryFn: getAppStatus,
  });
}
```

### Invariants

1. **No Direct Network Calls in UI:** Pages and feature components MUST NOT call `fetch()` or `axios()` directly.
2. **Stable Query Keys:** Query keys should be explicit and arrays of strings/primitives (`["app-status"]`, `["users", userId]`).
3. **No UI Side-Effects in API Layer:** `client.ts` and `queries.ts` MUST NOT trigger alerts, toasts, or route navigation. Side effects belong in hooks or event handlers.
