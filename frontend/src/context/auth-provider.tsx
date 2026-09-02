import { useEffect, useState, type ReactNode } from "react";
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { AuthContext } from "@/context/auth-context-def";
import type { User, AuthResponse } from "@/types";

const TOKEN_KEY = "habit_shaper_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => {
    return typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await apiClient<{ user: User }>(API_ENDPOINTS.AUTH.ME);
        setUser(res.user);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();
  }, [token]);

  const login = async (email: string, password: string) => {
    const res = await apiClient<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, {
      method: "POST",
      body: { email, password },
    });

    localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const register = async (email: string, password: string) => {
    const res = await apiClient<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, {
      method: "POST",
      body: { email, password },
    });

    localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
