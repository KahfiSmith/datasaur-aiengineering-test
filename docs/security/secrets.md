# Secrets Management & Security Rules

## Purpose

Define strict protocols for managing environment configuration, avoiding credential exposure, and preventing secrets from being packaged into client bundles.

## Core Rules

1. **Never Commit Secrets:**
   - Git repository MUST NOT contain private API keys, database passwords, signing keys, or server credentials.
   - Local overrides belong in `.env.local` or `.env.*.local`, which are ignored by Git.
2. **Vite Variable Exposure Rule:**
   - Vite **only exposes variables prefixed with `VITE_`** to client-side code via `import.meta.env.VITE_*`.
   - Any variable prefixed with `VITE_` will be **baked in plain text into the compiled JavaScript bundle**.
   - NEVER prefix private server secrets (e.g. database credentials, payment private keys) with `VITE_`.
3. **Template Synchronization:**
   - Keep `.env.example` updated with all non-sensitive public configuration keys.
   - Never place real secrets in `.env.example`.

## Environment Variable Inventory

| Variable | Scope | Required | Default Value | Purpose |
|---|---|---|---|---|
| `VITE_APP_NAME` | Public (Client) | No | `Habit Shaper` | Application display title. |
| `VITE_APP_ENV` | Public (Client) | No | `development` | Active frontend environment mode. |
| `VITE_API_BASE_URL` | Public (Client) | No | `http://localhost:3000` | Base URL used by `apiClient` for backend HTTP requests. |

## Verification & Enforcement

| Rule | Enforcement Point |
|---|---|
| Never commit `.env.local` | Verified in `.gitignore` |
| No secrets in `VITE_*` | Pre-commit / PR code review inspection of `.env.example` and source |
| No console leaks | Code review and `eslint.config.js` |
| Form input validation | Zod schemas mapped to inputs via `@hookform/resolvers/zod` |
