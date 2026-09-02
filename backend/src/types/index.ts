export interface User {
  id: number;
  email: string;
  password_hash: string;
  created_at: string;
  updated_at: string;
}

export interface UserDTO {
  id: number;
  email: string;
  created_at?: string;
}

export interface AuthPayload {
  id: number;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: UserDTO;
}

export type HabitType = "build" | "break";

export interface Habit {
  id: number;
  user_id: number;
  title: string;
  type: HabitType;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface HabitWithStats extends Habit {
  currentStreak: number;
  cleanStreak?: number;
  weeklyCompletionRate?: number;
  daysMissedThisWeek?: number;
  completedToday?: boolean;
  relapsedToday?: boolean;
}

export interface CreateHabitDTO {
  title: string;
  type: HabitType;
  description?: string;
}

export interface UpdateHabitDTO {
  title?: string;
  description?: string;
}

export type HabitLogStatus = "completed" | "relapse";

export interface HabitLog {
  id: number;
  habit_id: number;
  user_id: number;
  date: string;
  status: HabitLogStatus;
  notes: string | null;
  created_at: string;
}

export type GoalStatus = "active" | "achieved" | "abandoned";

export interface Goal {
  id: number;
  user_id: number;
  habit_id: number;
  title: string;
  target_streak: number;
  end_date: string | null;
  status: GoalStatus;
  created_at: string;
  updated_at: string;
}

export interface GoalWithHabit extends Goal {
  habit_title: string;
  habit_type: HabitType;
  current_streak?: number;
}

export interface CreateGoalDTO {
  habitId: number;
  title: string;
  targetStreak?: number;
  endDate?: string;
}

export interface UpdateGoalDTO {
  title?: string;
  targetStreak?: number;
  endDate?: string;
  status?: GoalStatus;
}
