import { Header } from "@/components/features/header";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold tracking-tight">Welcome to Habit Shaper</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Your habit tracking dashboard will appear here.
          </p>
        </div>
      </main>
    </div>
  );
}
