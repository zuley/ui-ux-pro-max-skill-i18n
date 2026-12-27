import Link from 'next/link';
import type { TocItem } from '@/components/docs/docs-toc';
import type { FaqQuestionItem } from '@/components/content/faq-jsonld';
import { CodeBlock } from '@/components/tutorial/code-block';
import { Callout } from '@/components/tutorial/callout';
import { docGuides, getDocGuide, type DocGuideSlug } from '@/content/docs/guides';
import type { Translator } from '@/content/docs/page-definitions';
import { UPSTREAM } from '@/lib/upstream-content';
import {
  blogPostPath,
  docGuidePath,
  docPath,
  examplesPath,
} from '@/lib/locale-path';

export interface GuideMessageData {
  h1: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  triggerLabel: string;
  directoryLabel: string;
  quickSummary: string;
  prereqBody: string;
  installNotes: string;
  manualTitle: string;
  manualBody: string;
  manualCopyStep: string;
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
    quickBoxEyebrow: string;
    quickBoxTitle: string;
    cliTargetLabel: string;
    triggerFieldLabel: string;
    directoryFieldLabel: string;
    tocQuickInstall: string;
    tocPrereq: string;
    tocCliSetup: string;
    tocManualVerify: string;
    tocInvocation: string;
    tocWorkflow: string;
    tocFaq: string;
    tocOtherAssistants: string;
    prereqTitle: string;
    prereqCodeTitle: string;
    cliSetupTitle: string;
    cliProjectCodeTitle: string;
    cliLifecycleCodeTitle: string;
    manualPrepCodeTitle: string;
    manualVerifyCodeTitle: string;
    promptBlockLabel: string;
    persistWorkflowTitle: string;
    persistCodeTitle: string;
    faqTitle: string;
    otherAssistantsTitle: string;
    otherAssistantsLead: string;
    relatedLinksTitle: string;
    allAssistantsCta: string;
    dsgCta: string;
    examplesCta: string;
    antiSlopCta: string;
    claudeBlogCta: string;
  };

  const toc: TocItem[] = [
    { id: 'quick-install', title: ui.tocQuickInstall },
    { id: 'prerequisites', title: ui.tocPrereq },
    { id: 'cli-setup', title: ui.tocCliSetup },
    { id: 'manual-verify', title: ui.tocManualVerify },
    { id: 'invocation', title: ui.tocInvocation },
    { id: 'workflow', title: ui.tocWorkflow },
    { id: 'faq', title: ui.tocFaq },
    { id: 'other-assistants', title: ui.tocOtherAssistants },
  ];

  const cliInstallCode = t('docs.cli.cliInstall.step1.code');
  const cliPackage = `${UPSTREAM.package}@${UPSTREAM.packageVersion}`;

  const quickInstallSnippet = [
    cliInstallCode,
    `cd /path/to/your/project`,
    `uipro init --ai ${config.aiFlag}`,
  ].join('\n');

  const lifecycleSnippet = [
    `# Global install across repositories`,
    `uipro init --ai ${config.aiFlag} --global`,
    ``,
    `# Check for updates or force refresh local skill files`,
    `uipro update --ai ${config.aiFlag}`,
    `uipro init --ai ${config.aiFlag} --force`,
    ``,
    `# Remove project or global skill files (keeps design-system/)`,
    `uipro uninstall --ai ${config.aiFlag}`,
    `uipro uninstall --ai ${config.aiFlag} --global`,
  ].join('\n');

  const manualPrepSnippet = `npm exec --yes --package=${cliPackage} -- uipro init --ai ${config.aiFlag}`;

  const searchScriptPath = config.skillDir
    ? `${config.skillDir}scripts/search.py`
    : '<generated-skill-dir>/scripts/search.py';

  const persistSnippet = [
    `python3 ${searchScriptPath} "B2B fintech analytics dashboard" --design-system --persist -p "Acme" --output-dir .`,
    `python3 ${searchScriptPath} "pricing page" --design-system --persist -p "Acme" --page pricing --output-dir .`,
    `python3 ${searchScriptPath} "forms accessibility" --stack shadcn`,
  ].join('\n');

  const otherGuides = docGuides.filter((item) => item.slug !== slug);

  const content = (
    <>
      <section
        id="quick-install"
        className="@container mt-8 rounded-2xl border border-indigo-200/80 dark:border-indigo-400/20 bg-gradient-to-br from-indigo-50/75 via-white to-blue-50/50 dark:from-indigo-500/10 dark:via-white/[0.02] dark:to-blue-500/10 p-5 sm:p-6"
      >
        <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          {ui.quickBoxEyebrow}
        </div>
        <h2 className="mt-1.5 font-heading text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
          {ui.quickBoxTitle}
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
      </section>

      <section id="prerequisites" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {ui.prereqTitle}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.prereqBody}
        </p>
        <div className="mt-4">
          <CodeBlock
            title={ui.prereqCodeTitle}
            language="bash"
            code={`node -v\npython3 --version`}
          />
        </div>
      </section>

      <section id="cli-setup" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {ui.cliSetupTitle}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.installNotes}
        </p>
        <div className="mt-4">
          <CodeBlock
            title={ui.cliLifecycleCodeTitle}
            language="bash"
            code={lifecycleSnippet}
          />
        </div>
      </section>

      <section id="manual-verify" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {data.manualTitle}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
          {data.manualBody}
        </p>
        <div className="mt-4 space-y-4">
          <CodeBlock
            title={ui.manualPrepCodeTitle}
            language="bash"
            code={manualPrepSnippet}
          />
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {data.manualCopyStep}
          </p>
          <CodeBlock
            title={ui.manualVerifyCodeTitle}
            language="bash"
            code={data.verifyCode}
          />
          <Callout tone="info" title={ui.manualVerifyCodeTitle}>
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

        <div className="mt-5 grid md:grid-cols-2 gap-4">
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
          <h3 className="font-heading text-base font-semibold text-gray-900 dark:text-white mb-3">
            {ui.persistWorkflowTitle}
          </h3>
          <CodeBlock
            title={ui.persistCodeTitle}
            language="bash"
            code={persistSnippet}
          />
        </div>
      </section>

      <section id="faq" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {ui.faqTitle}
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

      <section id="other-assistants" className="mt-12">
        <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
          {ui.otherAssistantsTitle}
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {ui.otherAssistantsLead}
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {otherGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={docGuidePath(locale, guide.slug)}
              className="group rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-black/20 p-4 hover:border-blue-400/70 dark:hover:border-blue-400/50 hover:bg-white dark:hover:bg-white/[0.04] transition-colors"
            >
              <div className="font-heading text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300">
                {t(`docs.guidesNav.items.${guide.slug}.label`)}
              </div>
              <div className="mt-1 font-mono text-xs text-indigo-700 dark:text-indigo-300">
                uipro init --ai {guide.aiFlag}
              </div>
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t(`docs.guidesNav.items.${guide.slug}.hint`)}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/60 dark:bg-black/20 p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {ui.relatedLinksTitle}
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Link
              href={docPath(locale, 'cli-reference')}
              className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
            >
              {ui.allAssistantsCta}
            </Link>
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
              href={blogPostPath(locale, 'avoiding-ai-slop')}
              className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
            >
              {ui.antiSlopCta}
            </Link>
            <Link
              href={blogPostPath(locale, 'claude-code-ui-ux-skills-guide')}
              className="inline-flex items-center rounded-lg border border-gray-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
            >
              {ui.claudeBlogCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );

  return { data, toc, faqItems: data.faq, content };
}
