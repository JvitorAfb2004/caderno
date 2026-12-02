import { categories, topicBySlug } from '../content';
import { useProgress } from '../lib/progress';
import { readingMinutes, plural } from '../lib/text';
import { topicPath } from '../lib/router';
import { Icon } from '../components/Icon';
import { ProgressRing } from '../components/ProgressRing';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export function Home({ onSearch }: { onSearch: () => void }) {
  const { state, doneCount, dueCount, streak, today } = useProgress();
  const total = categories.reduce((sum, category) => sum + category.topics.length, 0);
  const last = state.lastTopic ? topicBySlug.get(state.lastTopic) : undefined;
  const dueNow = Object.entries(state.topics)
    .filter(([, item]) => item.dueAt <= today)
    .sort((a, b) => a[1].dueAt.localeCompare(b[1].dueAt))[0];
  const dueTopic = dueNow ? topicBySlug.get(dueNow[0]) : undefined;

  return (
    <div className="home">
      <header className="home-hero">
        <p className="eyebrow">{greeting()} · seu caderno</p>
        <h1>
          Entender de primeira
          <br />
          <em>é uma técnica.</em>
        </h1>
        <p className="lede">
          {plural(total, 'lição', 'lições')} em linguagem direta, com analogia, exemplo e checagem no
          fim. Sem pressa e sem depender de outra fonte.
        </p>

        <button className="search-pill" onClick={onSearch}>
          <Icon name="search" size={20} />
          <span>Buscar um assunto…</span>
          <kbd>Ctrl K</kbd>
        </button>

        <div className="hero-stats">
          <div>
            <strong>{doneCount}</strong>
            <span>estudadas</span>
          </div>
          <div>
            <strong>{total - doneCount}</strong>
            <span>pela frente</span>
          </div>
          <div>
            <strong>{streak}</strong>
            <span>{streak === 1 ? 'dia seguido' : 'dias seguidos'}</span>
          </div>
        </div>
      </header>

      {(last || dueTopic) && (
        <section className="resume" aria-label="Continuar estudando">
          {last && (
            <a className="resume-card" href={`#${topicPath(last.categorySlug, last.slug)}`}>
              <div className="resume-icon">
                <Icon name="book" size={20} />
              </div>
              <div className="resume-body">
                <p className="eyebrow">Continuar</p>
                <h2>{last.title}</h2>
                <p>
                  {last.categoryNumber} · {last.categoryTitle} —{' '}
                  {readingMinutes(`${last.opening} ${last.idea}`)} min de leitura
                </p>
              </div>
              <Icon name="arrow-right" size={20} />
            </a>
          )}

          {dueTopic && dueCount > 1 && (
            <a className="resume-card is-review" href="#/revisar">
              <div className="resume-icon">
                <Icon name="refresh" size={20} />
              </div>
              <div className="resume-body">
                <p className="eyebrow">Revisão de hoje</p>
                <h2>{plural(dueCount, 'lição pedindo', 'lições pedindo')} reforço</h2>
                <p>Comece por “{dueTopic.title}”. Leva uns minutos.</p>
              </div>
              <Icon name="arrow-right" size={20} />
            </a>
          )}
        </section>
      )}

      <section className="subjects" aria-labelledby="subjects-title">
        <div className="section-head">
          <h2 id="subjects-title">Matérias</h2>
          <p className="muted small">Escolha um caminho. Nenhuma ordem é obrigatória.</p>
        </div>

        <div className="subject-grid">
          {categories.map((category) => {
            const done = category.topics.filter((topic) => state.topics[topic.slug]).length;
            const progress = category.topics.length === 0 ? 0 : done / category.topics.length;

            return (
              <a
                key={category.slug}
                className="subject-card"
                href={`#/c/${category.slug}`}
                style={{ '--cat': `var(--cat-${category.number})` } as React.CSSProperties}
              >
                <div className="subject-top">
                  <span className="subject-num">{category.number}</span>
                  <ProgressRing value={progress} size={42} stroke={3} />
                </div>
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
                <div className="subject-foot">
                  <span>
                    {done}/{category.topics.length} lições
                  </span>
                  <span className="subject-go">
                    Abrir <Icon name="arrow-right" size={15} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="home-note">
        <Icon name="spark" size={20} />
        <p>
          Leia uma lição até o fim, responda as duas perguntas de memória e marque como estudada. O
          app agenda a revisão sozinho. <a href="#/metodo">Como funciona o método →</a>
        </p>
      </section>
    </div>
  );
}
