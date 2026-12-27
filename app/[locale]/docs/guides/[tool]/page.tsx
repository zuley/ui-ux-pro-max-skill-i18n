import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArticleJsonLd } from '@/components/content/article-jsonld';
import { BreadcrumbJsonLd } from '@/components/content/breadcrumb-jsonld';
import { ContentProvenance } from '@/components/content/content-provenance';
import { FaqJsonLd } from '@/components/content/faq-jsonld';
import { DocsShell } from '@/components/docs/docs-shell';
import { docGuides, getDocGuide, isDocGuideSlug } from '@/content/docs/guides';
import { getDocGuideDefinition } from '@/content/docs/guide-definition';
import type { Translator } from '@/content/docs/page-definitions';
import { getAuthor } from '@/lib/authors';
import { docGuidePath, docPath } from '@/lib/locale-path';
import { buildPageMetadata } from '@/lib/metadata';
import { absoluteSiteUrl, DEFAULT_OG_IMAGE_URL } from '@/lib/site-config';

type PageParams = { locale: string; tool: string };

export function generateStaticParams() {
  return docGuides.map((guide) => ({ tool: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale, tool } = await params;
  if (!isDocGuideSlug(tool)) return {};

  const t = await getTranslations({ locale });
  const guide = getDocGuide(tool);

  return buildPageMetadata({
    title: t(`docs.guides.items.${tool}.metaTitle`),
    description: t(`docs.guides.items.${tool}.metaDescription`),
    keywords: [
      'UI UX Pro Max Skill',
      ...guide.keywords,
      t('common.description'),
    ].join(', '),
    path: `/docs/guides/${tool}`,
    locale,
    type: 'article',
    publishedTime: guide.updatedAt,
    modifiedTime: guide.updatedAt,
  });
}

export default async function DocGuidePage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale, tool } = await params;
  setRequestLocale(locale);

  if (!isDocGuideSlug(tool)) notFound();

  const t = (await getTranslations()) as unknown as Translator;
  const guide = getDocGuide(tool);
  const currentIndex = docGuides.findIndex((g) => g.slug === tool);
  const prev = currentIndex > 0 ? docGuides[currentIndex - 1] : undefined;
  const next =
    currentIndex >= 0 && currentIndex < docGuides.length - 1
      ? docGuides[currentIndex + 1]
      : undefined;

  const { data, toc, faqItems, content } = getDocGuideDefinition(tool, t, locale);
  const author = getAuthor(undefined, locale);
  const canonicalUrl = absoluteSiteUrl(`/docs/guides/${tool}`, locale);

  const breadcrumbItems = [
    { name: t('navbar.home'), url: absoluteSiteUrl('/', locale) },
    {
      name: t('navbar.docs'),
      url: absoluteSiteUrl('/docs/getting-started', locale),
    },
    {
      name: t('docs.nav.cliReference.title'),
      url: absoluteSiteUrl('/docs/cli-reference', locale),
    },
    {
      name: data.h1,
      url: canonicalUrl,
    },
  ];

  return (
    <DocsShell guideSlug={tool} toc={toc}>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ArticleJsonLd
        type="TechArticle"
        url={canonicalUrl}
        title={data.h1}
        description={data.metaDescription}
        datePublished={guide.updatedAt}
        dateModified={guide.updatedAt}
        contentKind="editorial"
        authorName={author.name}
        authorType={author.type}
        authorUrl={author.url}
        inLanguage={locale}
        keywords={['UI UX Pro Max Skill', ...guide.keywords]}
        image={DEFAULT_OG_IMAGE_URL}
      />
      <FaqJsonLd items={faqItems} />

      <article className="glass-card p-6 sm:p-10 [&_section[id]]:scroll-mt-[calc(var(--announcement-height)+5rem)]">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400"
        >
          <Link
            href={docPath(locale, 'cli-reference')}
            className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
          >
            {t('docs.nav.cliReference.title')}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-gray-700 dark:text-gray-200">
            {t(`docs.guidesNav.items.${tool}.label`)}
          </span>
        </nav>

        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          {data.h1}
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.lead}
        </p>

        <ContentProvenance locale={locale} />
        {content}

        <div className="mt-10 pt-6 border-t border-gray-200/70 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prev ? (
            <Link
              href={docGuidePath(locale, prev.slug)}
              className="rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 dark:hover:bg-black/30 transition-colors cursor-pointer"
            >
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {t('docs.prev')}
              </div>
              <div className="mt-1 font-heading font-semibold text-gray-900 dark:text-white">
                {t(`docs.guidesNav.items.${prev.slug}.label`)}
              </div>
            </Link>
          ) : (
            <Link
              href={docPath(locale, 'cli-reference')}
              className="rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 dark:hover:bg-black/30 transition-colors cursor-pointer"
            >
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {t('docs.prev')}
              </div>
              <div className="mt-1 font-heading font-semibold text-gray-900 dark:text-white">
                {t('docs.nav.cliReference.title')}
              </div>
            </Link>
          )}

          {next ? (
            <Link
              href={docGuidePath(locale, next.slug)}
              className="rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 dark:hover:bg-black/30 transition-colors cursor-pointer text-left sm:text-right"
            >
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {t('docs.next')}
              </div>
              <div className="mt-1 font-heading font-semibold text-gray-900 dark:text-white">
                {t(`docs.guidesNav.items.${next.slug}.label`)}
              </div>
            </Link>
          ) : (
            <Link
              href={docPath(locale, 'examples')}
              className="rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 dark:hover:bg-black/30 transition-colors cursor-pointer text-left sm:text-right"
            >
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {t('docs.next')}
              </div>
              <div className="mt-1 font-heading font-semibold text-gray-900 dark:text-white">
                {t('docs.nav.examples.title')}
              </div>
            </Link>
          )}
        </div>
      </article>
    </DocsShell>
  );
}
