import { useState } from "react";
import { Header } from "@/components/features/header";
import { HabitCardBuild } from "@/components/features/habits/habit-card-build";
import { HabitCardBreak } from "@/components/features/habits/habit-card-break";
import { HabitModal } from "@/components/features/habits/habit-modal";
import { RelapseModal } from "@/components/features/habits/relapse-modal";
import { GoalCard } from "@/components/features/goals/goal-card";
import { GoalModal } from "@/components/features/goals/goal-modal";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { useHabits } from "@/hooks/use-habits";
import { useGoals } from "@/hooks/use-goals";
import { Plus, Flame, Shield, Sparkles, Target, Award } from "lucide-react";
import type { Habit, HabitType, Goal, CreateGoalInput, UpdateGoalInput } from "@/types/api";

export default function HomePage() {
  const {
    habits,
    isLoading: isHabitsLoading,
    createHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
    relapseHabit,
  } = useHabits();

  const {
    goals,
    isLoading: isGoalsLoading,
    createGoal,
    updateGoal,
    deleteGoal,
  } = useGoals();

  const [activeTab, setActiveTab] = useState<"all" | "build" | "break" | "goals">("all");
  const [isHabitModalOpen, setIsHabitModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [relapsingHabit, setRelapsingHabit] = useState<Habit | null>(null);

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [preselectedHabitId, setPreselectedHabitId] = useState<number | undefined>(undefined);

  const buildHabits = habits.filter((h) => h.type === "build");
  const breakHabits = habits.filter((h) => h.type === "break");
  const achievedGoalsCount = goals.filter(
    (g) => (g.current_streak ?? 0) >= g.target_streak || g.status === "achieved"
  ).length;

  const displayedHabits =
    activeTab === "build"
      ? buildHabits
      : activeTab === "break"
      ? breakHabits
      : habits;

  const handleOpenCreateHabit = (type?: HabitType) => {
    setEditingHabit(null);
    if (type) setActiveTab(type);
    setIsHabitModalOpen(true);
  };

  const handleOpenEditHabit = (habit: Habit) => {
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

  const handleDeleteHabit = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      await deleteHabit(id);
    }
  };

  const handleOpenCreateGoal = (habitId?: number) => {
    if (habits.length === 0) {
      alert("Please create at least one habit first before setting a goal.");
      return;
    }
    setEditingGoal(null);
    setPreselectedHabitId(habitId);
    setIsGoalModalOpen(true);
  };

  const handleOpenEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setPreselectedHabitId(goal.habit_id);
    setIsGoalModalOpen(true);
  };

  const handleSubmitGoal = async (data: CreateGoalInput | ({ id: number } & UpdateGoalInput)) => {
    if ("id" in data) {
      const { id, ...updateData } = data;
      await updateGoal({ id, ...updateData });
    } else {
      await createGoal(data);
    }
  };

  const handleDeleteGoal = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this goal?")) {
      await deleteGoal(id);
    }
  };

  const isLoading = isHabitsLoading || isGoalsLoading;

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
              Build routines with daily streaks, break vices, and track milestone goals
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenCreateGoal()}
              className="text-xs font-semibold border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all text-zinc-700 dark:text-zinc-200"
            >
              <Target className="w-4 h-4 text-indigo-500" />
              <span>Set Goal</span>
            </Button>

            <Button
              type="button"
              onClick={() => handleOpenCreateHabit("build")}
              className="text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white shadow-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>New Habit</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          <button
            type="button"
            onClick={() => setActiveTab("build")}
            className="text-left bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-amber-500/50 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs transition-all cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
              <Flame className="w-5 h-5 fill-amber-500" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium truncate">Build Habits</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{buildHabits.length}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("break")}
            className="text-left bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs transition-all cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium truncate">Break Vices</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{breakHabits.length}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("goals")}
            className="text-left bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-indigo-500/50 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs transition-all cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium truncate">Active Goals</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{goals.length}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("goals")}
            className="text-left bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-teal-500/50 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs transition-all cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium truncate">Achieved</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{achievedGoalsCount}</p>
            </div>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "all"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            }`}
          >
            All Habits ({habits.length})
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

          <button
            type="button"
            onClick={() => setActiveTab("goals")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "goals"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Goals & Milestones ({goals.length})</span>
          </button>
        </div>

        {isLoading ? (
          <div className="py-24 flex justify-center">
            <Loader size="lg" label="Loading dashboard data..." />
          </div>
        ) : activeTab === "goals" ? (
          goals.length === 0 ? (
            <div className="text-center py-16 px-4 bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 mx-auto flex items-center justify-center mb-3">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-base">No goals created yet</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mt-1 mb-5">
                Set a milestone streak target for your habits (e.g. 21 days or 30 days clean) to stay motivated.
              </p>
              <Button
                type="button"
                onClick={() => handleOpenCreateGoal()}
                className="text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                <span>Set First Goal</span>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {goals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  onEdit={handleOpenEditGoal}
                  onDelete={handleDeleteGoal}
                />
              ))}
            </div>
          )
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
              onClick={() => handleOpenCreateHabit(activeTab === "break" ? "break" : "build")}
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
                  onEdit={handleOpenEditHabit}
                  onDelete={handleDeleteHabit}
                  onSetGoal={(h) => handleOpenCreateGoal(h.id)}
                />
              ) : (
                <HabitCardBreak
                  key={habit.id}
                  habit={habit}
                  onOpenRelapse={(h) => setRelapsingHabit(h)}
                  onEdit={handleOpenEditHabit}
                  onDelete={handleDeleteHabit}
                  onSetGoal={(h) => handleOpenCreateGoal(h.id)}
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

      <GoalModal
        isOpen={isGoalModalOpen}
        goalToEdit={editingGoal}
        preselectedHabitId={preselectedHabitId}
        habits={habits}
        onClose={() => {
          setIsGoalModalOpen(false);
          setEditingGoal(null);
          setPreselectedHabitId(undefined);
        }}
        onSubmit={handleSubmitGoal}
      />
    </div>
  );
}
