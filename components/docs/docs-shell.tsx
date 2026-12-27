'use client';

import { useMemo } from 'react';
import { usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { DocsSidebar } from '@/components/docs/docs-sidebar';
import { DocsToc, type TocItem } from '@/components/docs/docs-toc';
import { docsNav, type DocSlug } from '@/content/docs/nav';
import { isDocGuideSlug, type DocGuideSlug } from '@/content/docs/guides';

export function DocsShell({
  children,
  slug,
  guideSlug,
  toc
}: {
  children: React.ReactNode;
  slug?: DocSlug;
  guideSlug?: DocGuideSlug;
  toc: TocItem[];
}) {
  const t = useTranslations();
  const pathname = usePathname();

  const { activeSlug, activeGuide } = useMemo(() => {
    const parts = pathname.split('/').filter(Boolean);
    const docsIndex = parts.indexOf('docs');
    const segment = docsIndex >= 0 ? parts[docsIndex + 1] : undefined;
    const subSegment = docsIndex >= 0 ? parts[docsIndex + 2] : undefined;

    if (segment === 'guides' && subSegment && isDocGuideSlug(subSegment)) {
      return { activeSlug: undefined, activeGuide: subSegment };
    }

    return {
      activeSlug: guideSlug ? undefined : ((segment as DocSlug | undefined) ?? slug),
      activeGuide: guideSlug
    };
  }, [pathname, slug, guideSlug]);

  return (
    <div className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[260px_1fr_220px] lg:gap-10 lg:items-start">
          <aside className="hidden lg:block lg:sticky lg:top-28 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <DocsSidebar
              items={docsNav}
              activeSlug={activeSlug}
              activeGuide={activeGuide}
              getTitle={(key) => t(key)}
            />
          </aside>

          <main className="min-w-0 lg:col-start-2">{children}</main>

          <aside className="hidden lg:block lg:sticky lg:top-28 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <DocsToc items={toc} title={t('docs.toc')} />
          </aside>
        </div>
      </div>
    </div>
  );
}
