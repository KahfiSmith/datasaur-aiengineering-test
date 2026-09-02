import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { AlertTriangle, X } from "lucide-react";
import type { Habit } from "@/types/api";

interface RelapseModalProps {
  isOpen: boolean;
  habit: Habit | null;
  onClose: () => void;
  onConfirm: (habitId: number, notes?: string) => Promise<void>;
}

export function RelapseModal({ isOpen, habit, onClose, onConfirm }: RelapseModalProps) {
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !habit) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onConfirm(habit.id, notes.trim() || undefined);
      setNotes("");
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-md p-6 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-red-600 dark:text-red-400 mb-2">
          <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold">Record a Relapse</h2>
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
          Logging a relapse for <span className="font-semibold text-zinc-900 dark:text-zinc-100">"{habit.title}"</span> will reset your clean streak to 0 today. Every slip is an opportunity to learn and rebuild.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1" htmlFor="relapseNotes">
              Reflection / Trigger Note (Optional)
            </label>
            <textarea
              id="relapseNotes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What triggered the slip? How can you avoid it next time?"
              className="w-full px-3 py-2 border rounded-lg bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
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
              className="text-xs bg-red-600 hover:bg-red-700 text-white font-medium"
            >
              {isSubmitting ? <Loader size="sm" /> : "Confirm Relapse"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
