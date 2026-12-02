import { describe, expect, it } from 'vitest';
import { addDays, computeStreak, daysBetween, isDue, localDay, recordDay } from './dates';

describe('datas locais', () => {
  it('formata o dia local sem depender de UTC', () => {
    expect(localDay(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('soma dias atravessando mês e ano', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('conta intervalo em dias', () => {
    expect(daysBetween('2026-03-01', '2026-03-08')).toBe(7);
  });

  it('considera vencido o que é de hoje ou antes', () => {
    expect(isDue('2026-03-01', '2026-03-02')).toBe(true);
    expect(isDue('2026-03-03', '2026-03-02')).toBe(false);
    expect(isDue(undefined, '2026-03-02')).toBe(false);
  });
});

describe('sequência de dias', () => {
  it('conta dias consecutivos até hoje', () => {
    const days = ['2026-03-01', '2026-03-02', '2026-03-03'];
    expect(computeStreak(days, '2026-03-03')).toBe(3);
  });

  it('mantém a sequência se o último dia foi ontem', () => {
    expect(computeStreak(['2026-03-01', '2026-03-02'], '2026-03-03')).toBe(2);
  });

  it('zera quando o intervalo é maior que um dia', () => {
    expect(computeStreak(['2026-03-01'], '2026-03-03')).toBe(0);
  });

  it('não duplica o registro do mesmo dia', () => {
    expect(recordDay(['2026-03-01'], '2026-03-01')).toEqual(['2026-03-01']);
  });
});
