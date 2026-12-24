import siteCopy from '@/lib/site-copy.json';
import { UPSTREAM } from '@/lib/upstream-content';
import {
  absoluteSiteUrl,
  OFFICIAL_PROJECT_URL,
  SITE_ICON_URL,
  SITE_NAME,
  SITE_PUBLISHER_NAME,
  SITE_REPOSITORY_URL,
  SITE_URL,
} from '@/lib/site-config';

/**
 * Emits WebSite + Organization + SoftwareApplication JSON-LD on the
 * homepage. Keeps this translation website separate from the upstream
 * software it describes.
 */
export function SiteJsonLd({ locale = 'en' }: { locale?: string }) {
  const homepageUrl = absoluteSiteUrl('/', locale);
  const localizedCopy =
    siteCopy[locale as keyof typeof siteCopy] ?? siteCopy.en;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${homepageUrl}#website`,
        url: homepageUrl,
        name: SITE_NAME,
        description: localizedCopy.identity,
        inLanguage: locale,
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: { '@id': `${OFFICIAL_PROJECT_URL}#software` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_PUBLISHER_NAME,
        url: SITE_URL,
        sameAs: [SITE_REPOSITORY_URL],
        logo: {
          '@type': 'ImageObject',
          url: SITE_ICON_URL,
          width: 512,
          height: 512,
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${OFFICIAL_PROJECT_URL}#software`,
        name: 'UI UX Pro Max Skill',
        url: OFFICIAL_PROJECT_URL,
        sameAs: [OFFICIAL_PROJECT_URL],
        softwareVersion: UPSTREAM.packageVersion,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: `Upstream design guidance: ${UPSTREAM.counts.styles} searchable styles (${UPSTREAM.counts.activeStyles} active), ${UPSTREAM.counts.palettes} palettes, ${UPSTREAM.counts.fonts} font pairings and ${UPSTREAM.counts.stacks} stacks.`,
        featureList: [
          `${UPSTREAM.counts.styles} searchable styles (${UPSTREAM.counts.activeStyles} active)`,
          `${UPSTREAM.counts.palettes} color palettes`,
          `${UPSTREAM.counts.fonts} font pairings`,
          `${UPSTREAM.counts.ux} UX guidelines`,
          `${UPSTREAM.counts.stacks} technology stacks`,
          `${UPSTREAM.counts.charts} chart types`,
          `${UPSTREAM.counts.reasoning} industry reasoning profiles`,
        ],
      },
    ],
  };

  const json = JSON.stringify(websiteSchema).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
