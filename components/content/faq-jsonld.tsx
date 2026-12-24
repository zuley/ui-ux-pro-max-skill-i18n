export interface FaqQuestionItem {
  q: string;
  a: string;
}

/**
 * Emits Schema.org FAQPage JSON-LD so search engines and answer engines
 * can extract structured question-and-answer pairs from the FAQ doc page.
 */
export function FaqJsonLd({ items }: { items: FaqQuestionItem[] }) {
  if (items.length === 0) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const json = JSON.stringify(schema).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
