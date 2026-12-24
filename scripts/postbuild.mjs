#!/usr/bin/env node

// Static-export & SEO guardrails. Keep this script validation-only.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const outDir = path.join(rootDir, 'out');
const upstream = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'lib/upstream-content.json'), 'utf8')
);

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

if (fs.existsSync(path.join(outDir, 'en'))) {
  fail('out/en exists. Use prefixedLocales in app/[locale] generateStaticParams.');
}

const requiredFiles = [
  '_headers',
  '_redirects',
  'robots.txt',
  'sitemap.xml',
  'ads.txt',
  'llms.txt',
  'icon.png',
  'apple-icon.png',
  'search-index.json',
  'zh/search-index.json',
  'vi/search-index.json',
  'ja/search-index.json',
  'hi/search-index.json',
  'blog/rss.xml',
  'zh/blog/rss.xml',
  'vi/blog/rss.xml',
  'ja/blog/rss.xml',
  'hi/blog/rss.xml',
];

for (const requiredFile of requiredFiles) {
  if (!fs.existsSync(path.join(outDir, requiredFile))) {
    fail(`Missing required export artifact: out/${requiredFile}`);
  }
}

// Validate llms.txt identity & upstream baseline sync.
const llmsTxt = fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8');
if (
  !llmsTxt.includes('Unofficial') ||
  !llmsTxt.includes(upstream.release) ||
  !llmsTxt.includes(`${upstream.counts.styles} searchable UI styles`) ||
  !llmsTxt.includes(`${upstream.counts.palettes} product-oriented color palettes`)
) {
  fail('llms.txt is out of sync with upstream-content.json or missing unofficial identity.');
}

// Validate RSS self links (must not end with a trailing slash).
for (const rssRel of [
  'blog/rss.xml',
  'zh/blog/rss.xml',
  'vi/blog/rss.xml',
  'ja/blog/rss.xml',
  'hi/blog/rss.xml',
]) {
  const rssXml = fs.readFileSync(path.join(outDir, rssRel), 'utf8');
  const selfMatch = rssXml.match(/<atom:link\s+href="([^"]+)"\s+rel="self"/);
  if (!selfMatch) {
    fail(`RSS feed ${rssRel} is missing <atom:link rel="self">.`);
  }
  if (selfMatch[1].endsWith('/')) {
    fail(`RSS feed ${rssRel} has trailing slash on atom:link self URL: ${selfMatch[1]}`);
  }
}

// Validate sitemap.xml URLs and lastmod coverage.
const sitemap = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8');
if (/ui-ux-pro-max-skill\.com\/en(?:\/|<)/.test(sitemap)) {
  fail('sitemap.xml contains duplicate /en URLs.');
}
if (!sitemap.includes('<loc>https://ui-ux-pro-max-skill.com/examples/</loc>')) {
  fail('sitemap.xml is missing the examples index.');
}
const locMatches = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)];
const lastModMatches = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)];
if (locMatches.length === 0 || locMatches.length !== lastModMatches.length) {
  fail(
    `sitemap.xml lastmod coverage mismatch: ${locMatches.length} <loc> vs ${lastModMatches.length} <lastmod>.`
  );
}
for (const match of locMatches) {
  if (!match[1].endsWith('/')) {
    fail(`sitemap.xml contains a redirecting non-trailing-slash URL: ${match[1]}`);
  }
}

function walk(dir, predicate, output = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(filePath, predicate, output);
    else if (predicate(filePath)) output.push(filePath);
  }
  return output;
}

const htmlFiles = walk(outDir, (filePath) => filePath.endsWith('.html'));
const brokenLinks = [];
const nonTrailingSlashLinks = [];
let internalLinkCount = 0;

