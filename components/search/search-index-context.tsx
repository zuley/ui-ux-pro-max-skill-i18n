'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { localePath } from '@/lib/locale-path';
import type { SearchIndexItem } from '@/lib/search-index';

const SearchIndexContext = createContext<SearchIndexItem[] | null>(null);

const indexCache = new Map<string, Promise<SearchIndexItem[]>>();

function loadLocaleSearchIndex(locale: string): Promise<SearchIndexItem[]> {
  const cached = indexCache.get(locale);
  if (cached) return cached;

  const url = localePath(locale, '/search-index.json');
  const request = fetch(url)
    .then((res) => (res.ok ? (res.json() as Promise<SearchIndexItem[]>) : []))
    .catch(() => []);
  indexCache.set(locale, request);
  return request;
}

/**
 * Optional provider override. When omitted (or `value` is null), the
 * search index is fetched lazily from `/search-index.json` (or
 * `/<locale>/search-index.json`) the first time search is opened, avoiding
 * duplicating the index JSON across every statically exported HTML page.
 */
export function SearchIndexProvider({
  value = null,
  children,
}: {
  value?: SearchIndexItem[] | null;
  children: React.ReactNode;
}) {
  return (
    <SearchIndexContext.Provider value={value}>
      {children}
    </SearchIndexContext.Provider>
  );
}

export function useSearchIndex(enabled = true): SearchIndexItem[] {
  const provided = useContext(SearchIndexContext);
  const locale = useLocale();
  const [loaded, setLoaded] = useState<{
    locale: string;
    items: SearchIndexItem[];
  } | null>(null);

  useEffect(() => {
    if (provided !== null || !enabled) return;
    let active = true;
    loadLocaleSearchIndex(locale).then((items) => {
      if (active) setLoaded({ locale, items });
    });
    return () => {
      active = false;
    };
  }, [enabled, locale, provided]);

  if (provided !== null) return provided;
  return loaded?.locale === locale ? loaded.items : [];
}
