import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import type { Habit, CreateHabitInput, UpdateHabitInput } from "@/types";

const HABITS_QUERY_KEY = ["habits"];

export function useHabits() {
  const queryClient = useQueryClient();

  const habitsQuery = useQuery({
    queryKey: HABITS_QUERY_KEY,
    queryFn: () => apiClient<Habit[]>(API_ENDPOINTS.HABITS.LIST),
  });

  const createMutation = useMutation({
    mutationFn: (input: CreateHabitInput) =>
      apiClient<Habit>(API_ENDPOINTS.HABITS.CREATE, {
        method: "POST",
        body: input,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HABITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, ...input }: { id: number } & UpdateHabitInput) =>
      apiClient(API_ENDPOINTS.HABITS.UPDATE(id), {
        method: "PUT",
        body: input,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HABITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) =>
      apiClient(API_ENDPOINTS.HABITS.DELETE(id), {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HABITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });

  const completeMutation = useMutation({
    mutationFn: ({ id, date }: { id: number; date?: string }) =>
      apiClient(API_ENDPOINTS.HABITS.COMPLETE(id), {
        method: "POST",
        body: date ? { date } : {},
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HABITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });

  const relapseMutation = useMutation({
    mutationFn: ({ id, date, notes }: { id: number; date?: string; notes?: string }) =>
      apiClient(API_ENDPOINTS.HABITS.RELAPSE(id), {
        method: "POST",
        body: { date, notes },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HABITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });

  return {
    habits: habitsQuery.data ?? [],
    isLoading: habitsQuery.isLoading,
    error: habitsQuery.error,
    createHabit: createMutation.mutateAsync,
    updateHabit: updateMutation.mutateAsync,
    deleteHabit: deleteMutation.mutateAsync,
    completeHabit: completeMutation.mutateAsync,
    relapseHabit: relapseMutation.mutateAsync,
  };
}
