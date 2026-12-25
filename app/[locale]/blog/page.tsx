import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Rss } from 'lucide-react';
import { prefixedLocales } from '@/i18n/routing';
import { getAllPosts, getAllTags } from '@/lib/content/blog';
import { localePath } from '@/lib/locale-path';
import type { Locale } from '@/lib/content/types';
import { PostCard } from '@/components/blog/post-card';
import { TagFilter } from '@/components/blog/tag-filter';
import { BreadcrumbJsonLd } from '@/components/content/breadcrumb-jsonld';
import { CollectionJsonLd } from '@/components/content/collection-jsonld';
import { buildPageMetadata } from '@/lib/metadata';
import { formatSectionTitle } from '@/lib/seo';
import { absoluteSiteUrl } from '@/lib/site-config';

const FEATURED_SLUGS = [
  'avoiding-ai-slop',
  'glassmorphism-neumorphism-flat',
  'dark-mode-thats-actually-dark',
] as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  // English is served at the root by app/(en) — never emit /en/* here.
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return buildPageMetadata({
    title: formatSectionTitle(t('blog.metaTitle'), locale),
    description: t('blog.metaDescription'),
    path: '/blog',
    locale,
  });
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const typedLocale = locale as Locale;
  const [posts, tags, t] = await Promise.all([
    getAllPosts(typedLocale),
    getAllTags(typedLocale),
    getTranslations({ locale }),
  ]);

  const postBySlug = new Map(posts.map((p) => [p.slug, p]));
  const featuredPosts = FEATURED_SLUGS.map((slug) => postBySlug.get(slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: t('navbar.home'), url: absoluteSiteUrl('/', locale) },
          { name: t('navbar.blog'), url: absoluteSiteUrl('/blog', locale) },
        ]}
      />
      <CollectionJsonLd
        url={absoluteSiteUrl('/blog', locale)}
        name={t('blog.metaTitle')}
        description={t('blog.metaDescription')}
        inLanguage={locale}
        items={posts.map((post) => ({
          name: post.frontmatter.title,
          url: absoluteSiteUrl(`/blog/${post.slug}`, locale),
          description: post.frontmatter.summary,
        }))}
      />

      <header className="mb-10 flex items-start justify-between gap-4 sm:gap-6">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
            {t('blog.title')}
          </h1>
          <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">
            {t('blog.subtitle')}
          </p>
        </div>
        <a
          href={localePath(locale, '/blog/rss.xml')}
          className="inline-flex shrink-0 items-center gap-1.5 pt-2 text-sm text-gray-500 hover:text-orange-500 dark:text-gray-400 transition-colors"
          aria-label="RSS feed"
        >
          <Rss className="w-4 h-4" />
          RSS
        </a>
      </header>

      {featuredPosts.length > 0 ? (
        <section
          aria-labelledby="featured-guides-heading"
          className="mb-12 rounded-2xl border border-indigo-200/70 dark:border-indigo-400/20 bg-gradient-to-br from-indigo-50/60 via-white to-fuchsia-50/40 dark:from-indigo-500/10 dark:via-white/[0.02] dark:to-fuchsia-500/5 p-5 sm:p-6"
        >
          <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            {t('blog.featuredEyebrow')}
          </div>
          <h2
            id="featured-guides-heading"
            className="mt-1 font-heading text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight"
          >
            {t('blog.featuredTitle')}
          </h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredPosts.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                locale={locale}
                minReadLabel={(n) => t('blog.minRead', { n })}
              />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="all-posts-heading">
        <h2
          id="all-posts-heading"
          className="mb-5 font-heading text-lg font-semibold text-gray-900 dark:text-white"
        >
          {t('blog.allPostsTitle')}
        </h2>
        <TagFilter
          posts={posts}
          tags={tags}
          locale={locale}
          allLabel={t('blog.allTags')}
          emptyLabel={t('blog.empty')}
          minReadLabel={t('blog.minRead', { n: '{n}' })}
        />
      </section>
    </main>
  );
}
