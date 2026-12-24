const CJK_LOCALES = new Set(['zh', 'ja']);

const LOCALE_LABELS: Record<string, string> = {
  zh: '中文',
  vi: 'Tiếng Việt',
  ja: '日本語',
  hi: 'हिन्दी',
};

/**
 * Keep search-result descriptions concise without cutting mid-word or
 * letting CJK double-width characters overflow SERP pixel budgets.
 */
export function toMetaDescription(
  text: string,
  localeOrMaxLength: string | number = 'en'
): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const isCjk =
    typeof localeOrMaxLength === 'string' && CJK_LOCALES.has(localeOrMaxLength);
  const maxLength =
    typeof localeOrMaxLength === 'number'
      ? localeOrMaxLength
      : isCjk
        ? 110
        : localeOrMaxLength === 'hi'
          ? 140
          : 155;

  if (normalized.length <= maxLength) return normalized;

  const candidate = normalized.slice(0, maxLength - 1).trimEnd();
  const minCut = Math.floor(maxLength * 0.65);

  if (isCjk) {
    let bestBoundary = -1;
    for (const mark of ['。', '！', '？', '；', '，', '、', ' ']) {
      const idx = candidate.lastIndexOf(mark);
      if (idx >= minCut && idx > bestBoundary) {
        bestBoundary = mark === ' ' ? idx : idx + 1;
      }
    }
    const safeCut = (bestBoundary >= minCut ? candidate.slice(0, bestBoundary) : candidate)
      .replace(/[，、；：\s]+$/, '');
    return `${safeCut}…`;
  }

  const lastSpace = candidate.lastIndexOf(' ');
  const safeCut =
    lastSpace >= Math.floor(maxLength * 0.7)
      ? candidate.slice(0, lastSpace).replace(/[,;:\s]+$/, '')
      : candidate;
  return `${safeCut}…`;
}

/**
 * Formats section/doc/legal titles with the site suffix and disambiguates
 * ASCII-only titles (such as "Blog" or "FAQ") on non-English locales so
 * cross-locale pages never share identical <title> tags.
 */
export function formatSectionTitle(
  pageTitle: string,
  locale = 'en',
  siteSuffix = 'UI UX Pro Max Skill'
): string {
  const trimmed = pageTitle.trim();
  const isAsciiOnly = /^[\x00-\x7F]+$/.test(trimmed);
  const localeLabel = locale !== 'en' ? LOCALE_LABELS[locale] : undefined;
  const localizedHeading =
    isAsciiOnly && localeLabel
      ? locale === 'ja' || locale === 'zh'
        ? `${trimmed}（${localeLabel}）`
        : `${trimmed} (${localeLabel})`
      : trimmed;

  return `${localizedHeading} | ${siteSuffix}`;
}
