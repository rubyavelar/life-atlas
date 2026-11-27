import { useEffect, useState } from 'react';

/**
 * Minimal hash router. Hash URLs (#/travel/abc) survive page refreshes on
 * GitHub Pages without server rewrites, and need no extra dependency.
 */
export function currentPath(): string {
  const hash = typeof window === 'undefined' ? '' : window.location.hash;
  const path = hash.replace(/^#/, '') || '/';
  return path.startsWith('/') ? path : `/${path}`;
}

export function navigate(path: string) {
  if (currentPath() === path) return;
  window.location.hash = path;
}

export function usePath(): string {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onChange = () => setPath(currentPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

/** Match "/travel/:id" style patterns. Returns params or null. */
export function matchRoute(pattern: string, path: string): Record<string, string> | null {
  const p = pattern.split('/').filter(Boolean);
  const s = path.split('?')[0].split('/').filter(Boolean);
  if (p.length !== s.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(s[i]);
    else if (p[i] !== s[i]) return null;
  }
  return params;
}

export const href = (path: string) => `#${path}`;
