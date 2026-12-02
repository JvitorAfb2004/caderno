import { useEffect, useMemo, useRef, useState } from 'react';
import { searchTopics, highlightParts } from '../lib/search';
import { navigate, topicPath } from '../lib/router';
import { plural } from '../lib/text';
import { Icon } from './Icon';

const suggestions = ['viés', 'inflação', 'soberania', 'algoritmo', 'memória'];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const hits = useMemo(() => searchTopics(query), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const go = (slug: string, categorySlug: string) => {
    navigate(topicPath(categorySlug, slug));
    onClose();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((current) => Math.min(current + 1, hits.length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, 0));
    }
    if (event.key === 'Enter' && hits[active]) {
      go(hits[active].topic.slug, hits[active].topic.categorySlug);
    }
  };

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div
        className="search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Buscar no caderno"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="search-field">
          <Icon name="search" size={22} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Buscar assunto, termo ou ideia…"
            aria-label="Buscar assunto"
            aria-controls="search-results"
            autoComplete="off"
            spellCheck={false}
          />
          <button className="key-hint" onClick={onClose} aria-label="Fechar busca">
            ESC
          </button>
        </div>

        <div className="search-body" id="search-results">
          {query.trim().length < 2 && (
            <div className="search-empty">
              <p className="eyebrow">Sugestões</p>
              <div className="chip-row">
                {suggestions.map((item) => (
                  <button key={item} className="chip" onClick={() => setQuery(item)}>
                    {item}
                  </button>
                ))}
              </div>
              <p className="muted small">
                Busca em títulos, resumos, termos e no corpo das lições. Use ↑ ↓ e Enter.
              </p>
            </div>
          )}

          {query.trim().length >= 2 && hits.length === 0 && (
            <p className="muted search-none">
              Nada encontrado para “{query}”. Tente uma palavra mais curta ou um sinônimo.
            </p>
          )}

          {hits.length > 0 && (
            <>
              <p className="eyebrow search-count">{plural(hits.length, 'resultado', 'resultados')}</p>
              <ul className="search-results">
                {hits.map((hit, index) => (
                  <li key={hit.topic.slug}>
                    <button
                      className={`search-result${index === active ? ' is-active' : ''}`}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => go(hit.topic.slug, hit.topic.categorySlug)}
                    >
                      <span className="search-result-top">
                        <span className="search-result-cat">
                          {hit.topic.categoryNumber} · {hit.topic.categoryTitle}
                        </span>
                        <Icon name="arrow-right" size={16} />
                      </span>
                      <span className="search-result-title">
                        {highlightParts(hit.topic.title, query).map((part, partIndex) =>
                          part.hit ? <mark key={partIndex}>{part.text}</mark> : part.text,
                        )}
                      </span>
                      <span className="search-result-snippet">{hit.snippet}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
