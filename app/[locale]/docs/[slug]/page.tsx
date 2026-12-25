import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ContentProvenance } from '@/components/content/content-provenance';
import { BreadcrumbJsonLd } from '@/components/content/breadcrumb-jsonld';
import { FaqJsonLd } from '@/components/content/faq-jsonld';
import { DocsShell } from '@/components/docs/docs-shell';
import { docsNav, type DocSlug } from '@/content/docs/nav';
import { getDocDefinition, type Translator } from '@/content/docs/page-definitions';
import { docPath } from '@/lib/locale-path';
import { buildPageMetadata } from '@/lib/metadata';
import { formatSectionTitle } from '@/lib/seo';
import { absoluteSiteUrl } from '@/lib/site-config';

type PageParams = { locale: string; slug: string };

export function generateStaticParams() {
  return docsNav.map((item) => ({ slug: item.slug }));
}

function isDocSlug(slug: string): slug is DocSlug {
  return docsNav.some((n) => n.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale });

  if (!isDocSlug(slug)) return {};
  const nav = docsNav.find((n) => n.slug === slug)!;

  const rawTitle = nav.metaTitleKey ? t(nav.metaTitleKey) : t(nav.titleKey);
  const pageTitle = formatSectionTitle(rawTitle, locale);
  const pageDescription = nav.metaDescriptionKey
    ? t(nav.metaDescriptionKey)
    : `${t(nav.descriptionKey)} — ${t('common.description')}.`;

  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    keywords: `UI UX Pro Max Skill, ${t(nav.titleKey)}, Agent Skills, Claude Code, ${t('common.description')}`,
    path: `/docs/${slug}`,
    locale,
    type: 'article',
  });
}

export default async function DocPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  if (!isDocSlug(slug)) notFound();

  const t = (await getTranslations()) as unknown as Translator;
  const currentIndex = docsNav.findIndex((n) => n.slug === slug);
  const prev = currentIndex > 0 ? docsNav[currentIndex - 1] : undefined;
  const next =
    currentIndex >= 0 && currentIndex < docsNav.length - 1
      ? docsNav[currentIndex + 1]
      : undefined;
  const current = docsNav[currentIndex]!;

  const { toc, content } = getDocDefinition(slug, t, locale);
  const breadcrumbItems = [
    { name: t('navbar.home'), url: absoluteSiteUrl('/', locale) },
    ...(slug === 'getting-started'
      ? []
      : [
          {
            name: t('navbar.docs'),
            url: absoluteSiteUrl('/docs/getting-started', locale),
          },
        ]),
    {
      name: t(current.titleKey),
      url: absoluteSiteUrl(`/docs/${slug}`, locale),
    },
  ];

  const faqItems =
    slug === 'faq'
      ? (
          t.raw('docs.faq.groups') as {
            title: string;
            items: { q: string; a: string }[];
          }[]
        ).flatMap((group) => group.items)
      : [];

  return (
    <DocsShell slug={slug} toc={toc}>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      {faqItems.length > 0 ? <FaqJsonLd items={faqItems} /> : null}
      <article className="glass-card p-6 sm:p-10 [&_section[id]]:scroll-mt-[calc(var(--announcement-height)+5rem)]">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          {t(current.titleKey)}
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">
          {t(current.descriptionKey)}
        </p>

        <ContentProvenance locale={locale} />
        {content}

        <div className="mt-10 pt-6 border-t border-gray-200/70 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prev ? (
            <Link
              href={docPath(locale, prev.slug)}
              className="rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 dark:hover:bg-black/30 transition-colors cursor-pointer"
            >
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {t('docs.prev')}
              </div>
              <div className="mt-1 font-heading font-semibold text-gray-900 dark:text-white">
                {t(prev.titleKey)}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={docPath(locale, next.slug)}
              className="rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 dark:hover:bg-black/30 transition-colors cursor-pointer text-left sm:text-right"
            >
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {t('docs.next')}
              </div>
              <div className="mt-1 font-heading font-semibold text-gray-900 dark:text-white">
                {t(next.titleKey)}
              </div>
            </Link>
          ) : null}
        </div>
      </article>
    </DocsShell>
  );
}
