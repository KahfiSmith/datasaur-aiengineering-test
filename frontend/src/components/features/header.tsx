import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Flame, LogOut, User as UserIcon } from "lucide-react";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-zinc-900 dark:text-zinc-100">
              Habit Shaper
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Build habits, break vices</p>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <UserIcon className="w-3.5 h-3.5 text-zinc-400" />
              <span>{user.email}</span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="text-xs border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
