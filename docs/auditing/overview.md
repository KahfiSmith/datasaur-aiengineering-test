# Self-Audit Framework

## Purpose

Define the **self-audit framework** for this repository to prevent architectural drift, ensure code and documentation remain synchronized, and maintain software quality invariants over time.

## Contents

| File | Purpose | Target Audience |
|---|---|---|
| [SELF_AUDIT.md](SELF_AUDIT.md) | **Master checklist** — comprehensive inventory of testable items across documentation, architecture, code hygiene, security, and performance. | Maintainer / Contributor / Reviewer |
| [checklist-template.md](checklist-template.md) | Standardized markdown template for recording audit results and snapshots. | Auditor |

## Audit Layers

```text
┌─────────────────────────────────────────────────────────────┐
│ 1. Master Markdown Checklist (SELF_AUDIT.md)                │
│    Structured checklist covering docs, security, perf, code │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Automated Quality Gates (Tooling & Scripts)              │
│    - pnpm lint (ESLint)                                     │
│    - pnpm type-check (tsc --noEmit)                         │
│    - pnpm build (tsc -b && vite build)                      │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Periodic Audit Reports (checklist-template.md)           │
│    Record snapshots to assess drift over time               │
└─────────────────────────────────────────────────────────────┘
```

## When to Run

- **Before Every Pull Request:** Run automated gates (`pnpm lint`, `pnpm type-check`, `pnpm build`) and check relevant items in `SELF_AUDIT.md`.
- **After Major Architectural Refactors:** Execute a full self-audit against `SELF_AUDIT.md`.
- **Periodic/Quarterly Health Check:** Fill out a fresh report using `checklist-template.md` to guarantee documentation and implementation alignment.
