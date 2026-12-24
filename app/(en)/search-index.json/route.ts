import { buildSearchIndex } from '@/lib/search-index';

export const dynamic = 'force-static';

export async function GET() {
  const items = await buildSearchIndex('en');
  return Response.json(items);
}
