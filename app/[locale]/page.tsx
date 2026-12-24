import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageContent } from '@/components/page-content';
import { LatestContent } from '@/components/home/latest-content';
import { SiteJsonLd } from '@/components/site-jsonld';
import type { Locale } from '@/lib/content/types';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const tHero = await getTranslations({ locale, namespace: 'hero' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return buildPageMetadata({
    title: tHero('metaTitle'),
    description: tHero('metaDescription'),
    keywords: tCommon('keywords'),
    path: '/',
    locale,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <SiteJsonLd locale={locale} />
      <PageContent latestContent={<LatestContent locale={locale as Locale} />} />
    </>
  );
}
