# Observability & Monitoring

## Purpose

Define current diagnostic signals and planned observability patterns for client-side monitoring.

## Current Diagnostic Signals

This boilerplate currently uses lightweight, native runtime signals:

- **Render Crashes:** Uncaught React render errors are trapped by `ErrorBoundary` (`src/app/error-boundary.tsx`), output to `console.error`, and rendered as a fallback UI (`src/pages/error.tsx`).
- **Network Failures:** HTTP transport failures in `src/lib/api/client.ts` are normalized into `ApiError` instances containing HTTP status codes and payload messages.
- **Server-State Telemetry:** TanStack Query tracks request states (`isPending`, `isFetching`, `isError`, `isSuccess`) accessible via Devtools or hook return objects.

## Planned Production Observability

When preparing for large-scale production deployment, consider adding:

1. **Error Tracking & Session Replay:**
   - Integrate Sentry (`@sentry/react`) or Datadog RUM.
   - Attach release version and Git commit hash to error events.
   - Wire Sentry error boundary wrapper into `src/app/error-boundary.tsx`.
2. **Core Web Vitals (CWV):**
   - Measure Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) via `web-vitals` library.
3. **API Performance Monitoring:**
   - Instrument HTTP client request/response duration timers in `src/lib/api/client.ts`.

## Privacy & Safety Invariants

- **No Sensitive Leakage:** Sanitizers must redact passwords, JWT tokens, auth headers, and user PII before dispatching diagnostic breadcrumbs to third-party services.
- **Opt-In Telemetry:** Diagnostic reporting should respect user privacy preferences and GDPR/privacy regulations.
