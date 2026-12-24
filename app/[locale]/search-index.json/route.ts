import { prefixedLocales } from '@/i18n/routing';
import type { Locale } from '@/lib/content/types';
import { buildSearchIndex } from '@/lib/search-index';

export const dynamic = 'force-static';

export function generateStaticParams() {
  // English search index is emitted at /search-index.json by app/(en) — never emit /en/*.
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const items = await buildSearchIndex(locale as Locale);
  return Response.json(items);
}
