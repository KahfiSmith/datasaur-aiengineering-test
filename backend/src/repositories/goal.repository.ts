import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { pool } from "@/config/db.js";
import type { Goal, GoalWithHabit, UpdateGoalDTO } from "@/types/index.js";

export class GoalRepository {
  async findByUserId(userId: number): Promise<GoalWithHabit[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT g.id, g.user_id, g.habit_id, g.title, g.target_streak, 
              DATE_FORMAT(g.end_date, '%Y-%m-%d') as end_date, 
              g.status, 
              DATE_FORMAT(g.created_at, '%Y-%m-%d %H:%i:%s') as created_at,
              DATE_FORMAT(g.updated_at, '%Y-%m-%d %H:%i:%s') as updated_at,
              h.title as habit_title, h.type as habit_type
       FROM goals g
       JOIN habits h ON g.habit_id = h.id
       WHERE g.user_id = ?
       ORDER BY g.id DESC`,
      [userId]
    );

    return rows as GoalWithHabit[];
  }

  async findById(id: number, userId: number): Promise<Goal | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, user_id, habit_id, title, target_streak, 
              DATE_FORMAT(end_date, '%Y-%m-%d') as end_date, 
              status, 
              DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') as created_at,
              DATE_FORMAT(updated_at, '%Y-%m-%d %H:%i:%s') as updated_at
       FROM goals 
       WHERE id = ? AND user_id = ? 
       LIMIT 1`,
      [id, userId]
    );

    if (rows.length === 0) return null;
    return rows[0] as Goal;
  }

  async create(
    userId: number,
    habitId: number,
    title: string,
    targetStreak: number,
    endDate?: string
  ): Promise<Goal> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO goals (user_id, habit_id, title, target_streak, end_date, status)
       VALUES (?, ?, ?, ?, ?, 'active')`,
      [userId, habitId, title.trim(), targetStreak || 7, endDate || null]
    );

    const now = new Date().toISOString();
    return {
      id: result.insertId,
      user_id: userId,
      habit_id: habitId,
      title: title.trim(),
      target_streak: targetStreak || 7,
      end_date: endDate || null,
      status: "active",
      created_at: now,
      updated_at: now,
    };
  }

  async update(id: number, userId: number, data: UpdateGoalDTO): Promise<boolean> {
    const updates: string[] = [];
    const values: any[] = [];

    if (data.title !== undefined) {
      updates.push("title = ?");
      values.push(data.title.trim());
    }
    if (data.targetStreak !== undefined) {
      updates.push("target_streak = ?");
      values.push(data.targetStreak);
    }
    if (data.endDate !== undefined) {
      updates.push("end_date = ?");
      values.push(data.endDate || null);
    }
    if (data.status !== undefined) {
      updates.push("status = ?");
      values.push(data.status);
    }

    if (updates.length === 0) return false;

    values.push(id, userId);
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE goals SET ${updates.join(", ")} WHERE id = ? AND user_id = ?`,
      values
    );

    return result.affectedRows > 0;
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM goals WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    return result.affectedRows > 0;
  }
}

export const goalRepository = new GoalRepository();
