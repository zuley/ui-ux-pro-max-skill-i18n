'use client';

import { useEffect, useState } from 'react';

import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';

import { Rocket } from 'lucide-react';
import { docGuidePath, docPath } from '@/lib/locale-path';
import { useReducedMotion } from '@/lib/use-reduced-motion';

const TERMINAL_PREFIX = 'uipro init --ai ';
const AI_TOOLS = ['claude', 'cursor', 'windsurf', 'antigravity', 'copilot', 'kiro', 'codex', 'qoder'];

export function Hero() {
  const t = useTranslations('hero');
  const tCommon = useTranslations('gallery');
  const locale = useLocale();

  return (
    <section className="relative flex min-h-[680px] items-start justify-center overflow-hidden bg-white pt-20 dark:bg-[#0F172A] sm:min-h-screen sm:items-center">
      <div className="absolute inset-0 aurora-bg opacity-60 dark:opacity-100"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }}></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-[72px] min-[400px]:pt-[88px] sm:pt-28 pb-6 sm:pb-16">
        <div className="flex items-center justify-center gap-1.5 min-[400px]:gap-2 sm:gap-2 mb-3 min-[400px]:mb-4 sm:mb-8 flex-wrap">
          <ToolBadge name="Claude Code" href={docGuidePath(locale, 'claude-code')} icon={<ClaudeIcon />} />
          <ToolBadge name="Cursor" href={docGuidePath(locale, 'cursor')} icon={<CursorIcon />} />
          <ToolBadge name="Windsurf" href={docGuidePath(locale, 'windsurf')} icon={<WindsurfIcon />} color="text-[#34E8BB]" />
          <ToolBadge name="Antigravity" href={docGuidePath(locale, 'antigravity')} icon={<AntigravityIcon />} />
          <ToolBadge name="GitHub Copilot" href={docGuidePath(locale, 'copilot')} icon={<CopilotIcon />} />
          <ToolBadge name="Kiro" href={docGuidePath(locale, 'kiro')} icon={<KiroIcon />} />
          <ToolBadge name="Codex" href={docGuidePath(locale, 'codex')} icon={<CodexIcon />} />
          <ToolBadge name="Qoder" href={docGuidePath(locale, 'qoder')} icon={<QoderIcon />} />
        </div>

        <h1 className="font-heading text-2xl min-[400px]:text-[1.75rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-2 min-[400px]:mb-3 sm:mb-6 text-balance leading-tight">
          <span className="gradient-text">{t('title1')}</span>
          <br />
          <span className="text-lg min-[400px]:text-xl sm:text-4xl md:text-5xl lg:text-6xl">
            {t('title2')}
          </span>
        </h1>

        <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-5 sm:mb-8 text-balance leading-relaxed px-1 min-[400px]:px-0">
          {t('subtitle')}
        </p>

        <TerminalCommand />

        <div className="flex flex-row items-center justify-center gap-2 min-[400px]:gap-3 sm:gap-4 mb-6 min-[400px]:mb-8 sm:mb-16">
          <Link href={docPath(locale, 'getting-started')} className="btn-primary min-h-11 flex items-center gap-2 text-sm sm:text-lg px-6 sm:px-8 py-2.5 sm:py-4">
            <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            {tCommon('quickStart')}
          </Link>
        </div>
      </div>
    </section>
  );
}

