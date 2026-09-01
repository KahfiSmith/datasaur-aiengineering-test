# Habit Shaper

> Engineering Coding Test: Lightweight web application to build positive habits and break negative ones through daily tracking and streak management.

## Overview

**Habit Shaper** is an end-to-end web application designed to help users track personal growth:
- **Build Positive Habits:** Encourage daily consistency with streak tracking and weekly completion metrics.
- **Break Negative Habits:** Cultivate discipline by measuring "clean streaks" and logging relapses.
- **Manage Goals:** Connect structured goals directly to build or break habits.
- **Secure Authentication:** User registration and login using email and password.

---

## Technical Specifications & Stack

- **Frontend:** React 19, TypeScript, Vite 7, Tailwind CSS v4, React Router v7, TanStack Query v5, React Hook Form, Zod, and Lucide React.
- **Backend:** Node.js with TypeScript.
- **Database:** MySQL.
- **Containerization:** Multi-container orchestration via `compose.yml` runnable with a single command.

---

## Quick Start (Docker Compose)

Per the submission requirements, the entire application stack can be launched using Docker and Docker Compose with zero local database or toolchain installation:

```bash
# 1. Clone repository
git clone <repository-url>
cd datasaur-aiengineering-test

# 2. Copy environment configuration
cp .env.example .env.local

# 3. Start all services (Frontend, Backend, MySQL)
docker compose up --build
```

- **Frontend:** `http://localhost:5173` (or `http://localhost:80` in production container)
- **Backend API:** `http://localhost:3000`
- **Database Bootstrap:** MySQL database schema migrations and seed data run automatically upon first boot.

---

## Local Workspace Development

If running the application locally without Docker:

### Prerequisites

- Node.js LTS (v20+)
- `pnpm` (v9+)
- MySQL (running locally on port 3306)

### Workspace Commands

```bash
# Install dependencies across all packages
pnpm install

# Start frontend development server (Vite HMR on http://localhost:5173)
pnpm dev:frontend

# Start backend development server (Node.js/tsx watch on http://localhost:3000)
pnpm dev:backend

# Type-check workspaces
pnpm type-check:frontend
pnpm type-check:backend

# Lint frontend code
pnpm lint:frontend

# Compile production bundles
pnpm build:frontend
pnpm build:backend
```

---

## Core Features (Specification Breakdown)

### 1. Habit Building
- **Habit Creation:** Create habits to build (e.g. meditate, exercise, read, learn Mandarin).
- **Daily Completion:** Check off habits on a per-day basis.
- **Streaks:** Real-time calculation of consecutive days of completion.
- **Weekly Completion Rate:** Percentage completion and missed days per week.

### 2. Habit Breaking
- **Break Habit Creation:** Define negative habits to break (e.g. smoking, junk food, doomscrolling).
- **Clean Streaks:** Track consecutive days without the habit (day 1, day 2, day 3, ...).
- **Relapse Reset:** Reset clean streak to 0 upon logging a relapse.

### 3. Goal Management
- **CRUD Operations:** Add, edit, and delete personal goals.
- **Habit Linkage:** Each goal is linked to either a "build" or "break" habit.

### 4. Authentication
- **Email & Password:** Registration and login without email verification.
- **Protected Sessions:** Route guards and authenticated API queries.

---

## Project Structure

```text
.
├── compose.yml               # Multi-service Docker Compose orchestration
├── package.json              # Monorepo workspace root package
├── pnpm-workspace.yaml       # pnpm workspace definition (frontend, backend)
├── .env.example              # Root environment template for Docker Compose
├── docs/                     # Comprehensive engineering & architecture docs
│   ├── api/                  # API architecture and endpoints dictionary
│   ├── architecture/         # System design, layers, and ADRs
│   ├── auditing/             # Self-audit checklist & drift prevention
│   ├── conventions/          # Coding standards, validation, error handling, testing
│   ├── database/             # MySQL schema and entity models
│   ├── development/          # Setup, implementation workflow, debugging
│   ├── features/             # Feature specifications and templates
│   ├── infrastructure/       # Deployment, containerization, observability
│   ├── product/              # Product vision and roadmap
│   └── security/             # Security overview and secrets rules
├── frontend/                 # React 19 + Vite Single Page Application
│   ├── src/                  # App shell, components, hooks, lib, pages, types
│   ├── public/               # Static assets
│   ├── package.json          # Frontend dependencies & scripts
│   ├── tsconfig.json         # TypeScript configuration
│   ├── vite.config.ts        # Vite configuration
│   ├── Dockerfile            # Container build for frontend
│   └── nginx.conf            # Nginx reverse proxy & SPA routing fallback
└── backend/                  # Node.js + TypeScript REST API service
    ├── src/
    │   ├── config/           # Environment & database configuration
    │   ├── controllers/      # HTTP request/response handlers
    │   ├── middleware/       # Auth verification & error handling
    │   ├── repositories/     # Data access layer (MySQL queries)
    │   ├── routes/           # Fastify plugin route definitions
    │   ├── services/         # Core business & streak calculation logic
    │   ├── types/            # TypeScript contracts & DTOs
    │   ├── utils/            # Shared helper functions
    │   └── index.ts          # Server bootstrap entrypoint
    ├── migrations/           # MySQL schema migrations & seeds
    ├── package.json          # Backend dependencies & scripts
    ├── tsconfig.json         # TypeScript configuration
    └── Dockerfile            # Container build for backend
```

---

## Documentation Map

Master index and guidelines:

- [`docs/README.md`](docs/README.md) - Master documentation directory index distinguishing implemented behavior from planned capabilities.

Modular documentation sections:

- **Architecture:** [`docs/architecture/overview.md`](docs/architecture/overview.md) and [Architecture Decision Records (ADRs)](docs/architecture/adr/README.md)
- **API & Transport:** [`docs/api/overview.md`](docs/api/overview.md) and [Endpoint Dictionary](docs/api/endpoints.md)
- **Conventions & Standards:** [`docs/conventions/coding.md`](docs/conventions/coding.md), [Validation](docs/conventions/validation.md), [Error Handling](docs/conventions/error-handling.md), [Testing](docs/conventions/testing.md)
- **Development & Delivery:** [`docs/development/setup.md`](docs/development/setup.md), [Workflow](docs/development/workflow.md), [Debugging](docs/development/debugging.md)
- **Features & Specs:** [`docs/features/README.md`](docs/features/README.md) - Habit Shaper specifications and template
- **Infrastructure & Deployment:** [`docs/infrastructure/deployment.md`](docs/infrastructure/deployment.md) and [Observability](docs/infrastructure/observability.md)
- **Product & Strategy:** [`docs/product/overview.md`](docs/product/overview.md) and [Roadmap](docs/product/roadmap.md)
- **Security & Secrets:** [`docs/security/overview.md`](docs/security/overview.md) and [Secrets Management](docs/security/secrets.md)
- **Auditing & Health:** [`docs/auditing/overview.md`](docs/auditing/overview.md) and [Master Self-Audit](docs/auditing/SELF_AUDIT.md)
- **Database Policy:** [`docs/database/schema.md`](docs/database/schema.md) - MySQL schema and entities

Core rules and pattern guides:

- [`docs/rules.md`](docs/rules.md) - Non-negotiable repository rules
- [`docs/patterns.md`](docs/patterns.md) - Reusable implementation patterns