for (const htmlFile of htmlFiles) {
  const html = fs.readFileSync(htmlFile, 'utf8');
  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const rawHref = match[1].split('#')[0].split('?')[0];
    if (!rawHref || rawHref.startsWith('/_next/')) continue;
    internalLinkCount++;

    let href = rawHref;
    try {
      href = decodeURI(rawHref);
    } catch {
      // Keep raw path so missing target fails clearly below.
    }

    const direct = path.join(outDir, href);
    const isDirectFile = fs.existsSync(direct) && fs.statSync(direct).isFile();
    const isHtmlFile = fs.existsSync(`${direct}.html`);
    const isDirIndex = fs.existsSync(path.join(direct, 'index.html'));

    if (!isDirectFile && !isHtmlFile && !isDirIndex) {
      brokenLinks.push(`${path.relative(outDir, htmlFile)} -> ${rawHref}`);
    } else if (!isDirectFile && isDirIndex && !rawHref.endsWith('/')) {
      nonTrailingSlashLinks.push(`${path.relative(outDir, htmlFile)} -> ${rawHref}`);
    }
  }
}

if (brokenLinks.length > 0) {
  fail(`Broken internal links:\n${brokenLinks.slice(0, 20).join('\n')}`);
}
if (nonTrailingSlashLinks.length > 0) {
  fail(
    `Internal page links missing trailing slash (causes 308 redirect):\n${nonTrailingSlashLinks
      .slice(0, 20)
      .join('\n')}`
  );
}

const notFoundHtml = fs.readFileSync(path.join(outDir, '404.html'), 'utf8');
if (
  !notFoundHtml.includes('This route wandered off the design system.') ||
  !notFoundHtml.includes('href="/docs/getting-started/"') ||
  !notFoundHtml.includes('href="/examples/"')
) {
  fail('Custom 404 page or its recovery links are missing from the static export.');
}

const headers = fs.readFileSync(path.join(outDir, '_headers'), 'utf8');
for (const imagePath of ['/opengraph-image', '/twitter-image', '/icon.png', '/apple-icon.png']) {
  if (!headers.includes(`${imagePath}\n  Content-Type: image/png`)) {
    fail(`Missing image/png response header for ${imagePath}.`);
  }
}
if (!headers.includes('/thumbnails/*\n  Content-Type: image/avif')) {
  fail('Missing AVIF response headers for optimized thumbnails.');
}
const fundingChoicesOrigin = 'https://fundingchoicesmessages.google.com';
if (headers.split(fundingChoicesOrigin).length - 1 < 3) {
  fail('CSP must allow Funding Choices in script-src, connect-src, and frame-src.');
}
for (const sodarOrigin of [
  'https://ep1.adtrafficquality.google',
  'https://ep2.adtrafficquality.google',
]) {
  if (headers.split(sodarOrigin).length - 1 < 3) {
    fail(`CSP must allow SODAR in script-src, connect-src, and frame-src: ${sodarOrigin}`);
  }
}

const thumbnailDir = path.join(outDir, 'thumbnails');
const optimizedThumbnails = fs.existsSync(thumbnailDir)
  ? walk(thumbnailDir, (filePath) => filePath.endsWith('.avif'))
  : [];
if (optimizedThumbnails.length !== 39) {
  fail(`Expected 39 optimized AVIF thumbnails, found ${optimizedThumbnails.length}.`);
}

const examplesHtml = fs.readFileSync(path.join(outDir, 'examples/index.html'), 'utf8');
const renderedExampleThumbnails = [
  ...examplesHtml.matchAll(/<img[^>]+src="\/thumbnails\/[^"]+\.avif"[^>]*>/g),
];
if (renderedExampleThumbnails.length !== 39) {
  fail(
    `Examples page must statically render all 39 AVIF thumbnails for SEO indexing, found ${renderedExampleThumbnails.length}.`
  );
}
const highPriorityImgs = renderedExampleThumbnails.filter((m) =>
  /fetchPriority="high"|fetchpriority="high"/i.test(m[0])
);
if (highPriorityImgs.length < 1 || highPriorityImgs.length > 2) {
  fail(
    `Examples page should elevate 1-2 LCP thumbnail images with fetchpriority="high", found ${highPriorityImgs.length}.`
  );
}

const nonContentPages = new Set([
  '404.html',
  '404/index.html',
  '_not-found/index.html',
]);
const invalidAdSensePages = [];
const seoErrors = [];
const seenTitles = new Map();
let monetizedPageCount = 0;

