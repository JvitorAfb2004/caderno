import { useState, useEffect } from 'react';

function readPath(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return raw === '' ? '/' : raw;
}

export function usePath(): string {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onChange = () => setPath(readPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return path;
}

export function navigate(to: string): void {
  if (readPath() === to) return;
  window.location.hash = to;
}

export function topicPath(categorySlug: string, topicSlug: string): string {
  return `/t/${categorySlug}/${topicSlug}`;
}

export function useScrollTopOn(path: string): void {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [path]);
}
