'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { ChevronDown, Moon, Rocket, SlidersHorizontal, Sun } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { docPath } from '@/lib/locale-path';
import { DEMO_BASE_URL } from '@/lib/site-config';
import type { Demo } from '@/lib/gallery';
import Image from 'next/image';
import { examplesPath } from '@/lib/locale-path';

const PromptModal = dynamic(() =>
  import('@/components/prompt-modal').then((module) => module.PromptModal)
);

const CATEGORY_KEY_MAP: Record<string, string> = {
  All: 'all',
  SaaS: 'saas',
  'AI/Chatbot': 'aiChatbot',
  'E-commerce': 'ecommerce',
  'Fintech/Crypto': 'fintechCrypto',
  Healthcare: 'healthcare',
  Creative: 'creative',
  Education: 'education',
  'Real Estate': 'realEstate',
  Gaming: 'gaming',
  'Food & Restaurant': 'foodRestaurant',
  Fitness: 'fitness',
  Travel: 'travel',
  'NFT/Web3': 'nftWeb3',
  'Beauty/Spa': 'beautySpa',
  'Developer Tools': 'developerTools',
  Entertainment: 'entertainment',
  Legal: 'legal',
  Events: 'events',
  'Pet Services': 'petServices',
  Other: 'other',
};

