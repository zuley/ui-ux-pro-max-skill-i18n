import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { docsNav } from '@/content/docs/nav';
import { docGuides } from '@/content/docs/guides';
import { listAllSlugs, getAllPosts } from '@/lib/content/blog';
import { listSeries, getSeriesSteps } from '@/lib/content/tutorials';
import type { Locale, PostSummary, TutorialStepSummary } from '@/lib/content/types';
import { absoluteSiteUrl } from '@/lib/site-config';
import { UPSTREAM } from '@/lib/upstream-content';

// Required when next.config.ts uses output: 'export'. Without it the
// sitemap route is treated as dynamic and the build fails.
export const dynamic = 'force-static';

const BASELINE_DATE = new Date(UPSTREAM.checkedAt);
const DOCS_REFRESHED_DATE = new Date('2026-12-27');
const LEGAL_IDENTITY_UPDATED = new Date('2026-11-03');
const LEGAL_POLICY_UPDATED = new Date('2026-05-04');

function alternatesFor(path: string): {
  languages: Record<string, string>;
} {
  const languages: Record<string, string> = {
    // Fallback for users whose language isn't supported — the en root.
    'x-default': absoluteSiteUrl(path, routing.defaultLocale),
  };
  for (const l of routing.locales) {
    languages[l] = absoluteSiteUrl(path, l);
  }
  return { languages };
}

function resolveDate(frontmatter: {
  updated?: string;
  reviewedAt?: string;
  date: string;
}): Date {
  return new Date(frontmatter.updated ?? frontmatter.reviewedAt ?? frontmatter.date);
}

function latestDate(dates: Date[], fallback: Date): Date {
  if (dates.length === 0) return fallback;
  return new Date(Math.max(...dates.map((d) => d.getTime())));
}

