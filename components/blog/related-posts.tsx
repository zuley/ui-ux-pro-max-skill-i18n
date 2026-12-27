import type { PostSummary } from '@/lib/content/types';
import { PostCard } from '@/components/blog/post-card';

/**
 * Topic-cluster cross-linking block rendered below blog post bodies so
 * high-traffic articles pass authority to related guides and keep
 * readers exploring inside the site.
 */
export function RelatedPosts({
  posts,
  locale,
  title,
  minReadLabel,
}: {
  posts: PostSummary[];
  locale: string;
  title: string;
  minReadLabel: (n: number) => string;
}) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="related-posts-heading"
      className="mt-14 pt-10 border-t border-gray-200/70 dark:border-white/10"
    >
      <h2
        id="related-posts-heading"
        className="font-heading text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight"
      >
        {title}
      </h2>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            post={post}
            locale={locale}
            minReadLabel={minReadLabel}
          />
        ))}
      </div>
    </section>
  );
}
