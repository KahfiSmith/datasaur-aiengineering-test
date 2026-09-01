# Implementation Workflow

## Purpose

Define the standard delivery workflow for building features, adding endpoints, creating pages, and verifying changes in this React + Vite boilerplate.

## End-to-End Layer Flows

### 1. Data-Driven Feature Flow
```text
API Contract (Backend)
  │
  ▼
API Endpoints Dictionary (src/lib/api/endpoints.ts)
  │
  ▼
HTTP Transport Client (src/lib/api/client.ts)
  │
  ▼
Typed Request Query Helper (src/lib/api/queries.ts)
  │
  ▼
TanStack Query Hook (src/hooks/use-<feature>.ts)
  │
  ▼
Feature UI Component (src/components/features/<feature>/*)
  │
  ▼
Route Page (src/pages/<route>.tsx)
  │
  ▼
Route Registration (src/app/routes.tsx)
```

### 2. UI-Only Feature Flow
```text
UI Requirement / Mockup
  │
  ▼
Feature Component Composition (src/components/features/<feature>/*)
  │  ├── Reusable UI Atoms (src/components/ui/*)
  │  └── Utilities (src/lib/utils/*)
  ▼
Route Page Orchestration (src/pages/<route>.tsx)
  │
  ▼
Route Registration (src/app/routes.tsx)
```

## Step-by-Step Implementation Guide

### Step 1: Establish Contracts First
- For data-driven features, identify endpoints and payloads.
- Declare endpoint URLs in `src/lib/api/endpoints.ts`.
- Declare TypeScript interfaces in `src/types/api.ts` or local feature type files.

### Step 2: Implement Transport & Queries
- Write pure async functions in `src/lib/api/queries.ts` using `getQuery`, `postQuery`, or `apiClient`.
- Wrap queries and mutations in custom hooks in `src/hooks/*` using `@tanstack/react-query`.
- Export reusable functions from `src/lib/api/index.ts`.

### Step 3: Compose Feature Components
- Create a dedicated feature folder under `src/components/features/<feature-name>/`.
- Consume the query hooks and manage local interaction states.
- Reuse primitive building blocks from `src/components/ui/*` before creating new ones.
- When forms are needed, define validation schemas with `zod` and wire them via `react-hook-form`.

### Step 4: Assemble Route Page
- Create or update a page in `src/pages/<page-name>.tsx`.
- Keep the page thin; delegate business logic and presentation to feature components.
- Export the page component as a default export to support `React.lazy()` loading.

### Step 5: Register Route in Router
- Register the route in `src/app/routes.tsx`.
- Maintain the wildcard `*` route at the bottom of the `<Routes>` block for 404 fallback.

### Step 6: Verify and Synchronize Docs
- Run the required quality gates:
  ```bash
  pnpm lint:frontend
  pnpm type-check:frontend
  pnpm type-check:backend
  pnpm build:frontend
  pnpm build:backend
  ```
- Perform manual browser testing of happy path and error/empty states.
- Synchronize relevant documentation files before handoff.

## Documentation Synchronization Matrix

| What Changed | Documentation Files to Update |
|---|---|
| API endpoints, response models, or HTTP transport | `docs/api/overview.md`, `docs/api/endpoints.md` |
| System structure, layer rules, or router design | `docs/architecture/overview.md`, `docs/architecture/adr/*` |
| Coding style, linting, imports, or naming conventions | `docs/conventions/coding.md` |
| Form validation or schema handling | `docs/conventions/validation.md` |
| Error boundary or logging conventions | `docs/conventions/error-handling.md` |
| Testing setup or test commands | `docs/conventions/testing.md` |
| Developer commands or environment configuration | `docs/development/setup.md` |
| Deployment hosting, preview, or build settings | `docs/infrastructure/deployment.md` |
| New feature added to application | `docs/features/README.md`, `docs/features/<feature>.md` |
| Product capabilities or roadmap | `docs/product/overview.md`, `docs/product/roadmap.md` |
