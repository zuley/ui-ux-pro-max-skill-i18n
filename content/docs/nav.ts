export type DocSlug =
  | 'getting-started'
  | 'design-system-generator'
  | 'cli-reference'
  | 'examples'
  | 'faq';

export type DocsNavItem = {
  slug: DocSlug;
  titleKey: string;
  descriptionKey: string;
  metaTitleKey?: string;
  metaDescriptionKey?: string;
};

export const docsNav: DocsNavItem[] = [
  {
    slug: 'getting-started',
    titleKey: 'docs.nav.gettingStarted.title',
    descriptionKey: 'docs.nav.gettingStarted.description',
    metaTitleKey: 'docs.seo.gettingStarted.metaTitle',
    metaDescriptionKey: 'docs.seo.gettingStarted.metaDescription',
  },
  {
    slug: 'design-system-generator',
    titleKey: 'docs.nav.designSystemGenerator.title',
    descriptionKey: 'docs.nav.designSystemGenerator.description',
  },
  {
    slug: 'cli-reference',
    titleKey: 'docs.nav.cliReference.title',
    descriptionKey: 'docs.nav.cliReference.description',
    metaTitleKey: 'docs.seo.cliReference.metaTitle',
    metaDescriptionKey: 'docs.seo.cliReference.metaDescription',
  },
  {
    slug: 'examples',
    titleKey: 'docs.nav.examples.title',
    descriptionKey: 'docs.nav.examples.description',
    metaTitleKey: 'docs.seo.examples.metaTitle',
    metaDescriptionKey: 'docs.seo.examples.metaDescription',
  },
  {
    slug: 'faq',
    titleKey: 'docs.nav.faq.title',
    descriptionKey: 'docs.nav.faq.description',
  },
];
