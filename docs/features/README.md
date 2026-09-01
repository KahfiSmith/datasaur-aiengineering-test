# Features Documentation

## Purpose

Provide a comprehensive directory of business features, user flows, and route-level UI surfaces implemented in this application.

## Application: Habit Shaper

Habit Shaper is a lightweight web application that helps users build positive habits and break negative ones through daily tracking and streak management.

### Target Features (Habit Shaper Specification)

Per the coding test requirements, the core features to be implemented are:

1. **Habit Building:**
   - Create habits to build (e.g. meditate, exercise, read, learn Mandarin).
   - Mark habits as completed for each day.
   - Track completion streaks (consecutive days of completion).
   - Track weekly completion rate (number of days missed per week).
2. **Habit Breaking:**
   - Create habits to break (e.g. smoking, junk food, doomscrolling).
   - Track clean streaks (consecutive days without the habit: day 1, day 2, day 3, ...).
   - Reset streak when the user relapses.
3. **Goal Management:**
   - Add, edit, and remove goals.
   - Link each goal to a habit (either "build" or "break" type).
4. **Authentication:**
   - User registration and login via email and password (no email verification required).

### Implemented Feature Modules

- *None yet* — boilerplate starter hero has been removed; clean foundation ready for Habit Shaper implementation.

## Route Coverage Map

Every active route registered in `src/app/routes.tsx` is documented here:

| Route Path | Page Component | Feature Component | Description |
|---|---|---|---|
| `/` | `src/pages/index.tsx` | N/A | Entry landing / dashboard placeholder for Habit Shaper |
| `*` | `src/pages/not-found.tsx` | N/A | Catch-all 404 error page for unmatched URLs |
| *(Suspense)* | `src/pages/loading.tsx` | `src/components/ui/loader.tsx` | Full-page loading spinner displayed during dynamic chunk import |
| *(Error)* | `src/pages/error.tsx` | `src/components/ui/button.tsx` | Crash fallback page displayed when an uncaught React render error occurs |

## Adding a New Feature Document

When creating a new feature:
1. Copy `docs/features/_TEMPLATE.md` to `docs/features/<feature-name>.md`.
2. Document the concrete objective, constraints, core user flow, and implementation file mapping.
3. Link the new feature document in the list above.
4. Feature documents must describe only implemented behavior; planned features belong in `docs/product/roadmap.md`.