function TerminalCommand() {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState('');
  const [toolIndex, setToolIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);

  // Blink the caret on a fixed interval, like a real terminal.
  useEffect(() => {
    if (reduceMotion) return;
    const blink = setInterval(() => setCursorOn((on) => !on), 530);
    return () => clearInterval(blink);
  }, [reduceMotion]);

  // Type the current command, hold, delete back to the "uipro init --ai "
  // prefix, then cycle to the next AI tool.
  useEffect(() => {
    if (reduceMotion) return;
    const full = TERMINAL_PREFIX + AI_TOOLS[toolIndex];
    const atFull = text === full;
    const delay = atFull && !isDeleting ? 1500 : isDeleting ? 50 : 80;

    const timer = setTimeout(() => {
      if (isDeleting) {
        if (text.length > TERMINAL_PREFIX.length) {
          setText(text.slice(0, -1));
        } else {
          setIsDeleting(false);
          setToolIndex((i) => (i + 1) % AI_TOOLS.length);
        }
      } else if (!atFull) {
        setText(full.slice(0, text.length + 1));
      } else {
        setIsDeleting(true);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, toolIndex, reduceMotion]);

  const displayedText = reduceMotion ? `${TERMINAL_PREFIX}codex` : text;

  return (
    <div className="flex justify-center mb-4 min-[400px]:mb-6 sm:mb-10">
      <div
        className="w-full max-w-[280px] min-[400px]:max-w-xs sm:max-w-sm bg-gray-900 rounded-lg px-2.5 min-[400px]:px-3 sm:px-4 py-2 min-[400px]:py-2.5 sm:py-3 font-mono text-[11px] min-[400px]:text-xs sm:text-sm shadow-xl text-left"
        aria-label={`$ ${TERMINAL_PREFIX}codex`}
      >
        <div aria-hidden="true" className="text-gray-400">
          <span className="text-gray-400">$</span>{' '}
          <span className="text-emerald-400">{displayedText}</span>
          <span className={`${!reduceMotion && cursorOn ? 'opacity-100' : 'opacity-0'} text-white`}>▋</span>
        </div>
      </div>
    </div>
  );
}

function ToolBadge({
  name,
  icon,
  href,
  color = "text-gray-900 dark:text-white"
}: {
  name: string;
  icon: React.ReactNode;
  href: string;
  color?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={name}
      className="inline-flex items-center gap-1 min-[400px]:gap-1.5 px-2 min-[400px]:px-2 sm:px-3 py-1 min-[400px]:py-1 sm:py-1.5 glass-card text-[10px] min-[400px]:text-[10px] sm:text-xs font-medium transition-all hover:-translate-y-0.5 hover:border-blue-400/60 dark:hover:border-blue-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <span aria-hidden="true" className={color}>{icon}</span>
      <span className="text-gray-900 dark:text-white hidden min-[400px]:inline">{name}</span>
    </Link>
  );
}

const ClaudeIcon = () => (
  <svg viewBox="0 0 512 509.64" className="w-5 h-5">
    <path fill="#D77655" d="M115.612 0h280.775C459.974 0 512 52.026 512 115.612v278.415c0 63.587-52.026 115.612-115.613 115.612H115.612C52.026 509.639 0 457.614 0 394.027V115.612C0 52.026 52.026 0 115.612 0z"></path>
    <path fill="#FCF2EE" d="M142.27 316.619l73.655-41.326 1.238-3.589-1.238-1.996-3.589-.001-12.31-.759-42.084-1.138-36.498-1.516-35.361-1.896-8.897-1.895-8.34-10.995.859-5.484 7.482-5.03 10.717.935 23.683 1.617 35.537 2.452 25.782 1.517 38.193 3.968h6.064l.86-2.451-2.073-1.517-1.618-1.517-36.776-24.922-39.81-26.338-20.852-15.166-11.273-7.683-5.687-7.204-2.451-15.721 10.237-11.273 13.75.935 3.513.936 13.928 10.716 29.749 23.027 38.848 28.612 5.687 4.727 2.275-1.617.278-1.138-2.553-4.271-21.13-38.193-22.546-38.848-10.035-16.101-2.654-9.655c-.935-3.968-1.617-7.304-1.617-11.374l11.652-15.823 6.445-2.073 15.545 2.073 6.547 5.687 9.655 22.092 15.646 34.78 24.265 47.291 7.103 14.028 3.791 12.992 1.416 3.968 2.449-.001v-2.275l1.997-26.641 3.69-32.707 3.589-42.084 1.239-11.854 5.863-14.206 11.652-7.683 9.099 4.348 7.482 10.716-1.036 6.926-4.449 28.915-8.72 45.294-5.687 30.331h3.313l3.792-3.791 15.342-20.372 25.782-32.227 11.374-12.789 13.27-14.129 8.517-6.724 16.1-.001 11.854 17.617-5.307 18.199-16.581 21.029-13.75 17.819-19.716 26.54-12.309 21.231 1.138 1.694 2.932-.278 44.536-9.479 24.062-4.347 28.714-4.928 12.992 6.066 1.416 6.167-5.106 12.613-30.71 7.583-36.018 7.204-53.636 12.689-.657.48.758.935 24.164 2.275 10.337.556h25.301l47.114 3.514 12.309 8.139 7.381 9.959-1.238 7.583-18.957 9.655-25.579-6.066-59.702-14.205-20.474-5.106-2.83-.001v1.694l17.061 16.682 31.266 28.233 39.152 36.397 1.997 8.999-5.03 7.102-5.307-.758-34.401-25.883-13.27-11.651-30.053-25.302-1.996-.001v2.654l6.926 10.136 36.574 54.975 1.895 16.859-2.653 5.485-9.479 3.311-10.414-1.895-21.408-30.054-22.092-33.844-17.819-30.331-2.173 1.238-10.515 113.261-4.929 5.788-11.374 4.348-9.478-7.204-5.03-11.652 5.03-23.027 6.066-30.052 4.928-23.886 4.449-29.674 2.654-9.858-.177-.657-2.173.278-22.37 30.71-34.021 45.977-26.919 28.815-6.445 2.553-11.173-5.789 1.037-10.337 6.243-9.2 37.257-47.392 22.47-29.371 14.508-16.961-.101-2.451h-.859l-98.954 64.251-17.618 2.275-7.583-7.103.936-11.652 3.589-3.791 29.749-20.474-.101.102.024.101z"></path>
  </svg>
);

const CursorIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"></path>
  </svg>
);

const WindsurfIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M23.55 5.067c-1.2038-.002-2.1806.973-2.1806 2.1765v4.8676c0 .972-.8035 1.7594-1.7597 1.7594-.568 0-1.1352-.286-1.4718-.7659l-4.9713-7.1003c-.4125-.5896-1.0837-.941-1.8103-.941-1.1334 0-2.1533.9635-2.1533 2.153v4.8957c0 .972-.7969 1.7594-1.7596 1.7594-.57 0-1.1363-.286-1.4728-.7658L.4076 5.1598C.2822 4.9798 0 5.0688 0 5.2882v4.2452c0 .2147.0656.4228.1884.599l5.4748 7.8183c.3234.462.8006.8052 1.3509.9298 1.3771.313 2.6446-.747 2.6446-2.0977v-4.893c0-.972.7875-1.7593 1.7596-1.7593h.003a1.798 1.798 0 0 1 1.4718.7658l4.9723 7.0994c.4135.5905 1.05.941 1.8093.941 1.1587 0 2.1515-.9645 2.1515-2.153v-4.8948c0-.972.7875-1.7594 1.7596-1.7594h.194a.22.22 0 0 0 .2204-.2202v-4.622a.22.22 0 0 0-.2203-.2203Z"></path>
  </svg>
);

const AntigravityIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M12 3L4 21h4l1.5-4h5l1.5 4h4L12 3zm0 6l2 5h-4l2-5z" fill="#1a73e8"></path>
    <path d="M6 8c0-1 .5-2 1.5-2.5M18 8c0-1-.5-2-1.5-2.5" stroke="#1a73e8" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"></path>
  </svg>
);

