import type { Metadata } from 'next';
import { buildLegalMetadata, LegalContent } from '@/components/legal/legal-content';

export const metadata: Metadata = buildLegalMetadata('privacy', 'en');

export default function PrivacyPage() {
  return <LegalContent page="privacy" locale="en" />;
}
