export type TopicStatus = 'done';

export type TopicProgress = {
  status: TopicStatus;
  readAt: string;
  lastSeenAt: string;
  dueAt: string;
  interval: number;
  reviews: number;
};

export type AppState = {
  version: 1;
  topics: Record<string, TopicProgress>;
  notes: Record<string, string>;
  days: string[];
  lastTopic?: string;
  lastVisitedAt?: string;
};

export const STORAGE_KEY = 'caderno:state:v1';

export const emptyState: AppState = {
  version: 1,
  topics: {},
  notes: {},
  days: [],
};

export function loadState(storage: Pick<Storage, 'getItem'> = localStorage): AppState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (parsed.version !== 1) return emptyState;

    return {
      version: 1,
      topics: parsed.topics ?? {},
      notes: parsed.notes ?? {},
      days: Array.isArray(parsed.days) ? parsed.days : [],
      lastTopic: parsed.lastTopic,
      lastVisitedAt: parsed.lastVisitedAt,
    };
  } catch {
    return emptyState;
  }
}

export function saveState(state: AppState, storage: Pick<Storage, 'setItem'> = localStorage): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked (private mode). Losing progress must not break reading.
  }
}
