import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, AlertTriangle, MoreVertical, Trash2, Edit3, CheckCircle2, Target } from "lucide-react";
import type { Habit } from "@/types/api";

interface HabitCardBreakProps {
  habit: Habit;
  onOpenRelapse: (habit: Habit) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: number) => Promise<void>;
  onSetGoal?: (habit: Habit) => void;
}

export function HabitCardBreak({ habit, onOpenRelapse, onEdit, onDelete, onSetGoal }: HabitCardBreakProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(habit.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const cleanDays = habit.cleanStreak ?? 0;
  const isRelapsed = habit.relapsedToday;

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full relative">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          {isRelapsed ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Relapsed Today (0 days)</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40">
              <Shield className="w-3.5 h-3.5" />
              <span>Clean for {cleanDays} {cleanDays === 1 ? "day" : "days"}</span>
            </span>
          )}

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
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/60 p-2.5 text-xs">
            {isRelapsed ? (
              <p className="text-zinc-600 dark:text-zinc-400">
                Streak reset today. Keep your chin up — tomorrow begins Day 1!
              </p>
            ) : (
              <p className="text-zinc-600 dark:text-zinc-400">
                Streak grows automatically every day as you stay clean.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
        {isRelapsed ? (
          <Button
            type="button"
            disabled
            className="w-full py-2.5 rounded-xl text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700/60 cursor-default flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4 text-zinc-400" />
            <span>Relapse Logged Today</span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenRelapse(habit)}
            className="w-full py-2.5 rounded-xl text-xs font-medium border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-700 transition-all flex items-center justify-center gap-1.5"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>I Slipped (Log Relapse)</span>
          </Button>
        )}
      </div>
    </div>
  );
}
