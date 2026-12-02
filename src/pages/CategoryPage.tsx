import { categories, categoryBySlug, topicBySlug } from '../content';
import { useProgress } from '../lib/progress';
import { readingMinutes } from '../lib/text';
import { topicPath } from '../lib/router';
import { Icon } from '../components/Icon';

export function CategoryPage({ slug }: { slug: string }) {
  const category = categoryBySlug.get(slug);
  const { state } = useProgress();

  if (!category) return <NotFound />;

  const done = category.topics.filter((topic) => state.topics[topic.slug]).length;
  const percent = category.topics.length === 0 ? 0 : Math.round((done / category.topics.length) * 100);
  const firstUnread = category.topics.find((topic) => !state.topics[topic.slug]);
  const target = firstUnread ?? category.topics[0];
  const targetRef = target ? topicBySlug.get(target.slug) : undefined;
  const index = categories.findIndex((item) => item.slug === category.slug);
  const next = categories[index + 1];

  return (
    <div className="category-page">
      <a className="back-link" href="#/">
        <Icon name="arrow-left" size={16} /> Todas as matérias
      </a>

      <header className="category-head">
        <div>
          <p className="eyebrow">Matéria {category.number}</p>
          <h1>{category.title}</h1>
          <p className="lede">{category.subtitle}</p>
        </div>
        <div className="category-score">
          <strong>{percent}%</strong>
          <span>
            {done} de {category.topics.length} lições
          </span>
        </div>
      </header>

      <div className="progress-bar" aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </div>

      {targetRef && (
        <a className="start-cta" href={`#${topicPath(targetRef.categorySlug, targetRef.slug)}`}>
          <span>
            <Icon name={firstUnread ? 'book' : 'refresh'} size={18} />
            {firstUnread ? 'Começar pela primeira lição' : 'Recomeçar do início'}
          </span>
          <strong>{target?.title}</strong>
          <Icon name="arrow-right" size={18} />
        </a>
      )}

      <ol className="topic-list">
        {category.topics.map((topic, topicIndex) => {
          const studied = state.topics[topic.slug];
          const ref = topicBySlug.get(topic.slug);
          const minutes = ref
            ? readingMinutes(
                `${ref.opening} ${ref.idea} ${ref.analogy} ${ref.example} ${ref.realCase}`,
              )
            : 1;

          return (
            <li key={topic.slug}>
              <a
                className={`topic-row${studied ? ' is-done' : ''}`}
                href={`#${topicPath(category.slug, topic.slug)}`}
              >
                <span className="topic-index">
                  {studied ? <Icon name="check" size={15} /> : String(topicIndex + 1).padStart(2, '0')}
                </span>
                <span className="topic-row-body">
                  <span className="topic-row-title">{topic.title}</span>
                  <span className="topic-row-summary">{topic.summary}</span>
                  <span className="topic-row-meta">
                    <Icon name="clock" size={13} /> {minutes} min
                    {studied && <span className="done-tag">estudada</span>}
                  </span>
                </span>
                <Icon name="chevron-right" size={18} />
              </a>
            </li>
          );
        })}
      </ol>

      {next && (
        <a className="next-category" href={`#/c/${next.slug}`}>
          <span className="eyebrow">Próxima matéria</span>
          <strong>
            {next.number} · {next.title}
          </strong>
          <Icon name="arrow-right" size={18} />
        </a>
      )}
    </div>
  );
}

export function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">Página não encontrada</p>
      <h1>Esse caminho não existe.</h1>
      <p className="muted">Talvez o link tenha mudado de nome. Volte ao início e escolha uma matéria.</p>
      <a className="btn-primary" href="#/">
        Ir para o início
      </a>
    </div>
  );
}
