import type { Metadata } from 'next';
import LocalizedDocGuidePage, {
  generateMetadata as generateLocalizedMetadata,
} from '@/app/[locale]/docs/guides/[tool]/page';
import { docGuides } from '@/content/docs/guides';

type PageParams = { tool: string };

export function generateStaticParams() {
  return docGuides.map((guide) => ({ tool: guide.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  return generateLocalizedMetadata({
    params: params.then(({ tool }) => ({ locale: 'en', tool })),
  });
}

export default function DocGuidePage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  return (
    <LocalizedDocGuidePage
      params={params.then(({ tool }) => ({ locale: 'en', tool }))}
    />
  );
}
