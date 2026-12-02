export type GlossaryEntry = {
  term: string;
  definition: string;
};

export type CheckQuestion = {
  question: string;
  answer: string;
};

export type Topic = {
  order: number;
  slug: string;
  title: string;
  summary: string;
  opening: string;
  idea: string;
  analogy: string;
  analogyLimit: string;
  example: string;
  counterExample: string;
  commonMistake: string;
  realCase: string;
  connections: string;
  glossary: GlossaryEntry[];
  check: CheckQuestion[];
};

export type Category = {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  topics: Topic[];
};

export type ContentFile = {
  category: Omit<Category, 'topics'>;
  topics: Topic[];
};

export type TopicRef = Topic & {
  categorySlug: string;
  categoryTitle: string;
  categoryNumber: string;
};
