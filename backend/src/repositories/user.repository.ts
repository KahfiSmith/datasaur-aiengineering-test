import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { pool } from "@/config/db.js";
import type { User } from "@/types/index.js";

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, email, password_hash, created_at, updated_at FROM users WHERE email = ? LIMIT 1",
      [email.toLowerCase().trim()]
    );

    if (rows.length === 0) return null;
    return rows[0] as User;
  }

  async findById(id: number): Promise<User | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, email, password_hash, created_at, updated_at FROM users WHERE id = ? LIMIT 1",
      [id]
    );

    if (rows.length === 0) return null;
    return rows[0] as User;
  }

  async create(email: string, passwordHash: string): Promise<User> {
    const cleanEmail = email.toLowerCase().trim();
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (email, password_hash) VALUES (?, ?)",
      [cleanEmail, passwordHash]
    );

    return {
      id: result.insertId,
      email: cleanEmail,
      password_hash: passwordHash,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }
}

export const userRepository = new UserRepository();
