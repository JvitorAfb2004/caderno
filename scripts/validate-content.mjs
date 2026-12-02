import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const dir = 'src/content';
const required = [
  'order',
  'slug',
  'title',
  'summary',
  'opening',
  'idea',
  'analogy',
  'analogyLimit',
  'example',
  'counterExample',
  'commonMistake',
  'realCase',
  'connections',
  'glossary',
  'check',
];

const files = (await readdir(dir)).filter((file) => /^\d{2}-.*\.json$/.test(file));
const byCategory = new Map();
const slugs = new Set();
let topicCount = 0;
let problems = 0;

for (const file of files.sort()) {
  const data = JSON.parse(await readFile(join(dir, file), 'utf8'));
  const key = data.category.slug;
  if (!byCategory.has(key)) byCategory.set(key, { ...data.category, orders: new Set() });

  const category = byCategory.get(key);
  if (category.number !== data.category.number) {
    console.log(`! ${file}: número de categoria divergente`);
    problems += 1;
  }

  for (const topic of data.topics) {
    topicCount += 1;
    const words = [
      topic.summary,
      topic.opening,
      topic.idea,
      topic.analogy,
      topic.analogyLimit,
      topic.example,
      topic.counterExample,
      topic.commonMistake,
      topic.realCase,
      topic.connections,
    ]
      .join(' ')
      .split(/\s+/).length;

    if (words < 450 || words > 900) {
      console.log(`! ${file} · ${topic.slug}: ${words} palavras`);
      problems += 1;
    }
    for (const field of required) {
      if (topic[field] === undefined || topic[field] === '') {
        console.log(`! ${file} · ${topic.slug}: campo ausente ${field}`);
        problems += 1;
      }
    }
    if (slugs.has(topic.slug)) {
      console.log(`! slug duplicado: ${topic.slug}`);
      problems += 1;
    }
    slugs.add(topic.slug);
    if (category.orders.has(topic.order)) {
      console.log(`! order duplicada em ${key}: ${topic.order}`);
      problems += 1;
    }
    category.orders.add(topic.order);
    if (Array.isArray(topic.check) && topic.check.length < 2) {
      console.log(`! ${topic.slug}: menos de 2 perguntas`);
      problems += 1;
    }
  }
}

console.log(`\n${files.length} arquivos · ${topicCount} tópicos · ${problems} problemas`);
for (const [slug, category] of byCategory) {
  console.log(`  ${category.number} ${slug}: ${category.orders.size} tópicos`);
}

if (problems > 0) process.exitCode = 1;
