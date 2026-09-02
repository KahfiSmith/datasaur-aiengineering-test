import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { pool } from "@/config/db.js";
import type { Habit, HabitType } from "@/types/index.js";

export class HabitRepository {
  async findByUserId(userId: number): Promise<Habit[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, user_id, title, type, description, 
              DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') as created_at,
              DATE_FORMAT(updated_at, '%Y-%m-%d %H:%i:%s') as updated_at
       FROM habits 
       WHERE user_id = ? 
       ORDER BY id DESC`,
      [userId]
    );

    return rows as Habit[];
  }

  async findById(id: number, userId: number): Promise<Habit | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, user_id, title, type, description, 
              DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') as created_at,
              DATE_FORMAT(updated_at, '%Y-%m-%d %H:%i:%s') as updated_at
       FROM habits 
       WHERE id = ? AND user_id = ? 
       LIMIT 1`,
      [id, userId]
    );

    if (rows.length === 0) return null;
    return rows[0] as Habit;
  }

  async create(userId: number, title: string, type: HabitType, description?: string): Promise<Habit> {
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO habits (user_id, title, type, description) VALUES (?, ?, ?, ?)",
      [userId, title.trim(), type, description ? description.trim() : null]
    );

    const now = new Date().toISOString();
    return {
      id: result.insertId,
      user_id: userId,
      title: title.trim(),
      type,
      description: description ? description.trim() : null,
      created_at: now,
      updated_at: now,
    };
  }

  async update(id: number, userId: number, title?: string, description?: string): Promise<boolean> {
    const updates: string[] = [];
    const values: any[] = [];

    if (title !== undefined) {
      updates.push("title = ?");
      values.push(title.trim());
    }
    if (description !== undefined) {
      updates.push("description = ?");
      values.push(description ? description.trim() : null);
    }

    if (updates.length === 0) return false;

    values.push(id, userId);
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE habits SET ${updates.join(", ")} WHERE id = ? AND user_id = ?`,
      values
    );

    return result.affectedRows > 0;
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM habits WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    return result.affectedRows > 0;
  }
}

export const habitRepository = new HabitRepository();
