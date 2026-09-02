import { useState } from "react";
import { Header } from "@/components/features/header";
import { HabitCardBuild } from "@/components/features/habits/habit-card-build";
import { HabitCardBreak } from "@/components/features/habits/habit-card-break";
import { HabitModal } from "@/components/features/habits/habit-modal";
import { RelapseModal } from "@/components/features/habits/relapse-modal";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { useHabits } from "@/hooks/use-habits";
import { Plus, Flame, Shield, Sparkles, Activity } from "lucide-react";
import type { Habit, HabitType } from "@/types/api";

export default function HomePage() {
  const {
    habits,
    isLoading,
    createHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
    relapseHabit,
  } = useHabits();

  const [activeTab, setActiveTab] = useState<"all" | "build" | "break">("all");
  const [isHabitModalOpen, setIsHabitModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [relapsingHabit, setRelapsingHabit] = useState<Habit | null>(null);

  const buildHabits = habits.filter((h) => h.type === "build");
  const breakHabits = habits.filter((h) => h.type === "break");

  const displayedHabits =
    activeTab === "build"
      ? buildHabits
      : activeTab === "break"
      ? breakHabits
      : habits;

  const handleOpenCreate = (type?: HabitType) => {
    setEditingHabit(null);
    if (type) setActiveTab(type);
    setIsHabitModalOpen(true);
  };

  const handleOpenEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsHabitModalOpen(true);
  };

  const handleSubmitHabit = async (data: { title: string; type: HabitType; description?: string }) => {
    if (editingHabit) {
      await updateHabit({
        id: editingHabit.id,
        title: data.title,
        description: data.description,
      });
    } else {
      await createHabit(data);
    }
  };

  const handleComplete = async (id: number) => {
    await completeHabit({ id });
  };

  const handleConfirmRelapse = async (id: number, notes?: string) => {
    await relapseHabit({ id, notes });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      await deleteHabit(id);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-20">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Dashboard
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
              Build routines with daily streaks & break vices with clean streaks
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              onClick={() => handleOpenCreate("build")}
              className="text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white shadow-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>New Habit</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Total Habits</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{habits.length}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Flame className="w-5 h-5 fill-amber-500" />
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Build Habits</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{buildHabits.length}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Break Vices</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{breakHabits.length}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "all"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            }`}
          >
            All ({habits.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("build")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "build"
                ? "bg-amber-500 text-white shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Build Routines ({buildHabits.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("break")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "break"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Break Vices ({breakHabits.length})</span>
          </button>
        </div>

        {isLoading ? (
          <div className="py-24 flex justify-center">
            <Loader size="lg" label="Loading habits..." />
          </div>
        ) : displayedHabits.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-800 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 mx-auto flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-base">No habits in this tab</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mt-1 mb-5">
              {activeTab === "build"
                ? "You haven't added any build habits yet. Start small with a 5-minute daily habit."
                : activeTab === "break"
                ? "No vices recorded yet. Add an unwanted habit you want to stay clean from."
                : "Create your first habit to begin building streaks and shaping your lifestyle."}
            </p>
            <Button
              type="button"
              onClick={() => handleOpenCreate(activeTab === "break" ? "break" : "build")}
              className="text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 px-4 py-2 rounded-xl"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              <span>Create New Habit</span>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {displayedHabits.map((habit) =>
              habit.type === "build" ? (
                <HabitCardBuild
                  key={habit.id}
                  habit={habit}
                  onComplete={handleComplete}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              ) : (
                <HabitCardBreak
                  key={habit.id}
                  habit={habit}
                  onOpenRelapse={(h) => setRelapsingHabit(h)}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              )
            )}
          </div>
        )}
      </main>

      <HabitModal
        isOpen={isHabitModalOpen}
        habitToEdit={editingHabit}
        defaultType={activeTab === "break" ? "break" : "build"}
        onClose={() => {
          setIsHabitModalOpen(false);
          setEditingHabit(null);
        }}
        onSubmit={handleSubmitHabit}
      />

      <RelapseModal
        isOpen={!!relapsingHabit}
        habit={relapsingHabit}
        onClose={() => setRelapsingHabit(null)}
        onConfirm={handleConfirmRelapse}
      />
    </div>
  );
}
