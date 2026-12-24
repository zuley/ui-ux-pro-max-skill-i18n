import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageContent } from '@/components/page-content';
import { LatestContent } from '@/components/home/latest-content';
import { SiteJsonLd } from '@/components/site-jsonld';
import { buildPageMetadata } from '@/lib/metadata';
import { resolveCatalogMessages } from '@/lib/upstream-content';
import messages from '@/messages/en.json';

const hero = resolveCatalogMessages(messages.hero);

export const metadata: Metadata = buildPageMetadata({
  title: hero.metaTitle,
  description: hero.metaDescription,
  keywords: messages.common.keywords,
  path: '/',
  locale: 'en',
});

export default function RootPage() {
  setRequestLocale('en');

  return (
    <>
      <SiteJsonLd locale="en" />
      <PageContent latestContent={<LatestContent locale="en" />} />
    </>
  );
}
