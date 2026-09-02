import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import { apiEndpoints } from "@/lib/api/endpoints";
import type { Habit, CreateHabitInput, UpdateHabitInput } from "@/types/api";

const HABITS_QUERY_KEY = ["habits"];

export function useHabits() {
  const queryClient = useQueryClient();

  const habitsQuery = useQuery({
    queryKey: HABITS_QUERY_KEY,
    queryFn: () => apiClient<Habit[]>(apiEndpoints.habits.list),
  });

  const createMutation = useMutation({
    mutationFn: (input: CreateHabitInput) =>
      apiClient<Habit>(apiEndpoints.habits.create, {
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
      apiClient(apiEndpoints.habits.update(id), {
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
      apiClient(apiEndpoints.habits.delete(id), {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HABITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });

  const completeMutation = useMutation({
    mutationFn: ({ id, date }: { id: number; date?: string }) =>
      apiClient(apiEndpoints.habits.complete(id), {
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
      apiClient(apiEndpoints.habits.relapse(id), {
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
    isError: habitsQuery.isError,
    error: habitsQuery.error,
    createHabit: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    updateHabit: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    deleteHabit: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    completeHabit: completeMutation.mutateAsync,
    isCompleting: completeMutation.isPending,
    relapseHabit: relapseMutation.mutateAsync,
    isRelapsing: relapseMutation.isPending,
  };
}
