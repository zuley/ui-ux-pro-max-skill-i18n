import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, Clock } from 'lucide-react';
import { prefixedLocales } from '@/i18n/routing';
import { getSeriesSteps, listSeries } from '@/lib/content/tutorials';
import { BreadcrumbJsonLd } from '@/components/content/breadcrumb-jsonld';
import { CollectionJsonLd } from '@/components/content/collection-jsonld';
import { tutorialSeriesPath, tutorialStepPath } from '@/lib/locale-path';
import type { Locale } from '@/lib/content/types';
import { buildPageMetadata } from '@/lib/metadata';
import { formatSectionTitle } from '@/lib/seo';
import { absoluteSiteUrl } from '@/lib/site-config';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  // English is served at the root by app/(en) — never emit /en/* here.
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return buildPageMetadata({
    title: formatSectionTitle(t('tutorials.metaTitle'), locale),
    description: t('tutorials.metaDescription'),
    path: '/tutorials',
    locale,
  });
}

export default async function TutorialsIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const typedLocale = locale as Locale;
  const series = await listSeries();
  const [seriesWithSteps, t] = await Promise.all([
    Promise.all(
      series.map(async (s) => ({
        meta: s,
        steps: await getSeriesSteps(typedLocale, s.slug),
      }))
    ),
    getTranslations({ locale }),
  ]);

  const collectionItems = seriesWithSteps.flatMap(({ meta, steps }) => [
    {
      name: t(meta.titleKey),
      url: absoluteSiteUrl(`/tutorials/${meta.slug}`, locale),
      description: t(meta.descriptionKey),
    },
    ...steps.map((step) => ({
      name: step.frontmatter.title,
      url: absoluteSiteUrl(`/tutorials/${meta.slug}/${step.stepSlug}`, locale),
      description: step.frontmatter.summary,
    })),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: t('navbar.home'), url: absoluteSiteUrl('/', locale) },
          { name: t('navbar.tutorials'), url: absoluteSiteUrl('/tutorials', locale) },
        ]}
      />
      <CollectionJsonLd
        url={absoluteSiteUrl('/tutorials', locale)}
        name={t('tutorials.metaTitle')}
        description={t('tutorials.metaDescription')}
        inLanguage={locale}
        items={collectionItems}
      />

      <header className="mb-10">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
          {t('tutorials.title')}
        </h1>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
          {t('tutorials.subtitle')}
        </p>
      </header>

      {seriesWithSteps.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-white/10 p-10 text-center text-sm text-gray-500 dark:text-gray-400">
          {t('tutorials.empty')}
        </div>
      ) : (
        <div className="space-y-8">
          {seriesWithSteps.map(({ meta, steps }) => (
            <section
              key={meta.slug}
              className="glass-card p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                    {t('tutorials.totalSteps', { n: meta.steps.length })}
                  </div>
                  <h2 className="mt-1.5 font-heading text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                    <Link
                      href={tutorialSeriesPath(locale, meta.slug)}
                      className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                    >
                      {t(meta.titleKey)}
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    {t(meta.descriptionKey)}
                  </p>
                </div>

                <Link
                  href={tutorialSeriesPath(locale, meta.slug)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors self-start"
                >
                  {t('tutorials.viewSeries')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {steps.length > 0 ? (
                <div className="mt-6 pt-6 border-t border-gray-200/70 dark:border-white/10">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {t('tutorials.stepsOverviewTitle')}
                  </h3>
                  <ol className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {steps.map((step) => (
                      <li key={step.stepSlug}>
                        <Link
                          href={tutorialStepPath(locale, meta.slug, step.stepSlug)}
                          className="group flex h-full items-start gap-3.5 rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/90 dark:hover:bg-black/30 transition-colors"
                        >
                          <span className="font-mono text-xs mt-1 text-indigo-600 dark:text-indigo-300 font-semibold w-6 shrink-0">
                            {String(step.index).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="font-heading text-sm sm:text-base font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                              {step.frontmatter.title}
                            </div>
                            <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                              {step.frontmatter.summary}
                            </p>
                            <div className="mt-2 inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                              <Clock className="w-3.5 h-3.5" />
                              {t('tutorials.minRead', { n: step.readingMinutes })}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 mt-1 shrink-0 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
