export function localDay(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(day: string, amount: number): string {
  const [year, month, date] = day.split('-').map(Number);
  const value = new Date(year, month - 1, date);
  value.setDate(value.getDate() + amount);
  return localDay(value);
}

export function daysBetween(from: string, to: string): number {
  const start = Date.parse(`${from}T00:00:00`);
  const end = Date.parse(`${to}T00:00:00`);
  return Math.round((end - start) / 86_400_000);
}

export function isDue(day: string | undefined, today: string = localDay()): boolean {
  return Boolean(day) && day! <= today;
}

export function computeStreak(days: string[], today: string = localDay()): number {
  const unique = new Set(days);
  if (unique.size === 0) return 0;

  let cursor = unique.has(today) ? today : addDays(today, -1);
  if (!unique.has(cursor)) return 0;

  let streak = 0;
  while (unique.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function recordDay(days: string[], today: string = localDay()): string[] {
  if (days.includes(today)) return days;
  return [...days, today].slice(-400);
}

export function formatDay(day: string): string {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });
}
