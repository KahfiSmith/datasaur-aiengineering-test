# Database Policy & Architecture: Habit Shaper

## Purpose

Define the data persistence model, database technology, and schema boundaries for the Habit Shaper application based on the coding test technical specification.

## Database Specification

Per the technical requirements:
- **Database Engine:** MySQL
- **Managing Service:** Node.js with TypeScript Backend
- **Bootstrap Requirement:** Schema bootstrap (migrations or seed files) must execute automatically on first boot when running `docker compose up`.

## Frontend Persistence Policy

This frontend repository is a **client-side Single Page Application (SPA)** built with React and Vite. It contains **no direct database driver or direct SQL queries**:

- No database drivers (e.g. `mysql2`) in the frontend package.
- No direct database connection strings or root credentials in frontend bundles.
- Persistence is completely abstracted through the Node.js REST API layer (`src/lib/api/*`).

## Architecture & Data Flow

```text
Habit Shaper Frontend (React SPA)
       │
       ▼  (JSON over HTTP REST API)
Backend Service (Node.js with TypeScript)
       │
       ▼  (SQL / Migration Tool)
MySQL Database (Containerized)
```

## Schema Entities (Habit Shaper Domain Model)

The companion Node.js backend manages the following core schema entities in MySQL:

### 1. `users`
Stores user credentials for email & password authentication.
- `id`: Primary key (UUID or BigInt)
- `email`: VARCHAR(255) UNIQUE NOT NULL
- `password_hash`: VARCHAR(255) NOT NULL
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `updated_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

### 2. `habits`
Represents habits created by users, categorized by type.
- `id`: Primary key
- `user_id`: Foreign key -> `users(id)` ON DELETE CASCADE
- `title`: VARCHAR(255) NOT NULL (e.g. "Meditate", "No Smoking")
- `type`: ENUM('build', 'break') NOT NULL
- `description`: TEXT NULL
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `updated_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

### 3. `habit_logs`
Daily tracking records for completion or relapse.
- `id`: Primary key
- `habit_id`: Foreign key -> `habits(id)` ON DELETE CASCADE
- `user_id`: Foreign key -> `users(id)` ON DELETE CASCADE
- `date`: DATE NOT NULL (YYYY-MM-DD)
- `status`: ENUM('completed', 'missed', 'relapse') NOT NULL
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### 4. `goals`
Target goals linked to specific habits.
- `id`: Primary key
- `user_id`: Foreign key -> `users(id)` ON DELETE CASCADE
- `habit_id`: Foreign key -> `habits(id)` ON DELETE CASCADE (links goal to a "build" or "break" habit)
- `title`: VARCHAR(255) NOT NULL
- `target_streak`: INT NOT NULL (e.g. 30 days)
- `end_date`: DATE NULL
- `status`: ENUM('active', 'achieved', 'abandoned') DEFAULT 'active'
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `updated_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

## Automated Bootstrapping & Containerization

In compliance with the coding test submission instructions:
1. When `docker compose up` executes from the repository root, MySQL starts as a service.
2. The backend service waits for MySQL healthiness, then automatically executes database migrations and seed scripts before accepting traffic.
3. No manual database setup or SQL import commands are required from the reviewer.
