import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AppState } from './storage';
import { emptyState, loadState, saveState } from './storage';
import { computeStreak, localDay, recordDay } from './dates';
import { markStudied as scheduleStudy, review as scheduleReview, type ReviewResult } from './srs';

type ProgressValue = {
  state: AppState;
  today: string;
  doneCount: number;
  dueCount: number;
  streak: number;
  isStudied: (slug: string) => boolean;
  markStudied: (slug: string) => void;
  review: (slug: string, result: ReviewResult) => void;
  setNote: (slug: string, value: string) => void;
  setLastTopic: (slug: string) => void;
  importState: (raw: string) => { ok: boolean; error?: string };
  reset: () => void;
};

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const today = localDay();

  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo<ProgressValue>(() => {
    const doneCount = Object.keys(state.topics).length;
    const dueCount = Object.values(state.topics).filter((item) => item.dueAt <= today).length;

    return {
      state,
      today,
      doneCount,
      dueCount,
      streak: computeStreak(state.days, today),
      isStudied: (slug) => Boolean(state.topics[slug]),
      markStudied: (slug) =>
        setState((current) => ({
          ...current,
          topics: { ...current.topics, [slug]: scheduleStudy(current.topics[slug], today) },
          days: recordDay(current.days, today),
          lastTopic: slug,
          lastVisitedAt: new Date().toISOString(),
        })),
      review: (slug, result) =>
        setState((current) => ({
          ...current,
          topics: { ...current.topics, [slug]: scheduleReview(current.topics[slug], result, today) },
          days: recordDay(current.days, today),
          lastTopic: slug,
          lastVisitedAt: new Date().toISOString(),
        })),
      setNote: (slug, value) =>
        setState((current) => ({ ...current, notes: { ...current.notes, [slug]: value } })),
      setLastTopic: (slug) =>
        setState((current) =>
          current.lastTopic === slug ? current : { ...current, lastTopic: slug },
        ),
      importState: (raw) => {
        try {
          const parsed = JSON.parse(raw) as Partial<AppState>;
          if (parsed.version !== 1 || typeof parsed.topics !== 'object') {
            return { ok: false, error: 'Arquivo não parece ser um backup do Caderno.' };
          }
          setState({
            version: 1,
            topics: parsed.topics ?? {},
            notes: parsed.notes ?? {},
            days: Array.isArray(parsed.days) ? parsed.days : [],
            lastTopic: parsed.lastTopic,
            lastVisitedAt: parsed.lastVisitedAt,
          });
          return { ok: true };
        } catch {
          return { ok: false, error: 'JSON inválido. Verifique o arquivo e tente de novo.' };
        }
      },
      reset: () => setState(emptyState),
    };
  }, [state, today]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress precisa estar dentro de ProgressProvider');
  return value;
}
