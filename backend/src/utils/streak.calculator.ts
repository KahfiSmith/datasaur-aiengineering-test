export function toDateString(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function calculateBuildStats(logs: { date: string; status: string }[]) {
  const completedDates = new Set(
    logs.filter((l) => l.status === "completed").map((l) => l.date)
  );

  const today = new Date();
  const todayStr = toDateString(today);
  const completedToday = completedDates.has(todayStr);

  let streak = 0;
  const cursor = new Date(today);

  if (!completedDates.has(toDateString(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (completedDates.has(toDateString(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  let completedLast7Days = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (completedDates.has(toDateString(d))) {
      completedLast7Days++;
    }
  }

  const weeklyCompletionRate = Math.round((completedLast7Days / 7) * 100);
  const daysMissedThisWeek = 7 - completedLast7Days;

  return {
    currentStreak: streak,
    weeklyCompletionRate,
    daysMissedThisWeek,
    completedToday,
  };
}

export function calculateBreakStats(logs: { date: string; status: string }[], createdDateStr: string) {
  const relapses = logs
    .filter((l) => l.status === "relapse")
    .map((l) => new Date(l.date))
    .sort((a, b) => b.getTime() - a.getTime());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let referenceDate: Date;
  if (relapses.length > 0) {
    referenceDate = new Date(relapses[0]);
    referenceDate.setHours(0, 0, 0, 0);
  } else {
    referenceDate = new Date(createdDateStr);
    referenceDate.setHours(0, 0, 0, 0);
  }

  const diffTime = today.getTime() - referenceDate.getTime();
  const diffDays = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));

  const todayStr = toDateString(today);
  const relapsedToday = logs.some((l) => l.date === todayStr && l.status === "relapse");

  return {
    currentStreak: relapsedToday ? 0 : diffDays + 1,
    cleanStreak: relapsedToday ? 0 : diffDays + 1,
    relapsedToday,
  };
}
