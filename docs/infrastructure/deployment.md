# Deployment & Infrastructure: Habit Shaper

## Purpose

Define the containerized setup, build outputs, hosting targets, routing configurations, and environment handling for the Habit Shaper application.

## Containerized Setup (`compose.yml`)

As required by the coding test specification, the entire application stack is containerized and runnable with a single command from the repository root:

```bash
docker compose up
```

### Stack Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│ compose.yml (Root Orchestration)                            │
├─────────────────┬─────────────────────────┬─────────────────┤
│ Frontend (SPA)  │ Backend Service         │ Database        │
│ React + Vite    │ Node.js with TypeScript │ MySQL 8.x       │
│ Port: 5173/80   │ Port: 3000              │ Port: 3306      │
└─────────────────┴─────────────────────────┴─────────────────┘
```

### Automation & Bootstrapping
- **Zero Local Toolchain:** The evaluator only needs Docker and Docker Compose installed.
- **Automated Schema Bootstrap:** On first boot, the backend container automatically runs database migrations and seed scripts before serving traffic.
- **Port Mapping:**
  - Frontend accessible at `http://localhost:5173` (dev) or `http://localhost:80` (prod container).
  - Backend API accessible at `http://localhost:3000`.
  - MySQL accessible on internal Docker network.

---

## Frontend Build Pipeline

The React application compiles into static HTML, CSS, and JavaScript assets:

```bash
pnpm build
```

This runs:
1. `tsc -b` (strict TypeScript project references compiler check).
2. `vite build` (Rollup-powered bundling and minification to `dist/`).

### Local Build Preview

Test the compiled production bundle locally:

```bash
pnpm preview
```

Vite starts a static web server serving the `dist/` folder, allowing verification of bundle performance and asset loading before deployment.

---

## Single Page Application (SPA) Routing Rewrite Requirement

Because client-side routing is handled by `react-router-dom` in the browser, any direct request to a non-root path (e.g. `/habits`, `/goals`, `/login`) must be rewritten by the host web server to return `/index.html`.

### Nginx Configuration (Docker Container / Production VPS)

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy API calls to backend container
    location /api/ {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Cache immutable Vite build assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

---

## Environment Variables at Build Time

Vite evaluates and embeds `import.meta.env.VITE_*` variables **statically at build time**:

- `VITE_API_BASE_URL`: Base URL for the backend API (e.g. `http://localhost:3000`).
- Variables lacking the `VITE_` prefix will NOT be exposed to the client bundle.
- Secret credentials must NEVER be prefixed with `VITE_` or included in frontend images.

---

## CI/CD & Pre-Submission Quality Gates

Ensure automated verification passes:

```bash
pnpm lint:frontend        # ESLint flat config on frontend
pnpm type-check:frontend  # tsc --noEmit on frontend
pnpm type-check:backend   # tsc --noEmit on backend
pnpm build:frontend       # tsc -b && vite build
pnpm build:backend        # tsc on backend
```
