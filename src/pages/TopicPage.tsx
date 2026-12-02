import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { TopicRef } from '../types';
import { categoryBySlug, neighbours } from '../content';
import { useProgress } from '../lib/progress';
import { paragraphs, readingMinutes } from '../lib/text';
import { nextReviewLabel } from '../lib/srs';
import { daysBetween, formatDay, localDay } from '../lib/dates';
import { topicPath } from '../lib/router';
import { Icon } from '../components/Icon';

type BlockProps = {
  label: string;
  children: ReactNode;
  tone?: 'quiet' | 'warn' | 'case';
};

function Block({ label, children, tone }: BlockProps) {
  return (
    <section className={`lesson-block${tone ? ` tone-${tone}` : ''}`}>
      <h2>{label}</h2>
      <div className="lesson-text">{children}</div>
    </section>
  );
}

function Text({ value }: { value: string }) {
  return (
    <>
      {paragraphs(value).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </>
  );
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height <= 0 ? 0 : Math.min(1, window.scrollY / height));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="reading-progress" aria-hidden="true">
      <span style={{ width: `${progress * 100}%` }} />
    </div>
  );
}

function Notes({ slug }: { slug: string }) {
  const { state, setNote } = useProgress();
  const [value, setValue] = useState(state.notes[slug] ?? '');
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    setValue(state.notes[slug] ?? '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    if (value === (state.notes[slug] ?? '')) return;
    setStatus('saving');
    const timer = window.setTimeout(() => {
      setNote(slug, value);
      setStatus('saved');
    }, 500);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, slug]);

  return (
    <section className="notes-box">
      <div className="notes-head">
        <h2>Suas anotações</h2>
        <span className="notes-status" aria-live="polite">
          {status === 'saving' && 'salvando…'}
          {status === 'saved' && 'salvo neste aparelho'}
          {status === 'idle' && 'fica só aqui, no seu navegador'}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Escreva com suas palavras. Uma pergunta que ficou aberta? Uma ligação com outra matéria? É aqui."
        rows={4}
      />
    </section>
  );
}

function StudyAction({ topic }: { topic: TopicRef }) {
  const { state, markStudied, today } = useProgress();
  const progress = state.topics[topic.slug];

  if (!progress) {
    return (
      <div className="study-action">
        <div>
          <strong>Terminou a leitura?</strong>
          <p>Marcar agenda uma revisão para amanhã e guarda seu avanço.</p>
        </div>
        <button className="btn-primary" onClick={() => markStudied(topic.slug)}>
          <Icon name="check" size={18} /> Marcar como estudada
        </button>
      </div>
    );
  }

  const days = Math.max(0, daysBetween(today, progress.dueAt));
  const due = progress.dueAt <= localDay();

  return (
    <div className="study-action is-done">
      <div>
        <strong>
          <Icon name="check" size={16} /> Estudada em {formatDay(progress.readAt)}
        </strong>
        <p>
          {due
            ? 'A revisão está vencida. Vale reler por cima e testar a memória.'
            : `Próxima revisão ${nextReviewLabel(days)}.`}
        </p>
      </div>
      <a className="btn-ghost" href="#/revisar">
        <Icon name="refresh" size={16} /> Ir para revisões
      </a>
    </div>
  );
}

export function TopicPage({ categorySlug, topicSlug }: { categorySlug: string; topicSlug: string }) {
  const { state } = useProgress();
  const category = categoryBySlug.get(categorySlug);
  const topic = category?.topics.find((item) => item.slug === topicSlug);
  const ref = useMemo(
    () => (category && topic ? { ...topic, categorySlug, categoryTitle: category.title, categoryNumber: category.number } : undefined),
    [category, topic, categorySlug],
  );

  useEffect(() => {
    if (ref) document.title = `${ref.title} · Caderno`;
    return () => {
      document.title = 'Caderno — estudar entendendo';
    };
  }, [ref]);

  if (!category || !ref) {
    return (
      <div className="not-found">
        <h1>Lição não encontrada.</h1>
        <a className="btn-primary" href="#/">Voltar ao início</a>
      </div>
    );
  }

  const { previous, next } = neighbours(ref);
  const minutes = readingMinutes(
    [ref.opening, ref.idea, ref.analogy, ref.analogyLimit, ref.example, ref.counterExample, ref.commonMistake, ref.realCase, ref.connections].join(' '),
  );
  const studied = Boolean(state.topics[topicSlug]);

  return (
    <>
      <ReadingProgress />
      <article className="lesson">
        <a className="back-link" href={`#/c/${categorySlug}`}>
          <Icon name="arrow-left" size={16} /> {category.title}
        </a>

        <header className="lesson-head">
          <p className="eyebrow">
            Matéria {category.number} · Lição {String(ref.order).padStart(2, '0')}
          </p>
          <h1>{ref.title}</h1>
          <p className="lesson-summary">{ref.summary}</p>
          <div className="lesson-meta">
            <span>
              <Icon name="clock" size={14} /> {minutes} min de leitura
            </span>
            <span>
              <Icon name="note" size={14} /> {ref.check.length} perguntas no fim
            </span>
            {studied && (
              <span className="done-tag">
                <Icon name="check" size={12} /> estudada
              </span>
            )}
          </div>
        </header>

        <p className="opening">{ref.opening}</p>

        <Block label="A ideia central">
          <Text value={ref.idea} />
        </Block>

        <Block label="Pense assim">
          <Text value={ref.analogy} />
          <aside className="analogy-limit">
            <span>Onde a comparação para de funcionar</span>
            <p>{ref.analogyLimit}</p>
          </aside>
        </Block>

        <Block label="Na prática">
          <Text value={ref.example} />
        </Block>

        <Block label="O que não é" tone="quiet">
          <Text value={ref.counterExample} />
        </Block>

        <Block label="O erro mais comum" tone="warn">
          <Text value={ref.commonMistake} />
        </Block>

        <Block label="Um caso real" tone="case">
          <Text value={ref.realCase} />
        </Block>

        <Block label="Conecta com">
          <Text value={ref.connections} />
        </Block>

        <section className="glossary">
          <h2>Palavras do tema</h2>
          <dl>
            {ref.glossary.map((entry) => (
              <div key={entry.term}>
                <dt>{entry.term}</dt>
                <dd>{entry.definition}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="check-section">
          <div className="check-head">
            <p className="eyebrow">Fixação</p>
            <h2>Cheque seu entendimento</h2>
            <p className="muted small">
              Responda de cabeça antes de abrir. Errar aqui é o que faz a resposta colar.
            </p>
          </div>
          {ref.check.map((item, index) => (
            <details className="check-item" key={index}>
              <summary>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.question}
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <StudyAction topic={ref} />
        <Notes slug={ref.slug} />

        <nav className="lesson-nav" aria-label="Navegação entre lições">
          {previous ? (
            <a href={`#${topicPath(previous.categorySlug, previous.slug)}`} className="lesson-nav-item">
              <span className="eyebrow">
                <Icon name="arrow-left" size={13} /> Anterior
              </span>
              <strong>{previous.title}</strong>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a
              href={`#${topicPath(next.categorySlug, next.slug)}`}
              className="lesson-nav-item is-next"
            >
              <span className="eyebrow">
                Próxima <Icon name="arrow-right" size={13} />
              </span>
              <strong>{next.title}</strong>
            </a>
          ) : (
            <a href="#/revisar" className="lesson-nav-item is-next">
              <span className="eyebrow">
                Fim da lista <Icon name="check" size={13} />
              </span>
              <strong>Ir para as revisões</strong>
            </a>
          )}
        </nav>
      </article>
    </>
  );
}
