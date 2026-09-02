import type { RowDataPacket } from "mysql2";
import { pool } from "@/config/db.js";
import type { HabitLog, HabitLogStatus } from "@/types/index.js";

export class HabitLogRepository {
  async findByUserId(userId: number): Promise<HabitLog[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, habit_id, user_id, 
              DATE_FORMAT(date, '%Y-%m-%d') as date, 
              status, notes,
              DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') as created_at
       FROM habit_logs 
       WHERE user_id = ? 
       ORDER BY date DESC`,
      [userId]
    );

    return rows as HabitLog[];
  }

  async findByHabitId(habitId: number, userId: number): Promise<HabitLog[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, habit_id, user_id, 
              DATE_FORMAT(date, '%Y-%m-%d') as date, 
              status, notes,
              DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') as created_at
       FROM habit_logs 
       WHERE habit_id = ? AND user_id = ? 
       ORDER BY date DESC`,
      [habitId, userId]
    );

    return rows as HabitLog[];
  }

  async upsertLog(
    habitId: number,
    userId: number,
    date: string,
    status: HabitLogStatus,
    notes?: string
  ): Promise<void> {
    await pool.query(
      `INSERT INTO habit_logs (habit_id, user_id, date, status, notes)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE status = VALUES(status), notes = VALUES(notes)`,
      [habitId, userId, date, status, notes || null]
    );
  }

  async deleteLog(habitId: number, userId: number, date: string): Promise<void> {
    await pool.query(
      "DELETE FROM habit_logs WHERE habit_id = ? AND user_id = ? AND date = ?",
      [habitId, userId, date]
    );
  }
}

export const habitLogRepository = new HabitLogRepository();
