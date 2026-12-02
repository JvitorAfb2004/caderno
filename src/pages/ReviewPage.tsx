import { useState } from 'react';
import { topicBySlug } from '../content';
import { useProgress } from '../lib/progress';
import { formatDay, daysBetween } from '../lib/dates';
import { nextInterval, nextReviewLabel } from '../lib/srs';
import { topicPath } from '../lib/router';
import { Icon } from '../components/Icon';
import { DataPanel } from '../components/DataPanel';

type Rating = 'again' | 'good' | 'easy';

function ReviewCard({ slug, onRated }: { slug: string; onRated: (slug: string, message: string) => void }) {
  const { state, review } = useProgress();
  const topic = topicBySlug.get(slug);
  const progress = state.topics[slug];
  const [revealed, setRevealed] = useState(false);

  if (!topic || !progress) return null;

  const question = topic.check[progress.reviews % Math.max(1, topic.check.length)];

  const rate = (result: Rating) => {
    const days = nextInterval(progress.interval, result);
    review(slug, result);
    onRated(slug, `Próxima revisão ${nextReviewLabel(days)}.`);
  };

  return (
    <li className="review-card">
      <p className="eyebrow">
        {topic.categoryNumber} · {topic.categoryTitle}
      </p>
      <h3>{topic.title}</h3>
      <p className="review-meta">
        Estudada em {formatDay(progress.readAt)} · {progress.reviews} revisões
      </p>

      {question && (
        <div className="review-question">
          <p className="review-question-label">Pergunta de recuperação</p>
          <p className="review-question-text">{question.question}</p>
          {revealed ? (
            <p className="review-answer">{question.answer}</p>
          ) : (
            <button className="btn-ghost" onClick={() => setRevealed(true)}>
              Mostrar resposta
            </button>
          )}
        </div>
      )}

      <div className="review-actions">
        <button className="rate again" onClick={() => rate('again')} disabled={!revealed}>
          Não lembrei
        </button>
        <button className="rate good" onClick={() => rate('good')} disabled={!revealed}>
          Lembrei
        </button>
        <button className="rate easy" onClick={() => rate('easy')} disabled={!revealed}>
          Fácil
        </button>
      </div>

      <a className="review-open" href={`#${topicPath(topic.categorySlug, topic.slug)}`}>
        Abrir lição <Icon name="arrow-right" size={14} />
      </a>
    </li>
  );
}

function RatedCard({ slug, message }: { slug: string; message: string }) {
  const topic = topicBySlug.get(slug);
  if (!topic) return null;

  return (
    <li className="review-card is-finished">
      <Icon name="check" size={18} />
      <div>
        <strong>{topic.title}</strong>
        <p>{message}</p>
      </div>
    </li>
  );
}

export function ReviewPage() {
  const { state, today, dueCount, doneCount } = useProgress();
  const [rated, setRated] = useState<Record<string, string>>({});

  const due = Object.entries(state.topics)
    .filter(([, item]) => item.dueAt <= today)
    .sort((a, b) => a[1].dueAt.localeCompare(b[1].dueAt))
    .map(([slug]) => slug);

  const ratedNow = Object.entries(rated).filter(([slug]) => !due.includes(slug));

  const upcoming = Object.entries(state.topics)
    .filter(([, item]) => item.dueAt > today)
    .sort((a, b) => a[1].dueAt.localeCompare(b[1].dueAt))
    .slice(0, 6);

  return (
    <div className="review-page">
      <header className="page-head">
        <p className="eyebrow">Memória de longo prazo</p>
        <h1>Revisar</h1>
        <p className="lede">
          Relembrar antes de reler. A pergunta vem primeiro; a resposta confirma o que você já sabe.
        </p>
      </header>

      <div className="review-stats">
        <div>
          <strong>{dueCount}</strong>
          <span>para hoje</span>
        </div>
        <div>
          <strong>{doneCount}</strong>
          <span>estudadas</span>
        </div>
        <div>
          <strong>{state.days.length}</strong>
          <span>dias ativos</span>
        </div>
      </div>

      {doneCount === 0 && (
        <div className="empty-state">
          <Icon name="refresh" size={22} />
          <h2>Nada para revisar ainda</h2>
          <p>
            Marque sua primeira lição como estudada. A revisão de amanhã aparece aqui
            automaticamente.
          </p>
          <a className="btn-primary" href="#/">
            Escolher uma matéria
          </a>
        </div>
      )}

      {doneCount > 0 && due.length === 0 && ratedNow.length === 0 && (
        <div className="empty-state">
          <Icon name="check" size={22} />
          <h2>Tudo em dia</h2>
          <p>
            Nenhuma revisão vencida. Voltar antes da hora não ajuda: a memória precisa do intervalo.
          </p>
          <a className="btn-ghost" href="#/">
            Estudar algo novo
          </a>
        </div>
      )}

      {due.length > 0 && (
        <section>
          <h2 className="section-title">Para revisar hoje ({due.length})</h2>
          <ul className="review-list">
            {due.map((slug) => (
              <ReviewCard
                key={slug}
                slug={slug}
                onRated={(ratedSlug, message) =>
                  setRated((current) => ({ ...current, [ratedSlug]: message }))
                }
              />
            ))}
          </ul>
        </section>
      )}

      {ratedNow.length > 0 && (
        <section className="rated-now">
          <h2 className="section-title">Revisadas agora</h2>
          <ul className="review-list">
            {ratedNow.map(([slug, message]) => (
              <RatedCard key={slug} slug={slug} message={message} />
            ))}
          </ul>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="upcoming">
          <h2 className="section-title">Próximas</h2>
          <ul>
            {upcoming.map(([slug, item]) => {
              const topic = topicBySlug.get(slug);
              if (!topic) return null;
              const days = daysBetween(today, item.dueAt);
              return (
                <li key={slug}>
                  <a href={`#${topicPath(topic.categorySlug, topic.slug)}`}>
                    <span>{topic.title}</span>
                    <span className="muted small">{days <= 1 ? 'amanhã' : `em ${days} dias`}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <DataPanel />
    </div>
  );
}
