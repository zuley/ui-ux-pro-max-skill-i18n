import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

export const metadata: Metadata = buildLegalMetadata('about', 'en');

export default function AboutPage() {
  return <LegalContent page="about" locale="en" />;
}
