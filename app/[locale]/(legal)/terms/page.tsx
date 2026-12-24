import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

type PageParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLegalMetadata('terms', locale);
}

export default async function TermsPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale } = await params;
  return <LegalContent page="terms" locale={locale} />;
}
