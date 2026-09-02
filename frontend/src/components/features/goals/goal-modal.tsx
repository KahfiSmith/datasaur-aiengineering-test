import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { X, Target, ChevronDown, Calendar } from "lucide-react";
import type { Goal, Habit, CreateGoalInput, UpdateGoalInput } from "@/types/api";

interface GoalModalProps {
  isOpen: boolean;
  goalToEdit?: Goal | null;
  preselectedHabitId?: number;
  habits: Habit[];
  onClose: () => void;
  onSubmit: (data: CreateGoalInput | ({ id: number } & UpdateGoalInput)) => Promise<void>;
}

function computeTargetDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + Math.max(1, days));
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function GoalForm({
  goalToEdit,
  preselectedHabitId,
  habits,
  onClose,
  onSubmit,
}: {
  goalToEdit?: Goal | null;
  preselectedHabitId?: number;
  habits: Habit[];
  onClose: () => void;
  onSubmit: (data: CreateGoalInput | ({ id: number } & UpdateGoalInput)) => Promise<void>;
}) {
  const defaultHabitId =
    goalToEdit?.habit_id ??
    preselectedHabitId ??
    (habits[0]?.id || 0);
  const [habitId, setHabitId] = useState<number>(defaultHabitId);
  const [title, setTitle] = useState(goalToEdit?.title ?? "");
  const [targetStreak, setTargetStreak] = useState<number>(goalToEdit?.target_streak ?? 21);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const computedEndDate = computeTargetDate(Number(targetStreak) || 21);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a goal title.");
      return;
    }
    if (!habitId && !goalToEdit) {
      setError("Please select a habit to link this goal to.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      if (goalToEdit) {
        await onSubmit({
          id: goalToEdit.id,
          title: title.trim(),
          targetStreak: Number(targetStreak),
          endDate: computedEndDate,
        });
      } else {
        await onSubmit({
          habitId: Number(habitId),
          title: title.trim(),
          targetStreak: Number(targetStreak),
          endDate: computedEndDate,
        });
      }
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save goal.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
          <Target className="w-4 h-4" />
        </div>
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          {goalToEdit ? "Edit Milestone Goal" : "Set a Streak Goal"}
        </h2>
      </div>

      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
        Link a milestone to a habit and push your streak to the next level.
      </p>

      {error && (
        <div className="mb-4 p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!goalToEdit && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1" htmlFor="goalHabit">
              Linked Habit
            </label>
            <div className="relative">
              <select
                id="goalHabit"
                value={habitId}
                onChange={(e) => setHabitId(Number(e.target.value))}
                className="w-full appearance-none pl-3.5 pr-10 py-2.5 border rounded-xl bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer"
              >
                {habits.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.title} ({h.type === "build" ? "Build Habit" : "Break Vice"})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-zinc-400 dark:text-zinc-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1" htmlFor="goalTitle">
            Goal Milestone Title
          </label>
          <input
            id="goalTitle"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. 30 Days Clean or 21-Day Streak"
            className="w-full px-3.5 py-2.5 border rounded-xl bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1" htmlFor="targetStreak">
            Target Streak (Days)
          </label>
          <input
            id="targetStreak"
            type="number"
            min={1}
            required
            value={targetStreak}
            onChange={(e) => setTargetStreak(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 border rounded-xl bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
          <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>
              Target Deadline: <strong className="text-zinc-800 dark:text-zinc-200">{computedEndDate}</strong> (automatically calculated)
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="text-xs"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="text-xs bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900"
          >
            {isSubmitting ? <Loader size="sm" /> : goalToEdit ? "Save Changes" : "Set Goal"}
          </Button>
        </div>
      </form>
    </>
  );
}

export function GoalModal({ isOpen, goalToEdit, preselectedHabitId, habits, onClose, onSubmit }: GoalModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-md p-6 shadow-xl relative">
        <GoalForm
          key={goalToEdit?.id ?? `new-${preselectedHabitId || "default"}`}
          goalToEdit={goalToEdit}
          preselectedHabitId={preselectedHabitId}
          habits={habits}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
}
