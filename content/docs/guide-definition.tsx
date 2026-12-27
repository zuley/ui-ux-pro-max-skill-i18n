import Link from 'next/link';
import type { TocItem } from '@/components/docs/docs-toc';
import type { FaqQuestionItem } from '@/components/content/faq-jsonld';
import { CodeBlock } from '@/components/tutorial/code-block';
import { Callout } from '@/components/tutorial/callout';
import { getDocGuide, type DocGuideSlug } from '@/content/docs/guides';
import type { Translator } from '@/content/docs/page-definitions';
import {
  blogPostPath,
  docPath,
  examplesPath,
} from '@/lib/locale-path';

export interface GuideMessageData {
  h1: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  quickTitle: string;
  triggerLabel: string;
  directoryLabel: string;
  quickSummary: string;
  layoutTitle: string;
  layoutBody: string;
  verifyCode: string;
  verifyNote: string;
  invocationTitle: string;
  invocationLead: string;
  invocationCalloutTitle: string;
  invocationCalloutBody: string;
  prompts: {
    title: string;
    scenario: string;
    prompt: string;
    tip: string;
  }[];
  workflowTitle: string;
  workflowLead: string;
  workflowTips: {
    title: string;
    body: string;
  }[];
  persistTitle: string;
  faqTitle: string;
  faq: FaqQuestionItem[];
}

