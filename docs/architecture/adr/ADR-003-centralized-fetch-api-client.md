# ADR-003: Centralized Fetch API Client with Normalized Errors

**Status:** accepted  
**Date:** 2026-09-01  
**Deciders:** Core Engineering Team  

## Context

Frontend applications that make HTTP calls across disparate modules suffer from several problems:
1. Hardcoded base URLs and inconsistent environment variable handling.
2. Inconsistent error structures when backend services return varying non-2xx status codes or response payloads.
3. Boilerplate JSON serialization and header setting repeated across every API call.
4. Tight coupling between UI components and underlying transport libraries (e.g. `window.fetch` vs `axios`).

## Decision

We chose to implement a **centralized HTTP transport client in `src/lib/api/client.ts`** that wraps the native browser `fetch` API:

- **Base URL Resolution:** Automatically cascades from explicit call-site options down to `import.meta.env.VITE_API_BASE_URL`, and finally defaults to `window.location.origin`.
- **Query Parameter Serialization:** Formatted using `URLSearchParams` with automatic stripping of `null` and `undefined` query parameters.
- **Header & Body Normalization:** Plain objects are automatically converted to JSON strings with `Content-Type: application/json`.
- **Error Normalization (`ApiError`):** Non-2xx responses are parsed and re-thrown as a strongly typed `ApiError` instance containing `status`, `data`, and a normalized `message`.
- **Clean Split:**
  - `src/lib/api/endpoints.ts` stores endpoint dictionaries and path builders.
  - `src/lib/api/client.ts` encapsulates network transport.
  - `src/lib/api/queries.ts` provides typed query functions.
  - `src/lib/api/index.ts` exposes public module exports.

## Consequences

### Positive
- **No Direct Transport in UI:** UI components and hooks interact only with typed query functions, not raw transport libraries.
- **Zero Overhead Transport:** Uses standard browser `fetch` without requiring heavyweight Axios interceptor configurations for standard cases, while keeping `axios` available as an optional alternative.
- **Uniform Error Handling:** Any non-2xx error produces a consistent `ApiError` with status code and payload, making error boundaries and UI error alerts straightforward.

### Negative / Trade-offs
- Advanced transport features (such as token refresh interceptors with request queuing) must be added manually if complex auth flows are introduced later.
