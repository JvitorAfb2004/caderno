import type { Category, ContentFile, TopicRef } from '../types';

const files = import.meta.glob<ContentFile>('./[0-9]*.json', {
  eager: true,
  import: 'default',
});

function mergeCategories(): Category[] {
  const bySlug = new Map<string, Category>();

  for (const file of Object.values(files)) {
    if (!file?.category || !Array.isArray(file.topics)) continue;

    const existing = bySlug.get(file.category.slug);
    if (existing) {
      existing.topics.push(...file.topics);
      continue;
    }

    bySlug.set(file.category.slug, { ...file.category, topics: [...file.topics] });
  }

  return [...bySlug.values()]
    .map((category) => ({
      ...category,
      topics: [...category.topics].sort((a, b) => a.order - b.order),
    }))
    .sort((a, b) => a.number.localeCompare(b.number));
}

export const categories: Category[] = mergeCategories();

export const topics: TopicRef[] = categories.flatMap((category) =>
  category.topics.map((topic) => ({
    ...topic,
    categorySlug: category.slug,
    categoryTitle: category.title,
    categoryNumber: category.number,
  })),
);

export const topicBySlug = new Map(topics.map((topic) => [topic.slug, topic]));

export const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

export function getTopic(categorySlug: string, topicSlug: string): TopicRef | undefined {
  const topic = topicBySlug.get(topicSlug);
  return topic?.categorySlug === categorySlug ? topic : undefined;
}

export function neighbours(topic: TopicRef): { previous?: TopicRef; next?: TopicRef } {
  const index = topics.findIndex((item) => item.slug === topic.slug);
  return {
    previous: index > 0 ? topics[index - 1] : undefined,
    next: index >= 0 && index < topics.length - 1 ? topics[index + 1] : undefined,
  };
}

export function sameCategoryNeighbours(topic: TopicRef): { previous?: TopicRef; next?: TopicRef } {
  const category = categoryBySlug.get(topic.categorySlug);
  if (!category) return {};

  const index = category.topics.findIndex((item) => item.slug === topic.slug);
  return {
    previous: index > 0 ? topicBySlug.get(category.topics[index - 1].slug) : undefined,
    next:
      index >= 0 && index < category.topics.length - 1
        ? topicBySlug.get(category.topics[index + 1].slug)
        : undefined,
  };
}
