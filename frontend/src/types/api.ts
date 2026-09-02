export type QueryValue = string | number | boolean | null | undefined;

export type ApiRequestBody = BodyInit | Record<string, unknown> | object | null;

export type ApiRequestOptions = Omit<RequestInit, "body"> & {
  baseUrl?: string;
  body?: ApiRequestBody;
  query?: Record<string, QueryValue>;
};

export type AppStatusResponse = {
  status: string;
  service?: string;
  framework?: string;
  timestamp?: string;
};

export interface User {
  id: number;
  email: string;
  created_at?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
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
  currentStreak: number;
  cleanStreak?: number;
  weeklyCompletionRate?: number;
  daysMissedThisWeek?: number;
  completedToday?: boolean;
  relapsedToday?: boolean;
}

export interface CreateHabitInput {
  title: string;
  type: HabitType;
  description?: string;
}

export interface UpdateHabitInput {
  title?: string;
  description?: string;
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
  habit_title: string;
  habit_type: HabitType;
  current_streak?: number;
}

export interface CreateGoalInput {
  habitId: number;
  title: string;
  targetStreak?: number;
  endDate?: string;
}

export interface UpdateGoalInput {
  title?: string;
  targetStreak?: number;
  endDate?: string;
  status?: GoalStatus;
}
