import { useEffect, useState } from 'react';
import { categories, topicBySlug } from './content';
import { ProgressProvider, useProgress } from './lib/progress';
import { usePath, useScrollTopOn } from './lib/router';
import { Layout } from './components/Layout';
import { SearchDialog } from './components/SearchDialog';
import { Home } from './pages/Home';
import { CategoryPage, NotFound } from './pages/CategoryPage';
import { TopicPage } from './pages/TopicPage';
import { ReviewPage } from './pages/ReviewPage';
import { MethodPage } from './pages/MethodPage';

type Route =
  | { name: 'home' }
  | { name: 'category'; slug: string }
  | { name: 'topic'; categorySlug: string; topicSlug: string }
  | { name: 'review' }
  | { name: 'method' }
  | { name: 'notFound' };

function parseRoute(path: string): Route {
  if (path === '/' || path === '') return { name: 'home' };
  const [head, second, third] = path.split('/').filter(Boolean);

  if (head === 'c' && second) return { name: 'category', slug: second };
  if (head === 't' && second && third) {
    return { name: 'topic', categorySlug: second, topicSlug: third };
  }
  if (head === 'revisar') return { name: 'review' };
  if (head === 'metodo') return { name: 'method' };
  return { name: 'notFound' };
}

function useDocumentTitle(route: Route) {
  useEffect(() => {
    if (route.name === 'topic') {
      const topic = topicBySlug.get(route.topicSlug);
      document.title = topic ? `${topic.title} · Caderno` : 'Caderno';
      return;
    }
    const titles: Record<string, string> = {
      home: 'Caderno — estudar entendendo',
      review: 'Revisar · Caderno',
      method: 'Como estudar · Caderno',
      notFound: 'Não encontrado · Caderno',
    };
    if (route.name === 'category') {
      const category = categories.find((item) => item.slug === route.slug);
      document.title = category ? `${category.title} · Caderno` : 'Caderno';
      return;
    }
    document.title = titles[route.name] ?? 'Caderno';
  }, [route]);
}

function TrackLastTopic({ route }: { route: Route }) {
  const { setLastTopic } = useProgress();
  useEffect(() => {
    if (route.name === 'topic') setLastTopic(route.topicSlug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.name === 'topic' ? route.topicSlug : null]);
  return null;
}

function Routes({ route, onSearch }: { route: Route; onSearch: () => void }) {
  if (route.name === 'home') return <Home onSearch={onSearch} />;
  if (route.name === 'category') return <CategoryPage slug={route.slug} />;
  if (route.name === 'topic') {
    return <TopicPage categorySlug={route.categorySlug} topicSlug={route.topicSlug} />;
  }
  if (route.name === 'review') return <ReviewPage />;
  if (route.name === 'method') return <MethodPage />;
  return <NotFound />;
}

function Shell() {
  const path = usePath();
  const route = parseRoute(path);
  const [searchOpen, setSearchOpen] = useState(false);

  useScrollTopOn(path);
  useDocumentTitle(route);

  useEffect(() => {
    setSearchOpen(false);
  }, [path]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isSearchKey = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (isSearchKey) {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <TrackLastTopic route={route} />
      <Layout onSearch={() => setSearchOpen(true)}>
        <Routes route={route} onSearch={() => setSearchOpen(true)} />
      </Layout>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  );
}
