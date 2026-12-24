import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import {
  absoluteAssetUrl,
  absoluteSiteUrl,
  DEFAULT_OG_IMAGE,
  DEFAULT_TWITTER_IMAGE_URL,
  SITE_NAME,
} from '@/lib/site-config';
import { toMetaDescription } from '@/lib/seo';

const OG_LOCALE_MAP: Record<string, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  vi: 'vi_VN',
  ja: 'ja_JP',
  hi: 'hi_IN',
};

export function toOgLocale(locale: string): string {
  return OG_LOCALE_MAP[locale] ?? 'en_US';
}

export function alternateOgLocales(locale: string): string[] {
  return routing.locales
    .filter((language) => language !== locale)
    .map((language) => toOgLocale(language));
}

export const DEFAULT_ROBOTS: NonNullable<Metadata['robots']> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
};

export const DEFAULT_ICONS: NonNullable<Metadata['icons']> = {
  icon: [
    { url: '/favicon.ico' },
    { url: '/icon.png', type: 'image/png', sizes: '512x512' },
  ],
  apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
};

export function localizedAlternates(path: string, locale = 'en') {
  return {
    canonical: absoluteSiteUrl(path, locale),
    languages: {
      'x-default': absoluteSiteUrl(path),
      ...Object.fromEntries(
        routing.locales.map((language) => [
          language,
          absoluteSiteUrl(path, language),
        ])
      ),
    },
    types: {
      'application/rss+xml': absoluteAssetUrl('/blog/rss.xml', locale),
    },
  };
}

export interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  locale?: string;
  keywords?: string | string[];
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  coverImage?: string;
  imageAlt?: string;
}

/**
 * Centralized page-level Metadata builder shared by both app/(en) and
 * app/[locale] so canonicals, hreflangs, RSS autodiscovery, Open Graph
 * URLs/locales, Twitter cards, and robots directives never drift apart.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  locale = 'en',
  keywords,
  type = 'website',
  publishedTime,
  modifiedTime,
  coverImage,
  imageAlt,
}: BuildPageMetadataOptions): Metadata {
  const metaDescription = toMetaDescription(description, locale);
  const currentUrl = absoluteSiteUrl(path, locale);
  const altText = imageAlt ?? metaDescription;

  return {
    title,
    description: metaDescription,
    ...(keywords ? { keywords } : {}),
    alternates: localizedAlternates(path, locale),
    openGraph: {
      title,
      description: metaDescription,
      url: currentUrl,
      siteName: SITE_NAME,
      locale: toOgLocale(locale),
      alternateLocale: alternateOgLocales(locale),
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && (modifiedTime ?? publishedTime)
        ? { modifiedTime: modifiedTime ?? publishedTime }
        : {}),
      images: coverImage
        ? [{ url: coverImage, alt: altText }]
        : [{ ...DEFAULT_OG_IMAGE, alt: altText }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metaDescription,
      images: coverImage ? [coverImage] : [DEFAULT_TWITTER_IMAGE_URL],
    },
    robots: DEFAULT_ROBOTS,
  };
}
