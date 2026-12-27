import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Footer } from '@/components/footer';
import { Gallery } from '@/components/gallery';
import { Navbar } from '@/components/navbar';
import { getGalleryDemos } from '@/lib/gallery';
import { docPath, tutorialsIndexPath } from '@/lib/locale-path';

export async function ExamplesPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'gallery' });
  const guideItems = t.raw('usageGuide.items') as {
    title: string;
    body: string;
  }[];

  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-300 dark:bg-[#0F172A]">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="pt-24 outline-none sm:pt-28">
        <Gallery demos={getGalleryDemos()} pageHeading />

        <section
          aria-labelledby="examples-usage-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
        >
          <div className="glass-card p-6 sm:p-8">
            <h2
              id="examples-usage-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t('usageGuide.title')}
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('usageGuide.lead')}
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {guideItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-black/20 p-5"
                >
                  <h3 className="font-heading text-base font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              <Link
                href={docPath(locale, 'design-system-generator')}
                className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3.5 py-2 font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
              >
                {t('usageGuide.dsgLink')}
              </Link>
              <Link
                href={docPath(locale, 'cli-reference')}
                className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3.5 py-2 font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
              >
                {t('usageGuide.cliLink')}
              </Link>
              <Link
                href={tutorialsIndexPath(locale)}
                className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3.5 py-2 font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
              >
                {t('usageGuide.tutorialsLink')}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
