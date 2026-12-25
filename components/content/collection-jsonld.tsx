export interface CollectionListItem {
  name: string;
  url: string;
  description?: string;
}

/**
 * Emits a Schema.org CollectionPage with an embedded ItemList so search
 * engines can understand structured index pages (/blog/, /tutorials/,
 * /tutorials/[series]/) and their ordered child items.
 */
export function CollectionJsonLd({
  url,
  name,
  description,
  inLanguage,
  items,
}: {
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  items: CollectionListItem[];
}) {
  if (items.length === 0) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name,
    description,
    inLanguage,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
        ...(item.description ? { description: item.description } : {}),
      })),
    },
  };

  const json = JSON.stringify(schema).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
