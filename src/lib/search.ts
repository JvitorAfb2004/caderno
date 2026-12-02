import type { TopicRef } from '../types';
import { topics as allTopics } from '../content';

export type SearchHit = {
  topic: TopicRef;
  score: number;
  snippet: string;
};

export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

type IndexedTopic = {
  topic: TopicRef;
  title: string;
  summary: string;
  full: string;
};

function buildIndex(topic: TopicRef): IndexedTopic {
  const title = normalize(topic.title);
  const summary = normalize(topic.summary);
  const glossary = topic.glossary.map((entry) => `${entry.term} ${entry.definition}`).join(' ');
  const body = [
    topic.opening,
    topic.idea,
    topic.analogy,
    topic.example,
    topic.counterExample,
    topic.commonMistake,
    topic.realCase,
    topic.connections,
    glossary,
  ].join(' ');

  return {
    topic,
    title,
    summary,
    full: normalize(`${topic.title} ${topic.summary} ${body} ${topic.categoryTitle}`),
  };
}

let index: IndexedTopic[] | null = null;

function getIndex(): IndexedTopic[] {
  if (!index) index = allTopics.map(buildIndex);
  return index;
}

function scoreTopic(entry: IndexedTopic, tokens: string[], phrase: string): number | null {
  for (const token of tokens) {
    if (!entry.full.includes(token)) return null;
  }

  let score = 0;
  for (const token of tokens) {
    if (entry.title.includes(token)) score += 12;
    if (entry.summary.includes(token)) score += 7;
    if (entry.full.includes(token)) score += 2;
  }
  if (phrase && entry.title.includes(phrase)) score += 40;
  if (phrase && entry.summary.includes(phrase)) score += 18;
  return score;
}

export function searchTopics(query: string, limit = 24): SearchHit[] {
  const normalized = normalize(query);
  if (normalized.length < 2) return [];

  const tokens = normalized.split(' ').filter((token) => token.length > 1);
  if (tokens.length === 0) return [];

  const hits: SearchHit[] = [];
  for (const entry of getIndex()) {
    const score = scoreTopic(entry, tokens, normalized);
    if (score === null) continue;
    hits.push({ topic: entry.topic, score, snippet: entry.topic.summary });
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function highlightParts(text: string, query: string): Array<{ text: string; hit: boolean }> {
  const tokens = new Set(normalize(query).split(' ').filter(Boolean));
  if (tokens.size === 0) return [{ text, hit: false }];

  return text
    .split(/([^\p{L}\p{N}]+)/u)
    .filter(Boolean)
    .map((part) => ({ text: part, hit: tokens.has(normalize(part)) }));
}
