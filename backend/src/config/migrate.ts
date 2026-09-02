import { pool } from "@/config/db.js";
import { hashPassword } from "@/utils/password.js";

function getPastDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function runMigrations(): Promise<void> {
  console.log("Running automatic database migrations...");

  const queries = [
    `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS habits (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      type ENUM('build', 'break') NOT NULL,
      description TEXT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS habit_logs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      habit_id INT NOT NULL,
      user_id INT NOT NULL,
      date DATE NOT NULL,
      status ENUM('completed', 'relapse') NOT NULL,
      notes TEXT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_habit_date (habit_id, date),
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,

    `CREATE TABLE IF NOT EXISTS goals (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      habit_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      target_streak INT NOT NULL DEFAULT 7,
      end_date DATE NULL,
      status ENUM('active', 'achieved', 'abandoned') NOT NULL DEFAULT 'active',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  ];

  for (const query of queries) {
    await pool.query(query);
  }

  await seedInitialData();

  console.log("Database migrations and seed completed successfully.");
}

async function seedInitialData(): Promise<void> {
  const [existingUsers]: any = await pool.query(
    "SELECT id FROM users WHERE email = 'demo@example.com' LIMIT 1"
  );

  if (existingUsers.length > 0) {
    return;
  }

  console.log("Seeding demo user and initial Habit Shaper sample data...");
  const passwordHash = await hashPassword("password123");

  const [userResult]: any = await pool.query(
    "INSERT INTO users (email, password_hash) VALUES ('demo@example.com', ?)",
    [passwordHash]
  );
  const userId = userResult.insertId;

  const [meditationResult]: any = await pool.query(
    "INSERT INTO habits (user_id, title, type, description) VALUES (?, 'Daily Meditation', 'build', '15 minutes mindfulness every morning')",
    [userId]
  );
  const meditationId = meditationResult.insertId;

  const [readingResult]: any = await pool.query(
    "INSERT INTO habits (user_id, title, type, description) VALUES (?, 'Read 20 Pages', 'build', 'Read non-fiction before bed')",
    [userId]
  );
  const readingId = readingResult.insertId;

  const [smokingResult]: any = await pool.query(
    "INSERT INTO habits (user_id, title, type, description) VALUES (?, 'No Smoking', 'break', 'Stay completely clean and smoke free')",
    [userId]
  );
  const smokingId = smokingResult.insertId;

  const [doomscrollingResult]: any = await pool.query(
    "INSERT INTO habits (user_id, title, type, description) VALUES (?, 'No Doomscrolling', 'break', 'No social media after 10 PM')",
    [userId]
  );
  const doomscrollingId = doomscrollingResult.insertId;

  for (let i = 0; i <= 4; i++) {
    await pool.query(
      "INSERT INTO habit_logs (habit_id, user_id, date, status) VALUES (?, ?, ?, 'completed')",
      [meditationId, userId, getPastDate(i)]
    );
  }

  for (const dayAgo of [0, 2, 3, 5]) {
    await pool.query(
      "INSERT INTO habit_logs (habit_id, user_id, date, status) VALUES (?, ?, ?, 'completed')",
      [readingId, userId, getPastDate(dayAgo)]
    );
  }

  await pool.query(
    "INSERT INTO goals (user_id, habit_id, title, target_streak, end_date, status) VALUES (?, ?, 'Reach 21-Day Meditation Streak', 21, ?, 'active')",
    [userId, meditationId, getPastDate(-30)]
  );

  await pool.query(
    "INSERT INTO goals (user_id, habit_id, title, target_streak, end_date, status) VALUES (?, ?, '30 Days Smoke Free Milestone', 30, ?, 'active')",
    [userId, smokingId, getPastDate(-45)]
  );

  console.log("Demo seed data created: demo@example.com / password123");
}
