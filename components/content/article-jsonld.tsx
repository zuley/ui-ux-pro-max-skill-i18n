import {
  SITE_ICON_URL,
  SITE_PUBLISHER_NAME,
  SITE_URL,
} from '@/lib/site-config';

/**
 * Renders an Article (or TechArticle) JSON-LD blob inside the page body
 * so crawlers can pick up authored metadata. Kept as plain markup —
 * next/script with `beforeInteractive` only works in root layouts.
 */
export function ArticleJsonLd({
  type = 'Article',
  url,
  title,
  description,
  datePublished,
  dateModified = datePublished,
  contentKind,
  sourceUrl,
  sourceAuthor,
  authorName,
  authorType = 'Person',
  authorUrl,
  inLanguage,
  keywords,
  image,
}: {
  type?: 'Article' | 'TechArticle';
  url: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  contentKind: 'translation' | 'editorial' | 'unverified';
  sourceUrl?: string;
  sourceAuthor?: string;
  authorName: string;
  authorType?: 'Person' | 'Organization';
  authorUrl?: string;
  inLanguage: string;
  keywords?: string[];
  image?: string;
}) {
  const maintainerEntity = {
    '@type': authorType,
    name: authorName,
    ...(authorUrl ? { url: authorUrl } : {}),
  };

  const isAttributedTranslation =
    contentKind === 'translation' && Boolean(sourceAuthor);

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': type,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: title,
    description,
    datePublished,
    dateModified,
    inLanguage,
    author: isAttributedTranslation
      ? {
          '@type': 'Person',
          name: sourceAuthor,
          ...(sourceUrl ? { url: sourceUrl } : {}),
        }
      : maintainerEntity,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_PUBLISHER_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: SITE_ICON_URL,
        width: 512,
        height: 512,
      },
    },
  };

  if (isAttributedTranslation) {
    data.translator = maintainerEntity;
    data.editor = maintainerEntity;
    if (sourceUrl) {
      data.translationOfWork = {
        '@type': 'CreativeWork',
        url: sourceUrl,
        author: { '@type': 'Person', name: sourceAuthor },
      };
    }
  }

  if (keywords && keywords.length > 0) data.keywords = keywords.join(', ');
  if (image) data.image = image;

  // Escape `<` so frontmatter content can never close the <script> tag
  // (e.g. a title containing "</script>") and inject markup.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