export function Gallery({
  demos,
  preview = false,
  pageHeading = false
}: {
  demos: Demo[];
  preview?: boolean;
  pageHeading?: boolean;
}) {
  const t = useTranslations('gallery');
  const locale = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeMode, setActiveMode] = useState<'All Modes' | 'Light' | 'Dark'>('All Modes');
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<{ title: string; content: string } | null>(null);

  const getCategoryLabel = (cat: string) => {
    const key = CATEGORY_KEY_MAP[cat];
    return key ? t(`categories.${key}`) : cat;
  };

  const getModeLabel = (mode: 'All Modes' | 'Light' | 'Dark') => {
    if (mode === 'All Modes') return t('mode.all');
    if (mode === 'Light') return t('mode.light');
    return t('mode.dark');
  };

  const categories = useMemo(() => {
    const list: string[] = ['All'];
    for (const d of demos) {
      if (!list.includes(d.category)) list.push(d.category);
    }
    return list;
  }, [demos]);

  const modes: Array<'All Modes' | 'Light' | 'Dark'> = ['All Modes', 'Light', 'Dark'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demos.filter((demo) => {
      const categoryMatch = activeCategory === 'All' || demo.category === activeCategory;
      const modeMatch =
        activeMode === 'All Modes' ||
        (activeMode === 'Light' && demo.mode === 'light') ||
        (activeMode === 'Dark' && demo.mode === 'dark');
      const catKey = CATEGORY_KEY_MAP[demo.category];
      const localizedCat = (catKey ? t(`categories.${catKey}`) : demo.category).toLowerCase();
      const queryMatch =
        !q ||
        demo.name.toLowerCase().includes(q) ||
        demo.category.toLowerCase().includes(q) ||
        localizedCat.includes(q) ||
        demo.style.toLowerCase().includes(q) ||
        demo.prompt.toLowerCase().includes(q);
      return categoryMatch && modeMatch && queryMatch;
    });
  }, [activeCategory, activeMode, demos, query, t]);

  const shown = preview ? demos.slice(0, 6) : filtered;

  const stats = useMemo(() => {
    const total = demos.length;
    const categoriesCount = categories.length - 1;
    const lightCount = demos.filter((d) => d.mode === 'light').length;
    const darkCount = demos.filter((d) => d.mode === 'dark').length;
    return { total, categoriesCount, lightCount, darkCount };
  }, [categories.length, demos]);

  return (
    <section id="styles" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-10 sm:mb-16">
        {pageHeading ? (
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h1>
        ) : (
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h2>
        )}
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">{t('subtitle')}</p>
      </div>

      {!preview ? <div className="flex flex-col gap-4 sm:gap-6 mb-8 sm:mb-12">
        <div className="flex items-center justify-center">
          <div className="w-full max-w-xl glass-card px-3 py-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
            </svg>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
              }}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="flex-1 rounded-sm bg-transparent outline-none text-base sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-blue-500"
            />
            {query ? (
              <button
                onClick={() => setQuery('')}
                className="min-h-11 min-w-11 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                aria-label={t('clearSearch')}
              >
                <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          aria-expanded={filtersOpen}
          aria-controls="gallery-filters"
          onClick={() => setFiltersOpen((open) => !open)}
          className="sm:hidden min-h-11 w-full rounded-xl border border-gray-200 bg-white/80 px-4 text-sm font-medium text-gray-800 shadow-sm transition-colors hover:bg-white dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-100 dark:hover:bg-gray-800 flex items-center justify-between cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            {filtersOpen ? t('filters.hide') : t('filters.show')}
          </span>
          <ChevronDown className={`h-4 w-4 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
        </button>

        <div id="gallery-filters" className={`${filtersOpen ? 'flex' : 'hidden'} sm:flex flex-col gap-6`}>
          <div className="flex flex-wrap items-center gap-2 justify-center">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-2">{t('filters.category')}</span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                }}
                className={`min-h-11 sm:min-h-0 px-3 py-2.5 sm:py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 justify-center">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-2">{t('filters.mode')}</span>
            {modes.map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={activeMode === mode}
                onClick={() => {
                  setActiveMode(mode);
                }}
                className={`min-h-11 sm:min-h-0 px-3 py-2.5 sm:py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  activeMode === mode
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {getModeLabel(mode)}
              </button>
            ))}
          </div>
        </div>
      </div> : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {shown.map((demo, index) => {
          const isLcpCandidate = !preview && index < 2;
          const isAboveFoldStandard = !preview && index === 2;
          return (
          <div key={demo.id} className="glass-card overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="relative aspect-video bg-gray-200 dark:bg-gray-800 overflow-hidden">
              <Image
                src={optimizedThumbnailUrl(demo.imageUrl)}
                alt={`${demo.name} — ${demo.style}`}
                fill
                priority={isLcpCandidate}
                fetchPriority={isLcpCandidate ? 'high' : undefined}
                loading={isAboveFoldStandard ? 'eager' : undefined}
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white text-xs px-2 py-1 rounded flex items-center gap-1.5">
                {demo.mode === 'light' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    {t('mode.light')}
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    {t('mode.dark')}
                  </>
                )}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">
                  {getCategoryLabel(demo.category)}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-1">{demo.name}</h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{demo.style}</p>

              <div className="flex items-center gap-2 mb-4 text-xs text-gray-500 dark:text-gray-400">
                <span className="font-medium">{t('colors')}</span>
                <ColorDot name={t('colorRoles.primary')} hex={demo.primary_color} />
                <ColorDot name={t('colorRoles.secondary')} hex={demo.secondary_color} />
                <ColorDot name={t('colorRoles.cta')} hex={demo.cta_color} />
              </div>

              <div className="flex gap-2">
                <a
                  className="flex-1 btn-primary min-h-11 text-xs py-2 text-center inline-flex items-center justify-center"
                  href={toAbsoluteUrl(demo.url)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  {t('viewDemo')}
                </a>
                <button
                  onClick={() => setSelectedPrompt({ title: demo.name, content: demo.prompt })}
                  className="min-h-11 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  {t('showPrompt')}
                </button>
              </div>
            </div>
          </div>
          );
        })}
      </div>

      <PromptModal
        open={!!selectedPrompt}
        onClose={() => setSelectedPrompt(null)}
        title={selectedPrompt?.title || ''}
        content={selectedPrompt?.content || ''}
      />

      {preview ? (
        <div className="mb-16 flex justify-center">
          <Link href={examplesPath(locale)} className="btn-secondary">
            {t('browseAll')}
          </Link>
        </div>
      ) : <div className="flex flex-col items-center gap-3 mb-16">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {t('showing', { shown: shown.length, total: filtered.length })}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {t('stats', { total: stats.total, categories: stats.categoriesCount, light: stats.lightCount, dark: stats.darkCount })}
        </div>
      </div>}

      {!preview ? <div className="mt-20 text-center glass-card p-8 sm:p-12 max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-orange-500 to-blue-500"></div>
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
            <Rocket className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('readyTitle')}</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">{t('readySubtitle')}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={docPath(locale, 'getting-started')}
            className="btn-primary flex items-center gap-2"
          >
            <Rocket className="w-5 h-5" />
            {t('quickStart')}
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-8 text-sm text-gray-500 dark:text-gray-400">
          {(t.raw('features') as string[]).map((feature, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="text-green-500">✓</span> {feature}
            </span>
          ))}
        </div>
      </div> : null}
    </section>
  );
}

function toAbsoluteUrl(url: string) {
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${DEMO_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function optimizedThumbnailUrl(url: string) {
  if (url.startsWith('/thumbnails/') && url.endsWith('.png')) {
    return url.replace(/\.png$/, '.avif');
  }
  return toAbsoluteUrl(url);
}

function ColorDot({ name, hex }: { name: string; hex: string }) {
  return (
    <span className="group relative">
      <span className="inline-block w-3 h-3 rounded-full border border-white/60 shadow-sm" style={{ backgroundColor: hex }}></span>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-1.5 py-0.5 bg-gray-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {name}: {hex}
      </span>
    </span>
  );
}