export function getDocGuideDefinition(
  slug: DocGuideSlug,
  t: Translator,
  locale = 'en'
): {
  data: GuideMessageData;
  toc: TocItem[];
  faqItems: FaqQuestionItem[];
  content: React.ReactNode;
} {
  const config = getDocGuide(slug);
  const data = t.raw(`docs.guides.items.${slug}`) as GuideMessageData;
  const ui = t.raw('docs.guides.ui') as {
    cliTargetLabel: string;
    triggerFieldLabel: string;
    directoryFieldLabel: string;
    globalPathLabel: string;
    tocQuickInstall: string;
    tocLayoutVerify: string;
    tocInvocation: string;
    tocWorkflow: string;
    tocFaq: string;
    cliProjectCodeTitle: string;
    verifyCodeTitle: string;
    promptBlockLabel: string;
    cliReferenceNotePrefix: string;
    cliReferenceLinkLabel: string;
    cliReferenceNoteSuffix: string;
    relatedLinksTitle: string;
    dsgCta: string;
    examplesCta: string;
    antiSlopCta: string;
    claudeBlogCta: string;
  };

  const toc: TocItem[] = [
    { id: 'quick-install', title: ui.tocQuickInstall },
    { id: 'layout-verify', title: ui.tocLayoutVerify },
    { id: 'invocation', title: ui.tocInvocation },
    { id: 'workflow', title: ui.tocWorkflow },
    { id: 'faq', title: ui.tocFaq },
  ];

  const cliInstallCode = t('docs.cli.cliInstall.step1.code');

  const quickInstallSnippet = [
    cliInstallCode,
    `uipro init --ai ${config.aiFlag}`,
    `# --global -> ${config.globalPath}`,
  ].join('\n');

  const content = (
    <>
      <section
        id="quick-install"
        className="@container mt-8 rounded-2xl border border-indigo-200/80 dark:border-indigo-400/20 bg-gradient-to-br from-indigo-50/75 via-white to-blue-50/50 dark:from-indigo-500/10 dark:via-white/[0.02] dark:to-blue-500/10 p-5 sm:p-6"
      >
        <h2 className="font-heading text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
          {data.quickTitle}
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          {data.quickSummary}
        </p>

        <dl className="mt-4 grid grid-cols-1 gap-3 @md:grid-cols-3">
          <div className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/85 dark:bg-black/25 p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {ui.cliTargetLabel}
            </dt>
            <dd className="mt-1 font-mono text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 break-all">
              uipro init --ai {config.aiFlag}
            </dd>
          </div>
          <div className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/85 dark:bg-black/25 p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {ui.triggerFieldLabel}
            </dt>
            <dd className="mt-1 font-mono text-xs sm:text-sm font-semibold text-gray-900 dark:text-white break-words">
              {data.triggerLabel}
            </dd>
          </div>
          <div className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/85 dark:bg-black/25 p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {ui.directoryFieldLabel}
            </dt>
            <dd className="mt-1 font-mono text-xs text-gray-900 dark:text-white break-all">
              {data.directoryLabel}
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          <CodeBlock
            title={ui.cliProjectCodeTitle}
            language="bash"
            code={quickInstallSnippet}
          />
        </div>

        <p className="mt-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {ui.cliReferenceNotePrefix}{' '}
          <Link
            href={docPath(locale, 'cli-reference')}
            className="font-medium text-indigo-600 dark:text-indigo-300 hover:underline"
          >
            {ui.cliReferenceLinkLabel}
          </Link>
          {ui.cliReferenceNoteSuffix}
        </p>
      </section>

      <section id="layout-verify" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {data.layoutTitle}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.layoutBody}
        </p>
        <div className="mt-4 rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-black/20 p-4 font-mono text-xs text-gray-800 dark:text-gray-200 space-y-1.5 overflow-x-auto">
          <div>
            <span className="text-gray-500 dark:text-gray-400">{config.templateKind}: </span>
            <span>{config.entryFile}</span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">search.py: </span>
            <span>{config.scriptPath}</span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">{ui.globalPathLabel}: </span>
            <span>{config.globalPath}</span>
          </div>
        </div>
        <div className="mt-4 space-y-4">
          <CodeBlock
            title={ui.verifyCodeTitle}
            language="bash"
            code={data.verifyCode}
          />
          <Callout tone="info" title={ui.verifyCodeTitle}>
            {data.verifyNote}
          </Callout>
        </div>
      </section>

      <section id="invocation" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {data.invocationTitle}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.invocationLead}
        </p>

        <div className="mt-4">
          <Callout tone="info" title={data.invocationCalloutTitle}>
            {data.invocationCalloutBody}
          </Callout>
        </div>

        <div className="mt-6 space-y-5">
          {data.prompts.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-black/20 p-5"
            >
              <h3 className="font-heading text-base font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.scenario}
              </p>
              <div className="mt-3">
                <CodeBlock
                  title={ui.promptBlockLabel}
                  language="text"
                  code={item.prompt}
                />
              </div>
              <p className="mt-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {data.workflowTitle}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.workflowLead}
        </p>

        <div className="mt-5 grid md:grid-cols-3 gap-4">
          {data.workflowTips.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-black/20 p-5"
            >
              <h3 className="font-heading text-base font-semibold text-gray-900 dark:text-white mb-2">
                {tip.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {tip.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <CodeBlock
            title={data.persistTitle}
            language="bash"
            code={config.persistSnippet}
          />
        </div>
      </section>

      <section id="faq" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {data.faqTitle}
        </h2>
        <div className="mt-4 space-y-3">
          {data.faq.map((qa) => (
            <details
              key={qa.q}
              className="rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-black/20 p-4"
            >
              <summary className="cursor-pointer font-heading font-semibold text-gray-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                {qa.q}
              </summary>
              <div className="mt-2 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {qa.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-10 rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {ui.relatedLinksTitle}
        </div>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <Link
            href={docPath(locale, 'design-system-generator')}
            className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
          >
            {ui.dsgCta}
          </Link>
          <Link
            href={examplesPath(locale)}
            className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
          >
            {ui.examplesCta}
          </Link>
          <Link
            href={
              slug === 'claude-code'
                ? blogPostPath(locale, 'claude-code-ui-ux-skills-guide')
                : blogPostPath(locale, 'avoiding-ai-slop')
            }
            className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
          >
            {slug === 'claude-code' ? ui.claudeBlogCta : ui.antiSlopCta}
          </Link>
        </div>
      </div>
    </>
  );

  return { data, toc, faqItems: data.faq, content };
}
