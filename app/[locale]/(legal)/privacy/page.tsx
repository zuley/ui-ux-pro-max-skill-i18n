import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

type PageParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLegalMetadata('privacy', locale);
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale } = await params;
  return <LegalContent page="privacy" locale={locale} />;
}
