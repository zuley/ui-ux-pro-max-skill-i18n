import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, BookOpen, Clock, Compass, Terminal } from 'lucide-react';
import { prefixedLocales } from '@/i18n/routing';
import { getSeriesSteps, listSeries } from '@/lib/content/tutorials';
import { BreadcrumbJsonLd } from '@/components/content/breadcrumb-jsonld';
import { CollectionJsonLd } from '@/components/content/collection-jsonld';
import {
  blogPostPath,
  docPath,
  examplesPath,
  tutorialSeriesPath,
  tutorialStepPath,
} from '@/lib/locale-path';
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

  const outcomes = t.raw('tutorials.hub.outcomes') as string[];
  const guideCards = t.raw('tutorials.hub.cards') as {
    title: string;
    body: string;
    cta: string;
    kind: 'install' | 'method' | 'examples';
  }[];

  const cardHrefMap = {
    install: docPath(locale, 'cli-reference'),
    method: blogPostPath(locale, 'ai-ui-design-system-prompt-checklist'),
    examples: examplesPath(locale),
  };

  const cardIconMap = {
    install: Terminal,
    method: Compass,
    examples: BookOpen,
  };

  const collectionItems = seriesWithSteps.map(({ meta }) => ({
    name: t(meta.titleKey),
    url: absoluteSiteUrl(`/tutorials/${meta.slug}`, locale),
    description: t(meta.descriptionKey),
  }));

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
        <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
          {t('tutorials.hub.eyebrow')}
        </div>
        <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
          {t('tutorials.title')}
        </h1>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
          {t('tutorials.hub.intro')}
        </p>
      </header>

      {seriesWithSteps.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-white/10 p-10 text-center text-sm text-gray-500 dark:text-gray-400">
          {t('tutorials.empty')}
        </div>
      ) : (
        <div className="space-y-8">
          {seriesWithSteps.map(({ meta, steps }) => {
            const totalMinutes = steps.reduce(
              (sum, step) => sum + step.readingMinutes,
              0
            );
            const firstStep = steps[0];

            return (
              <section
                key={meta.slug}
                className="glass-card p-6 sm:p-8"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                      <span>{t('tutorials.totalSteps', { n: meta.steps.length })}</span>
                      {totalMinutes > 0 ? (
                        <span className="inline-flex items-center gap-1 font-normal normal-case tracking-normal text-gray-500 dark:text-gray-400">
                          <Clock className="w-3.5 h-3.5" />
                          {t('tutorials.hub.totalReadTime', { n: totalMinutes })}
                        </span>
                      ) : null}
                    </div>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                      <Link
                        href={tutorialSeriesPath(locale, meta.slug)}
                        className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                      >
                        {t(meta.titleKey)}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {t(meta.descriptionKey)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {firstStep ? (
                      <Link
                        href={tutorialStepPath(locale, meta.slug, firstStep.stepSlug)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
                      >
                        {t('tutorials.hub.startStepOne')}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : null}
                    <Link
                      href={tutorialSeriesPath(locale, meta.slug)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
                    >
                      {t('tutorials.viewSeries')}
                    </Link>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200/70 dark:border-white/10">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {t('tutorials.hub.outcomesTitle')}
                  </div>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 rounded-lg border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300"
                      >
                        <span className="mt-0.5 text-indigo-600 dark:text-indigo-300 font-bold" aria-hidden="true">
                          ✓
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      )}

      <section className="mt-12" aria-labelledby="tutorials-prep-heading">
        <div className="mb-6">
          <h2
            id="tutorials-prep-heading"
            className="font-heading text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight"
          >
            {t('tutorials.hub.prepTitle')}
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {t('tutorials.hub.prepSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {guideCards.map((card) => {
            const Icon = cardIconMap[card.kind];
            return (
              <div
                key={card.kind}
                className="glass-card p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-semibold text-gray-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {card.body}
                  </p>
                </div>
                <Link
                  href={cardHrefMap[card.kind]}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-300 hover:underline"
                >
                  {card.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