/**
 * Static sitemap covering every route the export emits — home, legal,
 * docs, blog, tutorials, and examples — across all locales with
 * locale-accurate lastModified timestamps.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const locales = routing.locales as readonly Locale[];

  const slugs = await listAllSlugs();
  const series = await listSeries();

  // Preload localized blog posts and tutorial steps once per locale.
  const postsByLocale = new Map<Locale, Map<string, PostSummary>>();
  const latestBlogDateByLocale = new Map<Locale, Date>();
  for (const locale of locales) {
    const posts = await getAllPosts(locale);
    postsByLocale.set(locale, new Map(posts.map((p) => [p.slug, p])));
    latestBlogDateByLocale.set(
      locale,
      latestDate(
        posts.map((p) => resolveDate(p.frontmatter)),
        BASELINE_DATE
      )
    );
  }

  const stepsByLocaleAndSeries = new Map<string, TutorialStepSummary[]>();
  const latestTutorialDateByLocale = new Map<Locale, Date>();
  for (const locale of locales) {
    const localeStepDates: Date[] = [];
    for (const s of series) {
      const steps = await getSeriesSteps(locale, s.slug);
      stepsByLocaleAndSeries.set(`${locale}:${s.slug}`, steps);
      for (const step of steps) {
        localeStepDates.push(resolveDate(step.frontmatter));
      }
    }
    latestTutorialDateByLocale.set(
      locale,
      latestDate(localeStepDates, BASELINE_DATE)
    );
  }

  // Marketing + legal routes — with accurate per-section lastModified.
  const staticPaths: {
    path: string;
    priority: number;
    freq: MetadataRoute.Sitemap[number]['changeFrequency'];
    lastModFor: (locale: Locale) => Date;
  }[] = [
    {
      path: '/',
      priority: 1.0,
      freq: 'weekly',
      lastModFor: (locale) =>
        latestDate(
          [
            BASELINE_DATE,
            latestBlogDateByLocale.get(locale) ?? BASELINE_DATE,
            latestTutorialDateByLocale.get(locale) ?? BASELINE_DATE,
          ],
          BASELINE_DATE
        ),
    },
    {
      path: '/about',
      priority: 0.5,
      freq: 'monthly',
      lastModFor: () => LEGAL_IDENTITY_UPDATED,
    },
    {
      path: '/contact',
      priority: 0.4,
      freq: 'yearly',
      lastModFor: () => LEGAL_IDENTITY_UPDATED,
    },
    {
      path: '/privacy',
      priority: 0.3,
      freq: 'yearly',
      lastModFor: () => LEGAL_POLICY_UPDATED,
    },
    {
      path: '/terms',
      priority: 0.3,
      freq: 'yearly',
      lastModFor: () => LEGAL_POLICY_UPDATED,
    },
    {
      path: '/blog',
      priority: 0.8,
      freq: 'weekly',
      lastModFor: (locale) => latestBlogDateByLocale.get(locale) ?? BASELINE_DATE,
    },
    {
      path: '/tutorials',
      priority: 0.8,
      freq: 'weekly',
      lastModFor: (locale) =>
        latestTutorialDateByLocale.get(locale) ?? BASELINE_DATE,
    },
    {
      path: '/examples',
      priority: 0.8,
      freq: 'weekly',
      lastModFor: () => BASELINE_DATE,
    },
  ];

  for (const { path, priority, freq, lastModFor } of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: absoluteSiteUrl(path, locale),
        lastModified: lastModFor(locale),
        changeFrequency: freq,
        priority,
        alternates: alternatesFor(path),
      });
    }
  }

  // Docs routes.
  const refreshedDocs = new Set(['getting-started', 'cli-reference', 'examples']);
  for (const doc of docsNav) {
    const path = `/docs/${doc.slug}`;
    const docLastMod = refreshedDocs.has(doc.slug)
      ? DOCS_REFRESHED_DATE
      : BASELINE_DATE;
    for (const locale of locales) {
      entries.push({
        url: absoluteSiteUrl(path, locale),
        lastModified: docLastMod,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: alternatesFor(path),
      });
    }
  }

  // AI assistant setup guides.
  for (const guide of docGuides) {
    const path = `/docs/guides/${guide.slug}`;
    const guideLastMod = new Date(guide.updatedAt);
    for (const locale of locales) {
      entries.push({
        url: absoluteSiteUrl(path, locale),
        lastModified: guideLastMod,
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: alternatesFor(path),
      });
    }
  }

  // Blog posts — per-locale frontmatter timestamps.
  for (const slug of slugs) {
    const path = `/blog/${slug}`;
    for (const locale of locales) {
      const meta = postsByLocale.get(locale)?.get(slug);
      entries.push({
        url: absoluteSiteUrl(path, locale),
        lastModified: meta ? resolveDate(meta.frontmatter) : BASELINE_DATE,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: alternatesFor(path),
      });
    }
  }

  // Tutorials — series landing + each step with locale-accurate timestamps.
  for (const s of series) {
    const seriesPath = `/tutorials/${s.slug}`;
    for (const locale of locales) {
      const steps = stepsByLocaleAndSeries.get(`${locale}:${s.slug}`) ?? [];
      const seriesLastMod = latestDate(
        steps.map((step) => resolveDate(step.frontmatter)),
        BASELINE_DATE
      );
      entries.push({
        url: absoluteSiteUrl(seriesPath, locale),
        lastModified: seriesLastMod,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: alternatesFor(seriesPath),
      });
    }

    for (const stepSlug of s.steps) {
      const stepPath = `/tutorials/${s.slug}/${stepSlug}`;
      for (const locale of locales) {
        const steps = stepsByLocaleAndSeries.get(`${locale}:${s.slug}`) ?? [];
        const matched = steps.find((st) => st.stepSlug === stepSlug);
        entries.push({
          url: absoluteSiteUrl(stepPath, locale),
          lastModified: matched
            ? resolveDate(matched.frontmatter)
            : BASELINE_DATE,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: alternatesFor(stepPath),
        });
      }
    }
  }

  return entries;
}
