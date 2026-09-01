# Master Self-Audit Checklist

> **Purpose:** Source of truth for assessing repository health and preventing drift between documentation and code.
>
> **Status Legend:**
> - ✅ pass
> - ⚠️ drift
> - ❌ broken
> - ➖ N/A
> - ⏳ in progress

---

## A. Documentation Synchronization

| # | Check | Verification Method | Status |
|---|---|---|---|
| A1 | `docs/README.md` correctly indexes all modular documents | Inspect index links | ✅ |
| A2 | All `src/...` paths referenced in docs exist in codebase | Codebase path check | ✅ |
| A3 | `AGENTS.md` rules match actual `package.json` scripts | Cross-check scripts | ✅ |
| A4 | `README.md` quickstart commands execute without errors | Run `pnpm dev`, `pnpm build` | ✅ |
| A5 | All ADRs accurately describe current active decisions | Review `docs/architecture/adr/` | ✅ |
| A6 | Endpoint paths in `docs/api/endpoints.md` match `src/lib/api/endpoints.ts` | Compare paths | ✅ |

## B. Feature Completeness & Starter Surface

| # | Check | Verification Method | Status |
|---|---|---|---|
| B1 | Home page renders Habit Shaper placeholder at route `/` | Visit `/` in browser | ✅ |
| B2 | Route loading fallback (`LoadingPage`) renders during chunk fetch | Inspect React Suspense | ✅ |
| B3 | Framer Motion animations mount and play without layout jitter | Visual inspection | ✅ |
| B4 | Catch-all 404 page renders for unknown URLs | Visit `/unknown-path` | ✅ |
| B5 | Route loading fallback (`LoadingPage`) renders during chunk fetch | Inspect React Suspense | ✅ |
| B6 | Render crash fallback (`ErrorPage`) renders upon thrown error | Trigger test error | ✅ |
| B7 | `useAppStatus` hook connects to `getAppStatus` request helper | Trace hook definition | ✅ |

## C. Functional & Architectural Correctness

| # | Check | Verification Method | Status |
|---|---|---|---|
| C1 | Routing is centralized in `src/app/routes.tsx` | Inspect routing tree | ✅ |
| C2 | Pages in `src/pages/*` are dynamically imported with `React.lazy()` | Inspect route imports | ✅ |
| C3 | No UI components or pages call `fetch()` or `axios()` directly | Grep `fetch(` and `axios` in `src/pages/` and `src/components/` | ✅ |
| C4 | `src/components/ui/` primitives contain no business logic | Inspect UI primitives | ✅ |
| C5 | Dependency direction (`app -> pages -> features -> hooks -> lib -> types`) is maintained | Trace module imports | ✅ |
| C6 | Global `QueryClient` is configured with production cache defaults | Inspect `src/app/query-client.ts` | ✅ |

## D. Code Quality & TypeScript Hygiene

| # | Check | Verification Method | Status |
|---|---|---|---|
| D1 | `pnpm lint` completes with zero errors | Run `pnpm lint` | ✅ |
| D2 | `pnpm type-check` completes with zero errors | Run `pnpm type-check` | ✅ |
| D3 | `pnpm build` completes with zero errors | Run `pnpm build` | ✅ |
| D4 | Strict mode is enabled in `tsconfig.app.json` | Inspect compilerOptions | ✅ |
| D5 | No explicit `any` used in source code | Grep `: any` in `src/` | ✅ |
| D6 | Path alias `@/*` is used for all internal module imports | Grep relative imports | ✅ |
| D7 | Component files use PascalCase and source files use kebab-case | Inspect file names | ✅ |

## E. Error Handling & Resilience

| # | Check | Verification Method | Status |
|---|---|---|---|
| E1 | `ErrorBoundary` traps uncaught render errors without white-screen crash | Inspect `src/app/error-boundary.tsx` | ✅ |
| E2 | `ApiError` encapsulates HTTP status and response payload | Inspect `src/lib/api/client.ts` | ✅ |
| E3 | No raw error stack traces rendered in UI | Review fallback pages | ✅ |
| E4 | No sensitive tokens or credentials output in logs | Review console statements | ✅ |

## F. Database & Persistence Boundary

| # | Check | Verification Method | Status |
|---|---|---|---|
| F1 | Frontend has no direct database drivers or ORM libraries | Check `package.json` | ✅ |
| F2 | No database credentials present in environment or config | Inspect `.env*` | ✅ |
| F3 | Data access is delegated solely to external HTTP APIs | Review `src/lib/api/` | ✅ |

## G. Security & Secrets

| # | Check | Verification Method | Status |
|---|---|---|---|
| G1 | No secrets committed to git (`.env.local` is ignored) | Check `.gitignore` | ✅ |
| G2 | All client-exposed environment variables are prefixed with `VITE_` | Inspect `.env.example` and code | ✅ |
| G3 | No `dangerouslySetInnerHTML` or `eval()` in source code | Grep in `src/` | ✅ |
| G4 | External links specify `rel="noopener noreferrer"` | Inspect external link anchors | ✅ |

## H. Performance & Asset Delivery

| # | Check | Verification Method | Status |
|---|---|---|---|
| H1 | Production build generates separated asset chunks | Inspect `pnpm build` output | ✅ |
| H2 | Tailwind CSS v4 compiles with `@theme inline` tokens | Inspect `src/index.css` | ✅ |
| H3 | No heavy blocking calculations in render loops | Code review | ✅ |

## I. Testing & Operational Readiness

| # | Check | Verification Method | Status |
|---|---|---|---|
| I1 | Test scaffold exists at `test/setup.ts` | Verify file presence | ✅ |
| I2 | Clear documentation exists for when tests are added | Read `docs/conventions/testing.md` | ✅ |
| I3 | Local preview script (`pnpm preview`) functions as expected | Run `pnpm preview` | ✅ |

---

## Audit Summary Template

- **Date:** YYYY-MM-DD
- **Auditor:** <name or agent>
- **Total Checks:** 33
- **Passed (✅):** 33
- **Drift (⚠️):** 0
- **Broken (❌):** 0
- **Overall Health Verdict:** 🟢 Healthy
