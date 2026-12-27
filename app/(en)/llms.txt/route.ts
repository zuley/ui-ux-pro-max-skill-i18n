import { docsNav } from '@/content/docs/nav';
import { docGuides } from '@/content/docs/guides';
import { getAllPosts } from '@/lib/content/blog';
import { listSeries, getSeriesSteps } from '@/lib/content/tutorials';
import {
  absoluteAssetUrl,
  absoluteSiteUrl,
  OFFICIAL_PROJECT_URL,
  SITE_NAME,
  SITE_REPOSITORY_URL,
  SITE_URL,
} from '@/lib/site-config';
import { resolveCatalogMessages, UPSTREAM } from '@/lib/upstream-content';
import enMessages from '@/messages/en.json';

export const dynamic = 'force-static';

function lookupKey(obj: Record<string, unknown>, dottedKey: string): string {
  let cursor: unknown = obj;
  for (const part of dottedKey.split('.')) {
    if (!cursor || typeof cursor !== 'object') return dottedKey;
    cursor = (cursor as Record<string, unknown>)[part];
  }
  return typeof cursor === 'string' ? cursor : dottedKey;
}

export async function GET() {
  const resolved = resolveCatalogMessages(enMessages) as Record<string, unknown>;
  const posts = await getAllPosts('en');
  const seriesList = await listSeries();

  const docLines = docsNav.map((doc) => {
    const title = lookupKey(resolved, doc.titleKey);
    const desc = lookupKey(resolved, doc.descriptionKey);
    return `- [${title}](${absoluteSiteUrl(`/docs/${doc.slug}`, 'en')}): ${desc}`;
  });

  const guideLines = docGuides.map((guide) => {
    const title = lookupKey(resolved, `docs.guides.items.${guide.slug}.h1`);
    const desc = lookupKey(resolved, `docs.guides.items.${guide.slug}.metaDescription`);
    return `- [${title}](${absoluteSiteUrl(`/docs/guides/${guide.slug}`, 'en')}): ${desc}`;
  });

  const tutorialLines: string[] = [];
  for (const s of seriesList) {
    const sTitle = lookupKey(resolved, s.titleKey);
    const sDesc = lookupKey(resolved, s.descriptionKey);
    tutorialLines.push(
      `- [${sTitle}](${absoluteSiteUrl(`/tutorials/${s.slug}`, 'en')}): ${sDesc}`
    );
    const steps = await getSeriesSteps('en', s.slug);
    for (const step of steps) {
      tutorialLines.push(
        `  - [${step.frontmatter.title}](${absoluteSiteUrl(`/tutorials/${s.slug}/${step.stepSlug}`, 'en')}): ${step.frontmatter.summary}`
      );
    }
  }

  const blogLines = posts.map(
    (post) =>
      `- [${post.frontmatter.title}](${absoluteSiteUrl(`/blog/${post.slug}`, 'en')}): ${post.frontmatter.summary}`
  );

  const c = UPSTREAM.counts;

  const content = `# ${SITE_NAME}

> Unofficial multilingual translation and learning resource site for UI UX Pro Max Skill (synced to upstream release ${UPSTREAM.release}, package \`${UPSTREAM.package}@${UPSTREAM.packageVersion}\`). We translate and organize documentation; the original authors maintain the skill, CLI, and datasets at ${OFFICIAL_PROJECT_URL}. This site (${SITE_REPOSITORY_URL}) is independent and not affiliated with or endorsed by the original project.

## Upstream Baseline (${UPSTREAM.release})

UI UX Pro Max Skill gives AI coding assistants (Claude Code, Cursor, Windsurf, GitHub Copilot, Codex, Antigravity, Kiro, Qoder, and others) structured design intelligence:

- ${c.styles} searchable UI styles (${c.activeStyles} active + ${c.supplementalStyles} supplemental)
- ${c.palettes} product-oriented color palettes
- ${c.fonts} curated heading/body font pairings
- ${c.ux} UX and accessibility guidelines
- ${c.charts} chart and data-visualization types
- ${c.stacks} supported technology stacks (${c.stackGuidelines} stack guidelines)
- ${c.reasoning} industry-specific reasoning profiles
- ${c.landing} landing page layout patterns

## Documentation

${docLines.join('\n')}

## AI Assistant Setup Guides

${guideLines.join('\n')}

## Step-by-Step Tutorials

${tutorialLines.join('\n')}

## Blog & Learning Notes

${blogLines.join('\n')}

## Live Design System Examples

- [Design System Examples](${absoluteSiteUrl('/examples', 'en')}): 39+ interactive design system references across industries

## Multilingual Editions

- English: ${absoluteSiteUrl('/', 'en')}
- Chinese (简体中文): ${absoluteSiteUrl('/', 'zh')}
- Vietnamese (Tiếng Việt): ${absoluteSiteUrl('/', 'vi')}
- Japanese (日本語): ${absoluteSiteUrl('/', 'ja')}
- Hindi (हिन्दी): ${absoluteSiteUrl('/', 'hi')}

## Feeds & Index

- Sitemap: ${SITE_URL}/sitemap.xml
- English RSS: ${absoluteAssetUrl('/blog/rss.xml', 'en')}
- Chinese RSS: ${absoluteAssetUrl('/blog/rss.xml', 'zh')}
- Vietnamese RSS: ${absoluteAssetUrl('/blog/rss.xml', 'vi')}
- Japanese RSS: ${absoluteAssetUrl('/blog/rss.xml', 'ja')}
- Hindi RSS: ${absoluteAssetUrl('/blog/rss.xml', 'hi')}
- Upstream Official Repository: ${OFFICIAL_PROJECT_URL}
- Translation Site Repository: ${SITE_REPOSITORY_URL}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
