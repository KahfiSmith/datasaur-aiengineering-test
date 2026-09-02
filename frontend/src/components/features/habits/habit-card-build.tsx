import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { Check, Flame, MoreVertical, Trash2, Edit3, Calendar, Target } from "lucide-react";
import type { Habit } from "@/types/api";

interface HabitCardBuildProps {
  habit: Habit;
  onComplete: (id: number) => Promise<void>;
  onEdit: (habit: Habit) => void;
  onDelete: (id: number) => Promise<void>;
  onSetGoal?: (habit: Habit) => void;
}

export function HabitCardBuild({ habit, onComplete, onEdit, onDelete, onSetGoal }: HabitCardBuildProps) {
  const [isCompleting, setIsCompleting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleCheck = async () => {
    if (habit.completedToday || isCompleting) return;
    setIsCompleting(true);
    try {
      await onComplete(habit.id);
    } finally {
      setIsCompleting(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(habit.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const rate = habit.weeklyCompletionRate ?? 0;
  const missed = habit.daysMissedThisWeek ?? 0;

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full relative">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{habit.currentStreak} {habit.currentStreak === 1 ? "day streak" : "days streak"}</span>
          </span>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-1 w-32 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg py-1 z-20 text-xs">
                {onSetGoal && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowMenu(false);
                      onSetGoal(habit);
                    }}
                    className="w-full px-3 py-1.5 text-left flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-700/50"
                  >
                    <Target className="w-3.5 h-3.5" />
                    <span>Set Goal</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                    onEdit(habit);
                  }}
                  className="w-full px-3 py-1.5 text-left flex items-center gap-2 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700/50"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => {
                    setShowMenu(false);
                    handleDelete();
                  }}
                  className="w-full px-3 py-1.5 text-left flex items-center gap-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <h3 className="font-semibold text-base text-zinc-900 dark:text-zinc-100 leading-snug">
          {habit.title}
        </h3>

        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 min-h-[1.5rem]">
          {habit.description || <span className="italic opacity-40">No description provided</span>}
        </p>

        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              Weekly Completion
            </span>
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              {rate}% ({missed} {missed === 1 ? "day missed" : "days missed"})
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-300"
              style={{ width: `${rate}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
        <Button
          type="button"
          onClick={handleCheck}
          disabled={habit.completedToday || isCompleting}
          className={`w-full py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2 ${
            habit.completedToday
              ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 cursor-default"
              : "bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 shadow-xs"
          }`}
        >
          {isCompleting ? (
            <Loader size="sm" />
          ) : habit.completedToday ? (
            <>
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Completed Today</span>
            </>
          ) : (
            <>
              <Check className="w-4 h-4" />
              <span>Check off for Today</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
