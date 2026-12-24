import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { prefixedLocales } from '@/i18n/routing';
import { listSeries } from '@/lib/content/tutorials';
import { BreadcrumbJsonLd } from '@/components/content/breadcrumb-jsonld';
import { SeriesCard } from '@/components/tutorials/series-card';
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
    title: formatSectionTitle(t('tutorials.title'), locale),
    description: t('tutorials.subtitle'),
    path: '/tutorials',
    locale,
  });
}

export default async function TutorialsIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const series = await listSeries();
  const t = await getTranslations({ locale });

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: t('navbar.home'), url: absoluteSiteUrl('/', locale) },
          { name: t('navbar.tutorials'), url: absoluteSiteUrl('/tutorials', locale) },
        ]}
      />
      <header className="mb-10">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
          {t('tutorials.title')}
        </h1>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
          {t('tutorials.subtitle')}
        </p>
      </header>

      {series.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-white/10 p-10 text-center text-sm text-gray-500 dark:text-gray-400">
          {t('tutorials.empty')}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {series.map((s) => (
            <SeriesCard
              key={s.slug}
              series={s}
              locale={locale}
              title={t(s.titleKey)}
              description={t(s.descriptionKey)}
              stepsLabel={t('tutorials.totalSteps', { n: s.steps.length })}
              startLabel={t('tutorials.start')}
            />
          ))}
        </div>
      )}
    </main>
  );
}
