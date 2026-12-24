import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

export const metadata: Metadata = buildLegalMetadata('terms', 'en');

export default function TermsPage() {
  return <LegalContent page="terms" locale="en" />;
}
