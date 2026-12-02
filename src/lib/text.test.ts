import { describe, expect, it } from 'vitest';
import { plural, readingMinutes, wordCount, paragraphs } from './text';

describe('texto', () => {
  it('separa parágrafos por linha em branco', () => {
    expect(paragraphs('um\n\n dois \n\n\n três ')).toEqual(['um', 'dois', 'três']);
  });

  it('conta palavras ignorando espaços extras', () => {
    expect(wordCount('  uma   frase  curta ')).toBe(3);
  });

  it('nunca retorna zero minutos', () => {
    expect(readingMinutes('curto')).toBe(1);
  });

  it('flexiona singular e plural', () => {
    expect(plural(1, 'lição', 'lições')).toBe('1 lição');
    expect(plural(4, 'lição', 'lições')).toBe('4 lições');
  });
});
