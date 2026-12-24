import type { Metadata } from 'next';
import { setRequestLocale, getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, prefixedLocales } from '@/i18n/routing';
import { adsenseMetadata } from '@/lib/adsense';
import { RootShell } from '@/components/root-shell';
import type { Locale } from '@/lib/content/types';
import {
  alternateOgLocales,
  DEFAULT_ICONS,
  DEFAULT_ROBOTS,
  toOgLocale,
} from '@/lib/metadata';
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_TWITTER_IMAGE_URL,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site-config';
import '../globals.css';

type AppLocale = (typeof routing.locales)[number];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    metadataBase: new URL(SITE_URL),
    manifest: '/site.webmanifest',
    icons: DEFAULT_ICONS,
    title: `${t('common.navTitle')} — ${t('common.description')}`,
    description: t('common.metaDescription'),
    keywords: t('common.keywords'),
    openGraph: {
      siteName: SITE_NAME,
      locale: toOgLocale(locale),
      alternateLocale: alternateOgLocales(locale),
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      images: [DEFAULT_TWITTER_IMAGE_URL],
    },
    robots: DEFAULT_ROBOTS,
    other: adsenseMetadata(),
  };
}

export function generateStaticParams() {
  // English is served at the root by app/(en) — never emit /en/* here.
  return prefixedLocales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <RootShell locale={locale as Locale} messages={messages}>
      {children}
    </RootShell>
  );
}
