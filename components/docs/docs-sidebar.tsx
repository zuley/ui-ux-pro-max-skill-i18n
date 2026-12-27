'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import type { DocsNavItem, DocSlug } from '@/content/docs/nav';
import { docGuides, type DocGuideSlug } from '@/content/docs/guides';
import { docGuidePath, docPath } from '@/lib/locale-path';

export function DocsSidebar({
  items,
  activeSlug,
  activeGuide,
  getTitle
}: {
  items: DocsNavItem[];
  activeSlug?: DocSlug;
  activeGuide?: DocGuideSlug;
  getTitle: (key: string) => string;
}) {
  const locale = useLocale();

  return (
    <div className="glass-card p-4 space-y-5">
      <div>
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
          {getTitle('docs.sidebarTitle')}
        </div>

        <nav className="flex flex-col gap-1" aria-label={getTitle('docs.sidebarTitle')}>
          {items.map((item) => {
            const isActive = !activeGuide && item.slug === activeSlug;
            return (
              <Link
                key={item.slug}
                href={docPath(locale, item.slug)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                ].join(' ')}
              >
                <div>{getTitle(item.titleKey)}</div>
                <div
                  className={[
                    'text-xs mt-0.5',
                    isActive ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'
                  ].join(' ')}
                >
                  {getTitle(item.descriptionKey)}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-gray-200/70 dark:border-white/10">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2.5">
          {getTitle('docs.guidesNav.sidebarTitle')}
        </div>

        <nav
          className="flex flex-col gap-1"
          aria-label={getTitle('docs.guidesNav.sidebarTitle')}
        >
          {docGuides.map((guide) => {
            const isActive = guide.slug === activeGuide;
            return (
              <Link
                key={guide.slug}
                href={docGuidePath(locale, guide.slug)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                ].join(' ')}
              >
                <span className="truncate">
                  {getTitle(`docs.guidesNav.items.${guide.slug}.label`)}
                </span>
                <span
                  className={[
                    'shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px]',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300'
                  ].join(' ')}
                >
                  {getTitle(`docs.guidesNav.items.${guide.slug}.hint`)}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
