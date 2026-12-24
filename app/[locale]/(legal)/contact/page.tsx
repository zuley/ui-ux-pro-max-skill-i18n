import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

type PageParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLegalMetadata('contact', locale);
}

export default async function ContactPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale } = await params;
  return <LegalContent page="contact" locale={locale} />;
}
