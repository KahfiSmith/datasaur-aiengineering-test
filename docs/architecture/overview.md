# Architecture Overview

## Goal

Keep the boilerplate lean, modular, predictable, and easy to extend without introducing
speculative abstractions or unnecessary framework coupling.

## Runtime Flow

```text
frontend/index.html
  │
  ▼
frontend/src/main.tsx
  │  (Mounts root React component inside React.StrictMode)
  ▼
frontend/src/app/App.tsx
  │  (App Shell)
  ├──> ErrorBoundary (frontend/src/app/error-boundary.tsx)
  │      └── Fallback: frontend/src/pages/error.tsx
  │
  └──> AppProviders (frontend/src/app/providers.tsx)
         │  (QueryClientProvider with configured QueryClient)
         ▼
       AppRoutes (frontend/src/app/routes.tsx)
         │  (BrowserRouter, React.Suspense with LoadingPage fallback)
         ▼
       Routes Table
         ├── "/" -> lazy(() => import("@/pages/index"))
         └── "*" -> lazy(() => import("@/pages/not-found"))
```

## High-Level Monorepo Structure

```text
datasaur-aiengineering-test/
├── compose.yml               # Multi-container orchestration (Frontend, Backend, MySQL)
├── package.json              # Monorepo root scripts
├── pnpm-workspace.yaml       # Monorepo workspace config
├── docs/                     # System architecture and engineering documentation
├── frontend/                 # React 19 + Vite SPA
│   ├── src/
│   │   ├── app/              # App shell, providers, router, error boundaries
│   │   ├── components/
│   │   │   ├── features/     # Domain UI composition (habits, goals, auth)
│   │   │   └── ui/           # Reusable presentational atoms (Button, Loader)
│   │   ├── hooks/            # Custom React hooks (TanStack Query, UI state)
│   │   ├── lib/
│   │   │   ├── api/          # HTTP client, endpoints dictionary, query helpers
│   │   │   └── utils/        # Generic utilities (cn)
│   │   ├── pages/            # Route-level pages and fallbacks
│   │   ├── types/            # Shared TypeScript contracts
│   │   ├── index.css         # Tailwind CSS v4 configuration
│   │   └── main.tsx          # Frontend bootstrap entrypoint
│   ├── Dockerfile
│   └── nginx.conf
└── backend/                  # Node.js + TypeScript REST API
    ├── src/
    │   ├── config/           # Environment & database connection configuration
    │   ├── controllers/      # HTTP request/response handlers
    │   ├── middleware/       # Auth verification & error handling
    │   ├── repositories/     # Data access layer (MySQL queries)
    │   ├── routes/           # Fastify plugin route definitions
    │   ├── services/         # Core business & streak calculation logic
    │   ├── types/            # TypeScript contracts & DTOs
    │   ├── utils/            # Reusable helper functions
    │   └── index.ts          # Server bootstrap entrypoint
    ├── migrations/           # MySQL database schema migrations
    ├── package.json
    ├── tsconfig.json
    └── Dockerfile
```

## Backend Layer Responsibilities (N-Tier Layered Architecture)

The backend service follows standard industry Layered (Controller-Service-Repository) Architecture to enforce strict separation of concerns:

```text
HTTP Request ──► routes ──► controllers ──► services ──► repositories ──► MySQL Database
                   │            │              │               │
                   └────────────┴──────────────┴───────────────┴──► types / config
```

| Layer | Path | Responsibility | Permitted Imports |
|---|---|---|---|
| **Routes** | `backend/src/routes/*` | Endpoint declarations and middleware binding | `controllers`, `middleware` |
| **Controllers** | `backend/src/controllers/*` | HTTP parsing, status code responses, delegation | `services`, `types` |
| **Services** | `backend/src/services/*` | Business logic, streak algorithms, auth rules | `repositories`, `types`, `utils` |
| **Repositories** | `backend/src/repositories/*` | SQL queries, raw data mapping, database pool | `config/db`, `types` |
| **Middleware** | `backend/src/middleware/*` | Authentication token checking, centralized error trapping | `types`, `config` |
| **Config** | `backend/src/config/*` | Environment variable parsing, MySQL connection pool | External drivers (`mysql2`, `dotenv`) |
| **Types** | `backend/src/types/*` | Domain interfaces, DTOs, and request/response shapes | Pure types only |
| **Utils** | `backend/src/utils/*` | Pure mathematical / date / token helpers | `types` |


