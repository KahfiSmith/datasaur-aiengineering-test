# Developer Setup & Commands: Habit Shaper

## Quick Start via Docker Compose (Recommended)

Per the coding test instructions, the entire stack (Frontend, Node.js Backend, MySQL) can be launched without local language runtimes or local database installations:

```bash
# 1. Clone repository
git clone <repository-url>
cd datasaur-aiengineering-test

# 2. Start all services
docker compose up --build
```

- Frontend is served at `http://localhost:5173` (or `http://localhost:80`).
- Backend API is available at `http://localhost:3000`.
- MySQL boots and runs migrations automatically.

---

## Local Workspace Development

If you prefer to run the workspace services locally:

### Prerequisites

- **Node.js:** Node.js LTS (v20+ recommended)
- **Package Manager:** `pnpm` (v9+ recommended)
- **MySQL:** Running on localhost:3306 (or via `docker compose up mysql`)

### Getting Started

1. **Install dependencies across monorepo:**
   ```bash
   pnpm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```

3. **Start services:**
   - Frontend: `pnpm dev:frontend` (Vite dev server at `http://localhost:5173`)
   - Backend: `pnpm dev:backend` (Node.js/tsx server at `http://localhost:3000`)

## Verify It Works

1. Open `http://localhost:5173` in your browser.
2. Verify the Habit Shaper entry page renders cleanly.
3. Open Developer Tools console to confirm zero runtime errors.
4. Navigate to a random path (e.g. `http://localhost:5173/unknown-path`) to verify the `NotFoundPage` (404) catch-all route renders cleanly.
5. Check backend status at `http://localhost:3000/api/status`.

## Available Monorepo Scripts

| Command | Target | Purpose |
|---|---|---|
| `pnpm dev:frontend` | `frontend` | Starts Vite dev server with Fast Refresh / HMR |
| `pnpm dev:backend` | `backend` | Starts Fastify server with tsx watch mode |
| `pnpm build:frontend` | `frontend` | Compiles production SPA bundle to `frontend/dist/` |
| `pnpm build:backend` | `backend` | Compiles backend TypeScript to `backend/dist/` |
| `pnpm type-check:frontend` | `frontend` | Runs strict TypeScript check on frontend |
| `pnpm type-check:backend` | `backend` | Runs strict TypeScript check on backend |
| `pnpm lint:frontend` | `frontend` | Runs ESLint over frontend source files |
| `pnpm docker:up` | Root | Starts all services via `docker compose up --build` |
| `pnpm docker:down` | Root | Shuts down Docker Compose containers |

## Quality Gates

Before submitting a change, run the quality suite locally:

```bash
pnpm lint:frontend && pnpm type-check:frontend && pnpm type-check:backend && pnpm build:frontend && pnpm build:backend
```
