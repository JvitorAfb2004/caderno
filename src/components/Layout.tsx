import type { ReactNode } from 'react';
import { categories } from '../content';
import { useProgress } from '../lib/progress';
import { usePath } from '../lib/router';
import { useInstallPrompt } from '../lib/useInstallPrompt';
import { Icon } from './Icon';
import { ProgressRing } from './ProgressRing';

export function Layout({ children, onSearch }: { children: ReactNode; onSearch: () => void }) {
  const path = usePath();
  const { doneCount, dueCount, streak, state } = useProgress();
  const { canInstall, install } = useInstallPrompt();
  const total = categories.reduce((sum, category) => sum + category.topics.length, 0);

  const isHome = path === '/';
  const isReview = path.startsWith('/revisar');
  const isMethod = path.startsWith('/metodo');

  return (
    <div className="shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <aside className="sidebar">
        <a className="brand" href="#/" aria-label="Caderno, início">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">Caderno</span>
        </a>

        <button className="search-trigger" onClick={onSearch}>
          <Icon name="search" size={18} />
          <span>Buscar</span>
          <kbd>Ctrl K</kbd>
        </button>

        <nav className="side-nav" aria-label="Navegação principal">
          <a href="#/" className={isHome ? 'is-active' : ''} aria-current={isHome ? 'page' : undefined}>
            <Icon name="book" size={18} />
            <span>Início</span>
          </a>
          <a
            href="#/revisar"
            className={isReview ? 'is-active' : ''}
            aria-current={isReview ? 'page' : undefined}
          >
            <Icon name="refresh" size={18} />
            <span>Revisar</span>
            {dueCount > 0 && <span className="nav-badge">{dueCount}</span>}
          </a>
          <a
            href="#/metodo"
            className={isMethod ? 'is-active' : ''}
            aria-current={isMethod ? 'page' : undefined}
          >
            <Icon name="compass" size={18} />
            <span>Como estudar</span>
          </a>
        </nav>

        <div className="side-section">
          <p className="eyebrow side-label">Matérias</p>
          <nav className="cat-nav" aria-label="Matérias">
            {categories.map((category) => {
              const done = category.topics.filter((topic) =>
                Object.hasOwn(state.topics, topic.slug),
              ).length;
              const active = path.startsWith(`/c/${category.slug}`);
              return (
                <a
                  key={category.slug}
                  href={`#/c/${category.slug}`}
                  className={active ? 'is-active' : ''}
                >
                  <span className="cat-nav-num">{category.number}</span>
                  <span className="cat-nav-title">{category.title}</span>
                  <span className="cat-nav-count">
                    {done}/{category.topics.length}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="side-foot">
          <div className="side-progress">
            <ProgressRing value={total === 0 ? 0 : doneCount / total} size={38} stroke={3} />
            <div>
              <strong>
                {doneCount} de {total}
              </strong>
              <span>lições estudadas</span>
            </div>
          </div>
          {streak > 1 && (
            <p className="streak-line">
              <Icon name="flame" size={15} /> {streak} dias seguidos
            </p>
          )}
          {canInstall && (
            <button className="install-btn" onClick={install}>
              <Icon name="download" size={16} /> Instalar app
            </button>
          )}
        </div>
      </aside>

      <header className="mobile-bar">
        <a className="brand" href="#/" aria-label="Caderno, início">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">Caderno</span>
        </a>
        <button className="icon-btn" onClick={onSearch} aria-label="Buscar">
          <Icon name="search" size={20} />
        </button>
      </header>

      <main className="main" id="conteudo">
        <div className="page">{children}</div>
      </main>

      <nav className="bottom-nav" aria-label="Navegação">
        <a href="#/" className={isHome ? 'is-active' : ''} aria-current={isHome ? 'page' : undefined}>
          <Icon name="book" size={20} />
          <span>Início</span>
        </a>
        <button onClick={onSearch}>
          <Icon name="search" size={20} />
          <span>Buscar</span>
        </button>
        <a
          href="#/revisar"
          className={isReview ? 'is-active' : ''}
          aria-current={isReview ? 'page' : undefined}
        >
          <span className="bottom-icon">
            <Icon name="refresh" size={20} />
            {dueCount > 0 && <span className="dot-badge" />}
          </span>
          <span>Revisar</span>
        </a>
        <a
          href="#/metodo"
          className={isMethod ? 'is-active' : ''}
          aria-current={isMethod ? 'page' : undefined}
        >
          <Icon name="compass" size={20} />
          <span>Método</span>
        </a>
      </nav>
    </div>
  );
}
