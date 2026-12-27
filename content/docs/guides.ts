export type DocGuideSlug =
  | 'cursor'
  | 'codex'
  | 'antigravity'
  | 'windsurf'
  | 'copilot'
  | 'kiro'
  | 'qoder'
  | 'claude-code';

export type DocGuideConfig = {
  slug: DocGuideSlug;
  /** Exact CLI target passed to `uipro init --ai <aiFlag>`. */
  aiFlag: string;
  /** Short display name used in cards, badges, and breadcrumbs. */
  toolName: string;
  /** Verified CLI 2.15.0 project-local directory when documented upstream. */
  skillDir?: string;
  /** Verified invocation syntax token shown in badges and quick cards. */
  invocationToken: string;
  /** ISO date when this guide was last reviewed against CLI 2.15.0. */
  updatedAt: string;
  /** Search keywords shared across locales for site search and metadata. */
  keywords: string[];
};

/**
 * Assistant-specific installation and workflow guides synced to
 * ui-ux-pro-max-cli@2.15.0 verified flags and directory layouts.
 */
export const docGuides: DocGuideConfig[] = [
  {
    slug: 'cursor',
    aiFlag: 'cursor',
    toolName: 'Cursor',
    skillDir: '.cursor/skills/ui-ux-pro-max/',
    invocationToken: '/ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'cursor',
      'cursor ui ux skill',
      'uipro init --ai cursor',
      '.cursor/skills',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'codex',
    aiFlag: 'codex',
    toolName: 'Codex CLI',
    skillDir: '.agents/skills/ui-ux-pro-max/',
    invocationToken: '$ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'codex',
      'codex cli',
      'codex ui ux skill',
      'uipro init --ai codex',
      '.agents/skills',
      '$ui-ux-pro-max',
    ],
  },
  {
    slug: 'antigravity',
    aiFlag: 'antigravity',
    toolName: 'Antigravity',
    skillDir: '.agents/skills/ui-ux-pro-max/',
    invocationToken: '/ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'antigravity',
      'antigravity ui ux skill',
      'uipro init --ai antigravity',
      '.agents/skills',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'windsurf',
    aiFlag: 'windsurf',
    toolName: 'Windsurf',
    skillDir: '.windsurf/skills/ui-ux-pro-max/',
    invocationToken: '/ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'windsurf',
      'windsurf ui ux skill',
      'cascade',
      'uipro init --ai windsurf',
      '.windsurf/skills',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'copilot',
    aiFlag: 'copilot',
    toolName: 'GitHub Copilot',
    invocationToken: '/ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'github copilot',
      'copilot',
      'vs code',
      'uipro init --ai copilot',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'kiro',
    aiFlag: 'kiro',
    toolName: 'Kiro',
    invocationToken: '/ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'kiro',
      'kiro ide',
      'kiro ui ux skill',
      'uipro init --ai kiro',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'qoder',
    aiFlag: 'qoder',
    toolName: 'Qoder',
    invocationToken: '/ui-ux-pro-max',
    updatedAt: '2026-12-27',
    keywords: [
      'qoder',
      'qoder ide',
      'qoder ui ux skill',
      'uipro init --ai qoder',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'claude-code',
    aiFlag: 'claude',
    toolName: 'Claude Code',
    skillDir: '.claude/skills/ui-ux-pro-max/',
    invocationToken: 'Auto-activated',
    updatedAt: '2026-12-27',
    keywords: [
      'claude code',
      'claude',
      'uipro init --ai claude',
      '.claude/skills',
      'CLAUDE.md',
    ],
  },
];

export function isDocGuideSlug(slug: string): slug is DocGuideSlug {
  return docGuides.some((guide) => guide.slug === slug);
}

export function getDocGuide(slug: DocGuideSlug): DocGuideConfig {
  return docGuides.find((guide) => guide.slug === slug)!;
}
