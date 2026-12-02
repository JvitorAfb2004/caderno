import { describe, expect, it } from 'vitest';
import { STORAGE_KEY, emptyState, loadState, saveState } from './storage';

function fakeStorage(value: string | null) {
  return {
    getItem: () => value,
  };
}

describe('armazenamento local', () => {
  it('devolve estado vazio quando não há nada salvo', () => {
    expect(loadState(fakeStorage(null))).toEqual(emptyState);
  });

  it('devolve estado vazio quando o JSON está corrompido', () => {
    expect(loadState(fakeStorage('{quebrado'))).toEqual(emptyState);
  });

  it('carrega um estado válido', () => {
    const state = { ...emptyState, days: ['2026-01-01'], notes: { a: 'nota' } };
    expect(loadState(fakeStorage(JSON.stringify(state))).days).toEqual(['2026-01-01']);
  });

  it('ignora versões antigas', () => {
    const raw = JSON.stringify({ version: 99, topics: {}, notes: {}, days: [] });
    expect(loadState(fakeStorage(raw))).toEqual(emptyState);
  });

  it('grava no armazenamento', () => {
    let saved = '';
    saveState({ ...emptyState, days: ['2026-01-01'] }, { setItem: (key, value) => {
      expect(key).toBe(STORAGE_KEY);
      saved = value;
    } });
    expect(JSON.parse(saved).days).toEqual(['2026-01-01']);
  });
});
