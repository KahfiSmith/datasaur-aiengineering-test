# Documentation Directory: Habit Shaper

These documents distinguish implemented behavior from planned work. Accepted
architecture and conventions live in the current sources of truth; planned
capabilities are called out explicitly rather than described as if they exist.

This is the **Habit Shaper** frontend repository built with React 19,
Vite, TypeScript, Tailwind CSS v4, React Router v7, and TanStack Query.
It is designed to connect to a Node.js + TypeScript backend with a MySQL database.

## Current sources of truth

- [Documentation Index](README.md) - This directory map and documentation guide.
- [Architecture](architecture/overview.md) - System design, folder structure, runtime flow, layers, and [ADRs](architecture/adr/README.md).
- [API Overview](api/overview.md) - API client layer, transport wrapper, and TanStack Query integration.
- [API Endpoints](api/endpoints.md) - Endpoint contracts, request options, and Habit Shaper response models.
- [Coding Standards & Naming](conventions/coding.md) - TypeScript, ESLint, React 19 rules, imports, styling, and naming conventions.
- [Validation Conventions](conventions/validation.md) - Zod schemas and React Hook Form integration.
- [Error Handling & Logging](conventions/error-handling.md) - Error boundaries, API error normalization, and logging policies.
- [Testing Conventions](conventions/testing.md) - Current status, test scaffold, and future testing guidance.
- [Developer Setup & Commands](development/setup.md) - Prerequisites, installation, scripts table, and environment variables.
- [Implementation Workflow](development/workflow.md) - Data-driven and UI-only feature workflows, layer flow, and handoff checklist.
- [Debugging Guide](development/debugging.md) - Verification steps, DevTools, Vite HMR, and common failure modes.
- [Features Directory](features/README.md) - Habit Shaper specifications, route coverage, and feature guide.
- [Feature Template](features/_TEMPLATE.md) - RFC and specification template for new features.
- [Product Overview](product/overview.md) - Product status, foundation vision, business rules, and terminology.
- [Product Roadmap](product/roadmap.md) - Working draft of done, in-progress, planned, and candidate items.
- [Database Policy](database/schema.md) - MySQL database schema, entity models, and automated bootstrapping.
- [Deployment & Environments](infrastructure/deployment.md) - Containerized `compose.yml` setup, SPA build, preview, and CI/CD.
- [Observability](infrastructure/observability.md) - Current signals and planned monitoring tooling.
- [Security Overview](security/overview.md) - Trust boundaries, SPA client context, and threat model.
- [Secrets & Security Rules](security/secrets.md) - Environment variables, Vite `VITE_` rules, and secret protection.
- [Self-Audit Framework](auditing/overview.md) - Drift prevention framework, [Master Checklist](auditing/SELF_AUDIT.md), and [Report Template](auditing/checklist-template.md).

## Companion & Core References

- [Rules for Agents](rules.md) - Non-negotiable repository invariants, priority order, and safety rules.
- [Pattern Guide](patterns.md) - Reusable implementation recipes (Container/Presentational, Query hooks, Form validation, `cn()` merging).

## Planned, not yet implemented

The following are intentionally not described as implemented:

- Habit Building module (creation, daily completion marking, streaks, weekly completion rate).
- Habit Breaking module (break habits, clean streaks, relapse reset).
- Goal Management module (add/edit/remove goals linked to build/break habits).
- Authentication flow (registration and login via email & password).
- Backend service (Node.js with TypeScript) and containerized MySQL database.
- Root `compose.yml` container orchestration.
- Automated behavioral test runner in `package.json`.

When a planned capability is shipped, promote only its durable decisions into
the current sources of truth.
