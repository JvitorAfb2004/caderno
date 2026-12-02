import type { TopicProgress } from './storage';
import { addDays, localDay } from './dates';

export type ReviewResult = 'again' | 'good' | 'easy';

const MAX_INTERVAL = 180;

export function nextInterval(interval: number, result: ReviewResult): number {
  if (result === 'again') return 1;
  if (result === 'easy') return Math.min(Math.max(4, Math.round(interval * 3)), MAX_INTERVAL);
  return Math.min(Math.max(3, Math.round(interval * 2.2)), MAX_INTERVAL);
}

export function markStudied(
  previous: TopicProgress | undefined,
  today: string = localDay(),
): TopicProgress {
  return {
    status: 'done',
    readAt: previous?.readAt ?? today,
    lastSeenAt: today,
    dueAt: addDays(today, 1),
    interval: 1,
    reviews: previous?.reviews ?? 0,
  };
}

export function review(
  previous: TopicProgress | undefined,
  result: ReviewResult,
  today: string = localDay(),
): TopicProgress {
  if (!previous) return markStudied(undefined, today);

  const interval = nextInterval(previous.interval, result);
  return {
    ...previous,
    lastSeenAt: today,
    dueAt: addDays(today, interval),
    interval: result === 'again' ? 1 : interval,
    reviews: result === 'again' ? 0 : previous.reviews + 1,
  };
}

export function nextReviewLabel(days: number): string {
  if (days <= 1) return 'amanhã';
  if (days < 30) return `em ${days} dias`;
  const months = Math.round(days / 30);
  return months <= 1 ? 'em 1 mês' : `em ${months} meses`;
}
