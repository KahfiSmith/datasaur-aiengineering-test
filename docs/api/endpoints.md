# API Endpoints & Contracts: Habit Shaper

## Overview

This document specifies the HTTP endpoints, request contracts, and response shapes implemented for the Habit Shaper frontend and its companion Fastify + TypeScript + MySQL backend.

## Endpoint Dictionary (`src/lib/api/endpoints.ts`)

Endpoint paths are centralized in `API_ENDPOINTS` as a `const` dictionary:

```ts
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    ME: "/api/auth/me",
  },
  HABITS: {
    LIST: "/api/habits",
    CREATE: "/api/habits",
    UPDATE: (id: number) => `/api/habits/${id}`,
    DELETE: (id: number) => `/api/habits/${id}`,
    COMPLETE: (id: number) => `/api/habits/${id}/complete`,
    RELAPSE: (id: number) => `/api/habits/${id}/relapse`,
  },
  GOALS: {
    LIST: "/api/goals",
    CREATE: "/api/goals",
    UPDATE: (id: number) => `/api/goals/${id}`,
    DELETE: (id: number) => `/api/goals/${id}`,
  },
} as const;
```

---

## 1. Authentication Endpoints

### `POST /api/auth/register`
Registers a new user with email and password (minimum 8 characters).
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "token": "jwt_token_string",
    "user": {
      "id": 1,
      "email": "user@example.com"
    }
  }
  ```

### `POST /api/auth/login`
Authenticates an existing user.
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "token": "jwt_token_string",
    "user": {
      "id": 1,
      "email": "user@example.com"
    }
  }
  ```

### `GET /api/auth/me`
Fetches the currently authenticated user based on Bearer token.
- **Headers:** `Authorization: Bearer <token>`
- **Response (`200 OK`):**
  ```json
  {
    "user": {
      "id": 1,
      "email": "user@example.com"
    }
  }
  ```

---

## 2. Habit Management Endpoints

### `GET /api/habits`
Returns all habits for the authenticated user, complete with real-time calculated streak metrics.
- **Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "user_id": 1,
      "title": "Daily Meditation",
      "type": "build",
      "description": "15 minutes mindfulness",
      "currentStreak": 5,
      "weeklyCompletionRate": 71,
      "daysMissedThisWeek": 2,
      "completedToday": true
    },
    {
      "id": 2,
      "user_id": 1,
      "title": "No Smoking",
      "type": "break",
      "description": "Stay smoke free",
      "currentStreak": 14,
      "cleanStreak": 14,
      "relapsedToday": false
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

### `PUT /api/habits/:id`
Updates habit title or description.

### `DELETE /api/habits/:id`
Removes a habit and cascading logs/goals.

### `POST /api/habits/:id/complete`
Marks a build habit as completed for today (or a specified date).
- **Body:** `{ "date": "2026-09-02" }` (optional, defaults to current date)
- **Response (`200 OK`):** `{ "date": "2026-09-02" }`

### `POST /api/habits/:id/relapse`
Records a relapse for a break habit, immediately resetting clean streak to 0.
- **Body:**
  ```json
  {
    "date": "2026-09-02",
    "notes": "Stress-induced craving"
  }
  ```
- **Response (`200 OK`):** `{ "date": "2026-09-02" }`

---

## 3. Goal Management Endpoints

### `GET /api/goals`
Retrieves all goals with joined habit details and current streak progress.
- **Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "user_id": 1,
      "habit_id": 1,
      "title": "Reach 21-Day Meditation Streak",
      "target_streak": 21,
      "end_date": "2026-09-23",
      "status": "active",
      "habit_title": "Daily Meditation",
      "habit_type": "build",
      "current_streak": 5
    }
  ]
  ```

### `POST /api/goals`
Creates a goal linked to a habit.
- **Body:**
  ```json
  {
    "habitId": 1,
    "title": "Reach 21-Day Meditation Streak",
    "targetStreak": 21,
    "endDate": "2026-09-23"
  }
  ```

### `PUT /api/goals/:id` & `DELETE /api/goals/:id`
Updates or removes a goal.

---

## 4. System Health Endpoint

### `GET /api/status`
Health check endpoint verifying backend and database connectivity.
- **Response (`200 OK`):**
  ```json
  {
    "status": "ok",
    "timestamp": "2026-09-02T12:00:00.000Z",
    "service": "habit-shaper-backend",
    "framework": "fastify",
    "services": {
      "database": "connected"
    }
  }
  ```
