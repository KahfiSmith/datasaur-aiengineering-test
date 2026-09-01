# Architecture Decision Records (ADRs)

Directory housing architectural choices, technical designs, and their trade-offs.

## Index of Decisions

- [ADR-001: Declarative Client Routing via React Router v7](ADR-001-declarative-client-routing.md) - Single source of truth for routing in `src/app/routes.tsx` with lazy loading and suspense fallbacks.
- [ADR-002: Server-State Management with TanStack Query](ADR-002-tanstack-query-server-state.md) - Centralized cache and async query management avoiding ad-hoc `useEffect` fetches.
- [ADR-003: Centralized Fetch API Client with Normalized Errors](ADR-003-centralized-fetch-api-client.md) - Encapsulating HTTP transport in `src/lib/api/client.ts` with custom `ApiError` mapping.

## Structure of an ADR

Each ADR should follow this template:
- **Title:** `ADR-XXX: Short descriptive title`
- **Status:** proposed | accepted | superseded
- **Context:** Why does this decision need to be made? What are the constraints?
- **Decision:** What was chosen and how is it implemented?
- **Consequences:** Positive benefits, trade-offs, and downstream impacts.
