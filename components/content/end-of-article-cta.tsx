import Link from 'next/link';
import { ArrowRight, ExternalLink, Rss } from 'lucide-react';
import { blogIndexPath, docPath, localePath } from '@/lib/locale-path';
import { OFFICIAL_PROJECT_URL } from '@/lib/site-config';

/**
 * Block shown at the bottom of every blog post. Guides engaged readers
 * first to the in-site installation guide (preserving session depth and
 * passing internal link equity), while keeping clear attribution to the
 * upstream GitHub repository, RSS feed, and blog index.
 */
export function EndOfArticleCta({
  locale,
  eyebrow,
  title,
  description,
  installLabel,
  upstreamLabel,
  rssLabel,
  moreLabel,
  upstreamHref = OFFICIAL_PROJECT_URL,
}: {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  installLabel: string;
  upstreamLabel: string;
  rssLabel: string;
  moreLabel: string;
  upstreamHref?: string;
}) {
  return (
    <aside className="mt-14 mb-4 rounded-2xl border border-gray-200/70 dark:border-white/10 bg-gradient-to-br from-indigo-50/80 via-white to-fuchsia-50/60 dark:from-indigo-500/10 dark:via-white/[0.02] dark:to-fuchsia-500/10 p-7 sm:p-9">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
        {eyebrow}
      </div>
      <h2 className="mt-2 font-heading text-2xl sm:text-[26px] font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-[1.65] text-gray-700 dark:text-gray-300 max-w-[58ch]">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href={docPath(locale, 'cli-reference')}
          className="inline-flex items-center gap-2 rounded-lg bg-gray-900 dark:bg-white px-4 py-2.5 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors cursor-pointer"
        >
          {installLabel}
          <ArrowRight className="w-4 h-4" />
        </Link>

        <a
          href={upstreamHref}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3.5 py-2.5 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          {upstreamLabel}
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <a
          href={localePath(locale, '/blog/rss.xml')}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-orange-600 dark:hover:text-orange-300 transition-colors cursor-pointer"
        >
          <Rss className="w-3.5 h-3.5" />
          {rssLabel}
        </a>

        <Link
          href={blogIndexPath(locale)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          {moreLabel}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </aside>
  );
}
