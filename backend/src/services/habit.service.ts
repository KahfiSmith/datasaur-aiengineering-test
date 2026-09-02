import { habitRepository } from "@/repositories/habit.repository.js";
import { habitLogRepository } from "@/repositories/habit-log.repository.js";
import { calculateBuildStats, calculateBreakStats, toDateString } from "@/utils/streak.calculator.js";
import type { CreateHabitDTO, HabitWithStats, UpdateHabitDTO } from "@/types/index.js";

export class HabitService {
  async getUserHabits(userId: number): Promise<HabitWithStats[]> {
    const habits = await habitRepository.findByUserId(userId);
    const logs = await habitLogRepository.findByUserId(userId);

    return habits.map((habit) => {
      const habitLogs = logs
        .filter((l) => l.habit_id === habit.id)
        .map((l) => ({ date: l.date, status: l.status }));

      if (habit.type === "build") {
        const stats = calculateBuildStats(habitLogs);
        return {
          ...habit,
          ...stats,
        };
      } else {
        const stats = calculateBreakStats(habitLogs, habit.created_at);
        return {
          ...habit,
          ...stats,
        };
      }
    });
  }

  async createHabit(userId: number, data: CreateHabitDTO): Promise<HabitWithStats> {
    const habit = await habitRepository.create(userId, data.title, data.type, data.description);

    return {
      ...habit,
      currentStreak: habit.type === "build" ? 0 : 1,
      cleanStreak: habit.type === "break" ? 1 : undefined,
      weeklyCompletionRate: habit.type === "build" ? 0 : undefined,
      daysMissedThisWeek: habit.type === "build" ? 7 : undefined,
      completedToday: false,
      relapsedToday: false,
    };
  }

  async updateHabit(id: number, userId: number, data: UpdateHabitDTO): Promise<boolean> {
    return habitRepository.update(id, userId, data.title, data.description);
  }

  async deleteHabit(id: number, userId: number): Promise<boolean> {
    return habitRepository.delete(id, userId);
  }

  async completeHabit(habitId: number, userId: number, date?: string): Promise<{ date: string }> {
    const habit = await habitRepository.findById(habitId, userId);
    if (!habit) {
      throw new Error("HABIT_NOT_FOUND");
    }

    const logDate = date || toDateString(new Date());
    await habitLogRepository.upsertLog(habitId, userId, logDate, "completed");

    return { date: logDate };
  }

  async relapseHabit(habitId: number, userId: number, date?: string, notes?: string): Promise<{ date: string }> {
    const habit = await habitRepository.findById(habitId, userId);
    if (!habit) {
      throw new Error("HABIT_NOT_FOUND");
    }

    const logDate = date || toDateString(new Date());
    await habitLogRepository.upsertLog(habitId, userId, logDate, "relapse", notes);

    return { date: logDate };
  }
}

export const habitService = new HabitService();
