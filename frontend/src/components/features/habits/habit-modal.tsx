import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { X, Flame, Shield } from "lucide-react";
import type { Habit, HabitType } from "@/types/api";

interface HabitModalProps {
  isOpen: boolean;
  habitToEdit?: Habit | null;
  defaultType?: HabitType;
  onClose: () => void;
  onSubmit: (data: { title: string; type: HabitType; description?: string }) => Promise<void>;
}

function HabitForm({
  habitToEdit,
  defaultType,
  onClose,
  onSubmit,
}: {
  habitToEdit?: Habit | null;
  defaultType: HabitType;
  onClose: () => void;
  onSubmit: (data: { title: string; type: HabitType; description?: string }) => Promise<void>;
}) {
  const [title, setTitle] = useState(habitToEdit?.title ?? "");
  const [type, setType] = useState<HabitType>(habitToEdit?.type ?? defaultType);
  const [description, setDescription] = useState(habitToEdit?.description ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a habit title.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        title: title.trim(),
        type,
        description: description.trim() || undefined,
      });
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save habit.");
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

      <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
        {habitToEdit ? "Edit Habit" : "Create New Habit"}
      </h2>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
        {habitToEdit ? "Update your habit details below." : "Choose whether you want to build a routine or break a vice."}
      </p>

      {error && (
        <div className="mt-4 p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {!habitToEdit && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Habit Category
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType("build")}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  type === "build"
                    ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300"
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>Build Habit</span>
                </div>
                <span className="text-[11px] opacity-80">Daily check-offs & streaks</span>
              </button>

              <button
                type="button"
                onClick={() => setType("break")}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  type === "break"
                    ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300"
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  <span>Break Vice</span>
                </div>
                <span className="text-[11px] opacity-80">Clean streaks & relapse resets</span>
              </button>
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1" htmlFor="habitTitle">
            Habit Title
          </label>
          <input
            id="habitTitle"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={type === "build" ? "e.g. 15 Mins Morning Meditation" : "e.g. Stop Doomscrolling at Night"}
            className="w-full px-3 py-2 border rounded-lg bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1" htmlFor="habitDescription">
            Description / Notes (Optional)
          </label>
          <textarea
            id="habitDescription"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Why this habit matters to you..."
            className="w-full px-3 py-2 border rounded-lg bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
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
            {isSubmitting ? <Loader size="sm" /> : habitToEdit ? "Save Changes" : "Create Habit"}
          </Button>
        </div>
      </form>
    </>
  );
}

export function HabitModal({ isOpen, habitToEdit, defaultType = "build", onClose, onSubmit }: HabitModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-md p-6 shadow-xl relative">
        <HabitForm
          key={habitToEdit?.id ?? "new"}
          habitToEdit={habitToEdit}
          defaultType={defaultType}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
}
