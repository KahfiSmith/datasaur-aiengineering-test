# Coding Standards & Naming Conventions

## Purpose

Define practical engineering guidelines that keep the codebase consistent, readable,
performant, and maintainable across all contributors.

## TypeScript Standards

- **Strict Mode:** TypeScript `strict: true` is enforced in `tsconfig.app.json`.
- **No Implicit `any`:** Avoid `any`. Use explicit interfaces, type unions, or `unknown` with runtime narrowing.
- **Type Inference:** Rely on TypeScript inference for obvious local variables; annotate function signatures, exported helper return types, and component props explicitly.
- **Contract Co-location:** Keep types co-located with their owning feature or hook until they are shared across multiple architectural boundaries (at which point promote them to `src/types/*`).

## Linting & Static Analysis

Configured via `eslint.config.js` with Flat Config:
- `@typescript-eslint` rules for type hygiene.
- `eslint-plugin-react-hooks` for rules of hooks and exhaustive dependencies.
- `eslint-plugin-react-refresh` for Vite fast refresh constraints.
- Clean up unused imports and variables before committing (`pnpm lint`).

## Component Guidelines (React 19)

- **Functional Components:** Use function components with hooks exclusively.
- **Explicit Prop Types:** Always define a typed interface for props (e.g. `interface ButtonProps`).
- **Thin Pages:** Route pages in `src/pages/*` should only orchestrate layout and feature components. Avoid inlining complex domain JSX into pages.
- **Container vs Presentational Split:**
  - Containers/Features: handle async data fetching (`useQuery`), mutation handlers, and form submission.
  - Presentational primitives: accept data and event callbacks via props; contain no domain business logic.

### Large Component Decomposition Guidance

Decompose a component into smaller sub-components when:
- JSX exceeds ~150-200 lines or contains deeply nested sections.
- The component manages more than one distinct user interaction responsibility.
- A sub-section can be isolated for clarity or reuse.

## Styling & Design Tokens (Tailwind CSS v4)

- **Utility-First:** Use Tailwind CSS v4 utility classes directly in JSX.
- **Design Tokens:** Always reference design token variables from `src/index.css` (e.g. `bg-background`, `text-foreground`, `border-border`, `text-primary`, `bg-destructive`). Never hardcode hex color codes (e.g. `#1e293b`) in components.
- **Class Merging:** Use `cn()` from `@/lib/utils` for all dynamic or conditional class lists:
  ```tsx
  <div className={cn("p-4 rounded-lg bg-card", isActive && "border-2 border-primary")} />
  ```
- **Responsive by Default:** Ensure designs support mobile, tablet, and desktop breakpoints.

## Imports & Path Aliases

- **Path Alias:** Use `@/*` pointing to `./src/*` for all non-relative imports:
  ```ts
  import { Button } from "@/components/ui";
  import { useAppStatus } from "@/hooks/use-app-status";
  import { cn } from "@/lib/utils";
  ```
- **Import Ordering:**
  1. External libraries (`react`, `@tanstack/react-query`, `lucide-react`)
  2. Internal alias imports (`@/components/...`, `@/lib/...`, `@/types/...`)
  3. Relative imports (`./habit-item`, `../sub-item`)
- **Clean Imports:** Never leave unused imports in modified files.

## Naming Conventions

### Files & Directories
- **Source Files:** `kebab-case.ts` / `kebab-case.tsx` (`app-status.ts`, `use-habits.ts`, `error-boundary.tsx`, `habit-card.tsx`).
- **Directories:** `kebab-case` (`components/features/habits`, `lib/api`).
- **Route Pages:** standard route names (`index.tsx`, `not-found.tsx`, `loading.tsx`, `error.tsx`).

### Code Identifiers
- **React Components:** `PascalCase` (`App`, `AppRoutes`, `HabitCard`, `Button`, `Loader`).
- **Custom Hooks:** `useCamelCase` (`useHabits`).
- **Variables & Functions:** `camelCase` (`getAppStatus`, `isLoading`, `handleSubmit`).
- **TypeScript Types & Interfaces:** `PascalCase` (`AppStatusResponse`, `ButtonProps`, `ApiRequestOptions`).
- **Constants:** `UPPER_SNAKE_CASE` for primitive module-level constants; `camelCase` + `as const` for dictionaries (`apiEndpoints`).

## Public Module Exports (Barrels)

- Use `index.ts` barrels to define the public surface of stable directories:
  - `@/components/ui` (`index.ts`)
  - `@/components/features/home` (`index.ts`)
  - `@/lib/api` (`index.ts`)
  - `@/lib/utils` (`index.ts`)
- Do not create empty barrel files for directories that have no exports.