for (const htmlFile of htmlFiles) {
  const relativePath = path.relative(outDir, htmlFile);
  const html = fs.readFileSync(htmlFile, 'utf8');
  if (nonContentPages.has(relativePath) || html.includes('NEXT_REDIRECT;')) continue;

  const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>') + '</head>'.length);
  const adSensePreloads = (head.match(/<link\b[^>]*>/g) ?? []).filter(
    (tag) =>
      tag.includes('rel="preload"') &&
      tag.includes('as="script"') &&
      /href="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-\d+"/.test(tag)
  );
  if (adSensePreloads.length !== 1) {
    invalidAdSensePages.push(relativePath);
  } else {
    monetizedPageCount++;
  }

  // Per-page SEO assertions
  const titleMatch = head.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch) {
    seoErrors.push(`${relativePath}: missing <title>`);
  } else {
    const prev = seenTitles.get(titleMatch[1]);
    if (prev) {
      seoErrors.push(`${relativePath}: duplicate <title> "${titleMatch[1]}" (also on ${prev})`);
    } else {
      seenTitles.set(titleMatch[1], relativePath);
    }
  }

  if (!/<meta name="description" content="[^"]+"/.test(head)) {
    seoErrors.push(`${relativePath}: missing <meta name="description">`);
  }
  if (/\[\[[a-zA-Z]+\]\]/.test(html)) {
    seoErrors.push(`${relativePath}: contains unresolved [[catalog]] token`);
  }

  const canonMatch = head.match(/<link rel="canonical" href="([^"]+)"/);
  const ogUrlMatch = head.match(/<meta property="og:url" content="([^"]+)"/);
  if (!canonMatch || !canonMatch[1].endsWith('/')) {
    seoErrors.push(`${relativePath}: missing or non-trailing-slash canonical`);
  } else if (!ogUrlMatch || ogUrlMatch[1] !== canonMatch[1]) {
    seoErrors.push(
      `${relativePath}: og:url (${ogUrlMatch?.[1] ?? 'NONE'}) !== canonical (${canonMatch[1]})`
    );
  }

  if (!head.includes('property="og:title"') || !head.includes('property="og:description"')) {
    seoErrors.push(`${relativePath}: missing og:title or og:description`);
  }
  if (!head.includes('property="og:image"') || !head.includes('name="twitter:image"')) {
    seoErrors.push(`${relativePath}: missing og:image or twitter:image`);
  }
  if (!/<meta property="og:locale" content="[a-z]{2}_[A-Z]{2}"/.test(head)) {
    seoErrors.push(`${relativePath}: missing or non-standard og:locale`);
  }
  if (!head.includes('max-image-preview:large')) {
    seoErrors.push(`${relativePath}: missing googlebot max-image-preview:large`);
  }

  const hreflangs = [...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)"/g)];
  if (hreflangs.length !== 6) {
    seoErrors.push(`${relativePath}: expected 6 hrefLang links, found ${hreflangs.length}`);
  }

  const rssLinkMatch = head.match(
    /<link rel="alternate" type="application\/rss\+xml" href="([^"]+)"/
  );
  if (!rssLinkMatch || rssLinkMatch[1].endsWith('/')) {
    seoErrors.push(`${relativePath}: missing or trailing-slash RSS autodiscovery link`);
  }

  // Validate JSON-LD syntax and Article author requirement
  for (const ldMatch of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let parsed;
    try {
      parsed = JSON.parse(ldMatch[1]);
    } catch {
      seoErrors.push(`${relativePath}: invalid JSON-LD syntax`);
      continue;
    }
    const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
    for (const node of nodes) {
      if ((node['@type'] === 'Article' || node['@type'] === 'TechArticle') && !node.author) {
        seoErrors.push(`${relativePath}: ${node['@type']} JSON-LD missing top-level author`);
      }
    }
  }
}

if (invalidAdSensePages.length > 0) {
  fail(
    `AdSense must appear exactly once as a Next-managed script preload:\n${invalidAdSensePages.slice(0, 20).join('\n')}`
  );
}

if (seoErrors.length > 0) {
  fail(`SEO validation failed (${seoErrors.length} issues):\n${seoErrors.slice(0, 25).join('\n')}`);
}

console.log(
  `✅ Static export & SEO validated: ${htmlFiles.length} HTML files, ${monetizedPageCount} content pages, ${internalLinkCount} internal links, 0 SEO/OG/JSON-LD/RSS regressions`
);
