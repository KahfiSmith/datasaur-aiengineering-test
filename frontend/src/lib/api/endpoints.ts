export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    ME: "/api/auth/me",
  },
  HABITS: {
    LIST: "/api/habits",
    CREATE: "/api/habits",
    UPDATE: (id: number) => `/api/habits/${id}`,
    DELETE: (id: number) => `/api/habits/${id}`,
    COMPLETE: (id: number) => `/api/habits/${id}/complete`,
    RELAPSE: (id: number) => `/api/habits/${id}/relapse`,
  },
  GOALS: {
    LIST: "/api/goals",
    CREATE: "/api/goals",
    UPDATE: (id: number) => `/api/goals/${id}`,
    DELETE: (id: number) => `/api/goals/${id}`,
  },
} as const;