const CopilotIcon = () => (
  <svg viewBox="0 0 512 416" className="w-5 h-5 fill-current">
    <path d="M181.33 266.143c0-11.497 9.32-20.818 20.818-20.818 11.498 0 20.819 9.321 20.819 20.818v38.373c0 11.497-9.321 20.818-20.819 20.818-11.497 0-20.818-9.32-20.818-20.818v-38.373zM308.807 245.325c-11.477 0-20.798 9.321-20.798 20.818v38.373c0 11.497 9.32 20.818 20.798 20.818 11.497 0 20.818-9.32 20.818-20.818v-38.373c0-11.497-9.32-20.818-20.818-20.818z" fillRule="nonzero"></path>
    <path d="M512.002 246.393v57.384c-.02 7.411-3.696 14.638-9.67 19.011C431.767 374.444 344.695 416 256 416c-98.138 0-196.379-56.542-246.33-93.21-5.975-4.374-9.65-11.6-9.671-19.012v-57.384a35.347 35.347 0 016.857-20.922l15.583-21.085c8.336-11.312 20.757-14.31 33.98-14.31 4.988-56.953 16.794-97.604 45.024-127.354C155.194 5.77 226.56 0 256 0c29.441 0 100.807 5.77 154.557 62.722 28.19 29.75 40.036 70.401 45.025 127.354 13.263 0 25.602 2.936 33.958 14.31l15.583 21.127c4.476 6.077 6.878 13.345 6.878 20.88zm-97.666-26.075c-.677-13.058-11.292-18.19-22.338-21.824-11.64 7.309-25.848 10.183-39.46 10.183-14.454 0-41.432-3.47-63.872-25.869-5.667-5.625-9.527-14.454-12.155-24.247a212.902 212.902 0 00-20.469-1.088c-6.098 0-13.099.349-20.551 1.088-2.628 9.793-6.509 18.622-12.155 24.247-22.4 22.4-49.418 25.87-63.872 25.87-13.612 0-27.86-2.855-39.501-10.184-11.005 3.613-21.558 8.828-22.277 21.824-1.17 24.555-1.272 49.11-1.375 73.645-.041 12.318-.082 24.658-.288 36.976.062 7.166 4.374 13.818 10.882 16.774 52.97 24.124 103.045 36.278 149.137 36.278 46.01 0 96.085-12.154 149.014-36.278 6.508-2.956 10.84-9.608 10.881-16.774.637-36.832.124-73.809-1.642-110.62h.041zM107.521 168.97c8.643 8.623 24.966 14.392 42.56 14.392 13.448 0 39.03-2.874 60.156-24.329 9.28-8.951 15.05-31.35 14.413-54.079-.657-18.231-5.769-33.28-13.448-39.665-8.315-7.371-27.203-10.574-48.33-8.644-22.399 2.238-41.267 9.588-50.875 19.833-20.798 22.728-16.323 80.317-4.476 92.492zm130.556-56.008c.637 3.51.965 7.35 1.273 11.517 0 2.875 0 5.77-.308 8.952 6.406-.636 11.847-.636 16.959-.636s10.553 0 16.959.636c-.329-3.182-.329-6.077-.329-8.952.329-4.167.657-8.007 1.294-11.517-6.735-.637-12.812-.965-17.924-.965s-11.21.328-17.924.965zm49.275-8.008c-.637 22.728 5.133 45.128 14.413 54.08 21.105 21.454 46.708 24.328 60.155 24.328 17.596 0 33.918-5.769 42.561-14.392 11.847-12.175 16.322-69.764-4.476-92.492-9.608-10.245-28.476-17.595-50.875-19.833-21.127-1.93-40.015 1.273-48.33 8.644-7.679 6.385-12.791 21.434-13.448 39.665z"></path>
  </svg>
);

