import { describe, expect, it } from 'vitest';
import { highlightParts, normalize, searchTopics } from './search';

describe('busca', () => {
  it('normaliza acentos, caixa e pontuação', () => {
    expect(normalize('  Inflação, Juros & Câmbio!  ')).toBe('inflacao juros cambio');
  });

  it('encontra pelo título mesmo sem acento', () => {
    const results = searchTopics('inflacao');
    expect(results[0]?.topic.slug).toBe('inflacao-e-deflacao');
  });

  it('encontra por termo do glossário', () => {
    const results = searchTopics('decoerencia');
    expect(results.some((hit) => hit.topic.slug === 'mecanica-quantica')).toBe(true);
  });

  it('exige que todos os termos apareçam', () => {
    expect(searchTopics('inflação biologia')).toHaveLength(0);
  });

  it('ignora buscas com menos de dois caracteres', () => {
    expect(searchTopics('a')).toHaveLength(0);
  });

  it('destaca a palavra com acento no texto original', () => {
    const parts = highlightParts('Memória e atenção', 'memoria');
    expect(parts.find((part) => part.hit)?.text).toBe('Memória');
  });
});
