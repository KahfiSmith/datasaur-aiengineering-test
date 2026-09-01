# Testing Conventions & Strategy

## Current Status

There is currently **no test runner script configured** in `package.json`. A test setup scaffold is reserved at `test/setup.ts`.

The current automated verification gates are:

```bash
pnpm lint        # ESLint flat config validation
pnpm type-check  # TypeScript strict compiler check (tsc --noEmit)
pnpm build       # Full production compilation (tsc -b && vite build)
```

## Guidelines When Tests Are Introduced

When automated testing is configured (e.g. via Vitest and React Testing Library), adhere to the following conventions:

### 1. Test Layering

- **Utility Functions (`src/lib/utils/*`):**
  - Test pure logic (e.g. `cn()` class merging, parameter formatting, data transformers).
  - Focus on boundary conditions, empty inputs, and null values.
- **API Client & Helpers (`src/lib/api/*`):**
  - Test URL resolution, query string encoding, and error normalization.
  - Test that `ApiError` is correctly instantiated with status and response payload.
- **Custom Hooks (`src/hooks/*`):**
  - Test query hooks using `@testing-library/react` and a mock `QueryClientProvider`.
  - Assert loading, success, and error states.
- **Feature Components (`src/components/features/*`):**
  - Test user interactions (button clicks, form submits, counter increments).
  - Verify accessibility (labels, roles, aria attributes).
- **UI Primitives (`src/components/ui/*`):**
  - Verify variant classes (e.g. default, destructive, ghost for `Button`).
  - Verify slot delegation when `asChild` is enabled.

### 2. Test File Co-Location

- Unit and component tests should be co-located with their subject:
  - `src/components/ui/button.test.tsx`
  - `src/lib/utils/cn.test.ts`
  - `src/hooks/use-app-status.test.ts`
- Global test utilities and mocks should reside in `test/`.

### 3. Testing Principles

- **Avoid Testing Implementation Details:** Assert user-visible text, ARIA roles, and accessible outputs rather than component internal state or CSS classes.
- **Deterministic Tests:** Avoid artificial delays or timeouts in tests. Use fake timers or mocked promises where appropriate.
- **Minimal Mocks:** Only mock at architectural boundaries (such as network HTTP requests via MSW or fetch mocks).
