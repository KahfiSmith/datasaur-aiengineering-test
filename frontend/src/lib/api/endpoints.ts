export const apiEndpoints = {
  appStatus: "/api/status",
  auth: {
    register: "/api/auth/register",
    login: "/api/auth/login",
    me: "/api/auth/me",
  },
  habits: {
    list: "/api/habits",
    create: "/api/habits",
    update: (id: number) => `/api/habits/${id}`,
    delete: (id: number) => `/api/habits/${id}`,
    complete: (id: number) => `/api/habits/${id}/complete`,
    relapse: (id: number) => `/api/habits/${id}/relapse`,
  },
  goals: {
    list: "/api/goals",
    create: "/api/goals",
    update: (id: number) => `/api/goals/${id}`,
    delete: (id: number) => `/api/goals/${id}`,
  },
} as const;
