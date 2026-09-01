# Security Overview

## Purpose

Define the security model, trust boundaries, and threat mitigation strategies for this client-side single page application.

## Trust Boundary

```text
Untrusted Client Browser
  │
  ▼
React SPA (Runs in user's browser memory)
  │
  ▼ (HTTP requests with optional auth headers/cookies)
External Backend Service (Trusted Security Boundary)
  │
  ▼
Database & Internal Services
```

### Key Trust Principles:
1. **The Client is Untrusted:** The entire browser environment (including JavaScript execution, local memory, and DOM state) is under the user's control.
2. **Frontend Validation is UX Only:** Validation performed by Zod on the client improves user feedback, but cannot be treated as a security boundary. The backend MUST independently validate and authorize all requests.
3. **No Private Secrets in the Client:** Any secret or credential embedded in client JavaScript is publicly accessible.

## Threat Model & Mitigations

| Threat | Risk Level | Mitigation Strategy |
|---|---|---|
| **Cross-Site Scripting (XSS)** | High | React automatically escapes variables in JSX. Avoid `dangerouslySetInnerHTML`. Do not execute raw strings via `eval()` or dynamic script tags. |
| **Token Theft via XSS** | High | Avoid storing sensitive persistent refresh tokens in `localStorage`. Prefer backend-managed `HttpOnly`, `SameSite=Strict` cookies. |
| **Credential Leakage in Bundles** | High | Enforce Vite's `VITE_` prefix convention. Non-prefixed environment variables are never embedded into client bundles. |
| **Exposure of Secrets in Logs** | Medium | Maintain an explicit logging policy. Never pass passwords, tokens, or PII into `console.log` or error boundaries. |
| **Open Redirect Vulnerabilities** | Medium | Validate redirect parameters against an allowlist of internal relative paths; never redirect to arbitrary external URLs supplied by query parameters. |
| **Unauthorized API Access** | High | Handled by the backend service. When an unauthenticated request receives a 401 response, the API client catches `ApiError` to redirect the user to login. |
