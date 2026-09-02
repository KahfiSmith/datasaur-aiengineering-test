import { goalRepository } from "@/repositories/goal.repository.js";
import { habitRepository } from "@/repositories/habit.repository.js";
import { habitLogRepository } from "@/repositories/habit-log.repository.js";
import { calculateBuildStats, calculateBreakStats } from "@/utils/streak.calculator.js";
import type { CreateGoalDTO, GoalWithHabit, UpdateGoalDTO } from "@/types/index.js";

export class GoalService {
  async getUserGoals(userId: number): Promise<GoalWithHabit[]> {
    const goals = await goalRepository.findByUserId(userId);
    const logs = await habitLogRepository.findByUserId(userId);

    return goals.map((goal) => {
      const habitLogs = logs
        .filter((l) => l.habit_id === goal.habit_id)
        .map((l) => ({ date: l.date, status: l.status }));

      let currentStreak = 0;
      if (goal.habit_type === "build") {
        const stats = calculateBuildStats(habitLogs);
        currentStreak = stats.currentStreak;
      } else {
        const stats = calculateBreakStats(habitLogs, goal.created_at);
        currentStreak = stats.cleanStreak;
      }

      return {
        ...goal,
        current_streak: currentStreak,
      };
    });
  }

  async createGoal(userId: number, data: CreateGoalDTO): Promise<GoalWithHabit> {
    const habit = await habitRepository.findById(data.habitId, userId);
    if (!habit) {
      throw new Error("HABIT_NOT_FOUND");
    }

    const goal = await goalRepository.create(
      userId,
      data.habitId,
      data.title,
      data.targetStreak || 7,
      data.endDate
    );

    return {
      ...goal,
      habit_title: habit.title,
      habit_type: habit.type,
      current_streak: 0,
    };
  }

  async updateGoal(id: number, userId: number, data: UpdateGoalDTO): Promise<boolean> {
    return goalRepository.update(id, userId, data);
  }

  async deleteGoal(id: number, userId: number): Promise<boolean> {
    return goalRepository.delete(id, userId);
  }
}

export const goalService = new GoalService();
