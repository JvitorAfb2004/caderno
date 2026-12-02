import { describe, expect, it } from 'vitest';
import { markStudied, nextInterval, nextReviewLabel, review } from './srs';

describe('agendamento de revisão', () => {
  it('marca como estudada e agenda para amanhã', () => {
    const progress = markStudied(undefined, '2026-05-10');
    expect(progress.dueAt).toBe('2026-05-11');
    expect(progress.interval).toBe(1);
    expect(progress.reviews).toBe(0);
  });

  it('preserva a data da primeira leitura', () => {
    const first = markStudied(undefined, '2026-05-10');
    const second = markStudied(first, '2026-05-20');
    expect(second.readAt).toBe('2026-05-10');
  });

  it('cresce o intervalo quando a lembrança é boa', () => {
    expect(nextInterval(1, 'good')).toBe(3);
    expect(nextInterval(10, 'good')).toBe(22);
    expect(nextInterval(10, 'easy')).toBe(30);
  });

  it('volta para um dia quando não lembra', () => {
    const progress = review(
      markStudied(undefined, '2026-05-10'),
      'again',
      '2026-05-20',
    );
    expect(progress.dueAt).toBe('2026-05-21');
    expect(progress.interval).toBe(1);
    expect(progress.reviews).toBe(0);
  });

  it('limita o intervalo máximo', () => {
    expect(nextInterval(170, 'easy')).toBeLessThanOrEqual(180);
  });

  it('descreve o próximo intervalo em linguagem natural', () => {
    expect(nextReviewLabel(1)).toBe('amanhã');
    expect(nextReviewLabel(7)).toBe('em 7 dias');
    expect(nextReviewLabel(60)).toBe('em 2 meses');
  });
});