const KiroIcon = () => (
  <svg viewBox="0 0 1200 1200" className="w-5 h-5" fill="none">
    <rect width="1200" height="1200" rx="260" fill="#9046FF"></rect>
    <path d="M398.554 818.914C316.315 1001.03 491.477 1046.74 620.672 940.156C658.687 1059.66 801.052 970.473 852.234 877.795C964.787 673.567 919.318 465.357 907.64 422.374C827.637 129.443 427.623 128.946 358.8 423.865C342.651 475.544 342.402 534.18 333.458 595.051C328.986 625.86 325.507 645.488 313.83 677.785C306.873 696.424 297.68 712.819 282.773 740.645C259.915 783.881 269.604 867.113 387.87 823.883L399.051 818.914H398.554Z" fill="white"></path>
  </svg>
);

const CodexIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#10A37F]">
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"></path>
  </svg>
);

const QoderIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#2ADB5C"></path>
    <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c1.66 0 3.16-.67 4.24-1.76l1.42 1.42A7.96 7.96 0 0112 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8c0 1.66-.51 3.2-1.38 4.48l-1.46-1.46A5.96 5.96 0 0018 12c0-3.31-2.69-6-6-6z" fill="#2ADB5C"></path>
    <path d="M16 14l2 2M14 12a2 2 0 11-4 0 2 2 0 014 0z" stroke="#2ADB5C" strokeWidth="1.5" strokeLinecap="round"></path>
  </svg>
);
