# Features Documentation

## Purpose

Provide a comprehensive directory of business features, user flows, and route-level UI surfaces implemented in Habit Shaper.

## Application: Habit Shaper

Habit Shaper is a web application that helps users build positive habits and break negative ones through daily tracking, streak calculations, and goal management.

### Implemented Feature Modules

1. **Authentication (`src/pages/login.tsx`, `src/pages/register.tsx`, `src/context/auth-provider.tsx`):**
   - User registration and login via email and password (minimum 8 characters).
   - JWT token storage in `localStorage` with automatic re-hydration on application boot.
   - Route protection guard via `<ProtectedRoute />` redirecting unauthenticated users to `/login`.
   - Header with user profile display and Sign Out button.

2. **Habit Building (`src/components/features/habits/habit-card-build.tsx`, `habit-modal.tsx`):**
   - Create positive habits (e.g. Meditate, Exercise, Read).
   - Daily completion check action (increments consecutive streak and recalculates metrics).
   - Real-time weekly completion rate percentage and days missed this week.
   - Edit and delete habit capabilities.

3. **Habit Breaking (`src/components/features/habits/habit-card-break.tsx`, `relapse-modal.tsx`):**
   - Create negative habits to eliminate (e.g. Smoking, Doomscrolling, Junk Food).
   - Clean streak counter tracking consecutive days free from the habit (Day 1, Day 2, ...).
   - Log Relapse modal allowing optional trigger notes and immediately resetting clean streak to 0.
   - Daily lock state: once a relapse is logged today, button shows "Relapse logged today" to prevent duplicates.

4. **Goal Management (`src/components/features/goals/goal-card.tsx`, `goal-modal.tsx`):**
   - Create, edit, and delete goals directly linked to build or break habits.
   - Target streak setting (e.g. 7, 21, 30, 60, 90 days).
   - Auto-calculated deadline projection (Target Date = Today + Target Streak).
   - Real-time progress bar tracking `current_streak / target_streak`.
   - Goal achieved celebration badge when streak reaches target.
   - Quick "Set Goal" action accessible from habit card dropdowns and dashboard toolbar.

---

## Route Coverage Map

Every active route registered in `src/app/routes.tsx` is documented here:

| Route Path | Page Component | Protected? | Feature Components | Description |
|---|---|---|---|---|
| `/` | `src/pages/index.tsx` | Yes (Auth Guard) | `Header`, `HabitCardBuild`, `HabitCardBreak`, `GoalCard`, `HabitModal`, `RelapseModal`, `GoalModal` | Main dashboard for managing habits and goals |
| `/login` | `src/pages/login.tsx` | No (Public) | `Button`, `Loader` | Email and password sign-in form |
| `/register` | `src/pages/register.tsx` | No (Public) | `Button`, `Loader` | New account registration form |
| `*` | `src/pages/not-found.tsx` | No (Public) | `Button` | Catch-all 404 error page |
| *(Suspense)* | `src/pages/loading.tsx` | N/A | `Loader` | Full-page loading spinner during code splitting |
| *(Error)* | `src/pages/error.tsx` | N/A | `Button` | Fallback page caught by `ErrorBoundary` |
