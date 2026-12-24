import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

export const metadata: Metadata = buildLegalMetadata('contact', 'en');

export default function ContactPage() {
  return <LegalContent page="contact" locale="en" />;
}