## Frontend Layer Responsibilities

| Layer | Path | Responsibility | Permitted Imports |
|---|---|---|---|
| **App** | `src/app/*` | App shell composition, providers, router configuration, error boundary | `pages`, `components`, `hooks`, `lib`, `types` |
| **Pages** | `src/pages/*` | Route-level orchestration and layout composition; minimal logic | `components/features`, `components/ui`, `hooks`, `types` |
| **Features** | `src/components/features/*` | Business UI composition, form handling, interaction state | `components/ui`, `hooks`, `lib/utils`, `types` |
| **UI Primitives** | `src/components/ui/*` | Pure presentational primitives (shadcn style) | `lib/utils`, external UI libraries (Radix, Lucide) |
| **Hooks** | `src/hooks/*` | Encapsulate async queries, mutations, or browser state | `lib/api`, `lib/utils`, `types` |
| **API & Lib** | `src/lib/*` | HTTP transport, endpoint builders, helpers, utility functions | `types` |
| **Types** | `src/types/*` | Shared TypeScript contracts and schemas | Pure types only |

## Dependency Direction

```text
app ───────► pages ───────► components/features ───────► hooks ───────► lib/api ───────► types
 │             │                      │                    │              ▲
 └─────────────┴──────────────────────┴────────────────────┴──────────────┘
                                      │
                                      ▼
                                components/ui ───────► lib/utils
```

### Strict Rules:
- `components/ui` MUST NEVER import from `pages` or `components/features`.
- `lib/api` MUST NEVER import from `hooks`, `components`, or `pages`.
- UI layers MUST NOT call `fetch` or `axios` directly; all domain data flows through `src/hooks/*` and `src/lib/api/*`.

## Routing Strategy

Routing is governed declaratively via `react-router-dom` in `src/app/routes.tsx`:

- Single source of truth for routing.
- Code-splitting by default using `React.lazy()` for route pages.
- Suspense boundary renders `src/pages/loading.tsx` during bundle loading.
- Catch-all wildcard route (`*`) ensures user navigation to invalid URLs displays `src/pages/not-found.tsx`.

## State & Server-Data Strategy

- **Local State:** `useState` / `useReducer` for UI-local ephemeral state.
- **Server State:** `@tanstack/react-query` handles caching, background revalidation, and request lifecycles.
  - QueryClient configured in `src/app/query-client.ts` with sensible production defaults (`staleTime: 60s`, `gcTime: 5m`, window refetch disabled, 1 retry).
- **Form State:** `react-hook-form` coupled with `zod` for type-safe schema validation via `@hookform/resolvers/zod`.

## Design Tokens & Styling (Tailwind CSS v4)

- Configured using Tailwind CSS v4 `@theme inline` in `src/index.css`.
- Semantic color variables (`--background`, `--foreground`, `--primary`, `--secondary`, `--destructive`, `--muted`, `--accent`, `--border`, `--ring`).
- Seamless dark mode support via `.dark` class selector and `@custom-variant dark (&:is(.dark *))`.
- Class utility merging via `cn()` in `src/lib/utils/cn.ts` (`clsx` + `tailwind-merge`).

## Architecture Decision Records (ADRs)

For deep rationale behind key architectural decisions:
- [ADR-001: Declarative Client Routing via React Router v7](adr/ADR-001-declarative-client-routing.md)
- [ADR-002: Server-State Management with TanStack Query](adr/ADR-002-tanstack-query-server-state.md)
- [ADR-003: Centralized Fetch API Client with Normalized Errors](adr/ADR-003-centralized-fetch-api-client.md)
- Complete directory: [ADR Index](adr/README.md)
