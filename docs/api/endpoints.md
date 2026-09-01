# API Endpoints & Contracts: Habit Shaper

## Overview

This document specifies the HTTP endpoints, request contracts, and response shapes designed for the Habit Shaper frontend and its companion Node.js + TypeScript backend.

## Endpoint Dictionary (`src/lib/api/endpoints.ts`)

Endpoint paths are centralized in `apiEndpoints` as a `const` dictionary:

```ts
export const apiEndpoints = {
  // System
  appStatus: "/api/status",

  // Authentication
  auth: {
    register: "/api/auth/register",
    login: "/api/auth/login",
    me: "/api/auth/me",
  },

  // Habits
  habits: {
    list: "/api/habits",
    create: "/api/habits",
    byId: (id: string | number) => `/api/habits/${id}`,
    complete: (id: string | number) => `/api/habits/${id}/complete`,
    relapse: (id: string | number) => `/api/habits/${id}/relapse`,
  },

  // Goals
  goals: {
    list: "/api/goals",
    create: "/api/goals",
    byId: (id: string | number) => `/api/goals/${id}`,
  },
} as const;
```

---

## 1. Authentication Endpoints

### `POST /api/auth/register`
Registers a new user with email and password (no email verification required).
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "token": "jwt_token_string",
    "user": {
      "id": "1",
      "email": "user@example.com"
    }
  }
  ```

### `POST /api/auth/login`
Authenticates an existing user with email and password.
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "token": "jwt_token_string",
    "user": {
      "id": "1",
      "email": "user@example.com"
    }
  }
  ```

---

## 2. Habit Management Endpoints

### `GET /api/habits`
Returns all habits for the authenticated user, including current streak and weekly completion rate metrics.
- **Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "title": "Daily Meditation",
      "type": "build",
      "description": "15 minutes mindfulness",
      "currentStreak": 5,
      "weeklyCompletionRate": 85.7,
      "daysMissedThisWeek": 1,
      "completedToday": true
    },
    {
      "id": 2,
      "title": "No Doomscrolling",
      "type": "break",
      "description": "Avoid phone before sleep",
      "cleanStreak": 12,
      "completedToday": true
    }
  ]
  ```

### `POST /api/habits`
Creates a new habit to build or break.
- **Body:**
  ```json
  {
    "title": "Read 20 pages",
    "type": "build",
    "description": "Read non-fiction before bed"
  }
  ```

### `POST /api/habits/:id/complete`
Marks a build habit as completed for a given date.
- **Body:**
  ```json
  {
    "date": "2026-09-01"
  }
  ```
- **Response (`200 OK`):** Updated streak and completion status.

### `POST /api/habits/:id/relapse`
Records a relapse for a break habit, resetting the clean streak.
- **Body:**
  ```json
  {
    "date": "2026-09-01",
    "notes": "Late night social media"
  }
  ```
- **Response (`200 OK`):** Resets `cleanStreak` to 0.

---

## 3. Goal Management Endpoints

### `GET /api/goals`
Retrieves all goals linked to habits.
- **Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "title": "30 Days Smoke Free",
      "habitId": 2,
      "habitTitle": "No Smoking",
      "habitType": "break",
      "targetStreak": 30,
      "currentStreak": 14,
      "status": "active"
    }
  ]
  ```

### `POST /api/goals`
Creates a goal linked to a habit.
- **Body:**
  ```json
  {
    "habitId": 1,
    "title": "Reach 21-day meditation streak",
    "targetStreak": 21
  }
  ```

### `PUT /api/goals/:id` & `DELETE /api/goals/:id`
Updates or removes a goal.

---

## 4. System Health Endpoint

### `GET /api/status`
Healthcheck endpoint verifying backend and database connectivity.
- **Response (`200 OK`):**
  ```json
  {
    "status": "ok",
    "timestamp": "2026-09-01T10:00:00.000Z",
    "version": "1.0.0",
    "services": {
      "database": "connected"
    }
  }
  ```
