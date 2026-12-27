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
  /** Verified CLI 2.15.0 data/scripts directory relative to project root. */
  skillDir: string;
  /** Verified CLI 2.15.0 primary entry file relative to project root. */
  entryFile: string;
  /** Verified CLI 2.15.0 search.py path relative to project root. */
  scriptPath: string;
  /** Verified CLI 2.15.0 --global destination path under $HOME. */
  globalPath: string;
  /** Verified CLI 2.15.0 template kind (`Skill` or `Workflow`). */
  templateKind: 'Skill' | 'Workflow';
  /** Verified invocation syntax token shown in badges and quick cards. */
  invocationToken: string;
  /** Tool-specific CLI 2.15.0 design-system + stack search commands. */
  persistSnippet: string;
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
    entryFile: '.cursor/skills/ui-ux-pro-max/SKILL.md',
    scriptPath: '.cursor/skills/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.cursor/skills/ui-ux-pro-max/',
    templateKind: 'Skill',
    invocationToken: '/ui-ux-pro-max',
    persistSnippet: [
      'python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "B2B developer analytics SaaS landing" --design-system --persist -p "metricflow" --output-dir .',
      'python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "pricing comparison toggle" --design-system --persist -p "metricflow" --page pricing --output-dir .',
      'python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "app router metadata layouts" --stack nextjs',
    ].join('\n'),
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
    entryFile: '.agents/skills/ui-ux-pro-max/SKILL.md',
    scriptPath: '.agents/skills/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.agents/skills/ui-ux-pro-max/',
    templateKind: 'Skill',
    invocationToken: '$ui-ux-pro-max',
    persistSnippet: [
      'python3 .agents/skills/ui-ux-pro-max/scripts/search.py "developer CLI documentation portal" --design-system --persist -p "devcli" --output-dir .',
      'python3 .agents/skills/ui-ux-pro-max/scripts/search.py "checkout mobile validation" --design-system --persist -p "devcli" --page checkout --output-dir .',
      'python3 .agents/skills/ui-ux-pro-max/scripts/search.py "forms focus states" --stack react',
    ].join('\n'),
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
    entryFile: '.agents/skills/ui-ux-pro-max/SKILL.md',
    scriptPath: '.agents/skills/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.agents/skills/ui-ux-pro-max/',
    templateKind: 'Skill',
    invocationToken: '/ui-ux-pro-max',
    persistSnippet: [
      'python3 .agents/skills/ui-ux-pro-max/scripts/search.py "healthcare patient records portal" --design-system --persist -p "caregrid" --output-dir .',
      'python3 .agents/skills/ui-ux-pro-max/scripts/search.py "appointment calendar filters" --design-system --persist -p "caregrid" --page appointments --output-dir .',
      'python3 .agents/skills/ui-ux-pro-max/scripts/search.py "dialog combobox accessibility" --stack shadcn',
    ].join('\n'),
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
    entryFile: '.windsurf/skills/ui-ux-pro-max/SKILL.md',
    scriptPath: '.windsurf/skills/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.windsurf/skills/ui-ux-pro-max/',
    templateKind: 'Skill',
    invocationToken: '/ui-ux-pro-max',
    persistSnippet: [
      'python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "editorial apparel storefront" --design-system --persist -p "atelier" --variance 4 --density 6 --output-dir .',
      'python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "product gallery variant selector" --design-system --persist -p "atelier" --page product --output-dir .',
      'python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "composition reactivity transitions" --stack vue',
    ].join('\n'),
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
    skillDir: '.github/prompts/ui-ux-pro-max/',
    entryFile: '.github/prompts/ui-ux-pro-max.prompt.md',
    scriptPath: '.github/prompts/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.github/prompts/ui-ux-pro-max.prompt.md',
    templateKind: 'Workflow',
    invocationToken: '/ui-ux-pro-max',
    persistSnippet: [
      'python3 .github/prompts/ui-ux-pro-max/scripts/search.py "enterprise audit log admin console" --design-system --persist -p "auditops" --output-dir .',
      'python3 .github/prompts/ui-ux-pro-max/scripts/search.py "subscription billing plan cards" --design-system --persist -p "auditops" --page billing --output-dir .',
      'python3 .github/prompts/ui-ux-pro-max/scripts/search.py "standalone reactive forms" --stack angular',
    ].join('\n'),
    updatedAt: '2026-12-27',
    keywords: [
      'github copilot',
      'copilot',
      'vs code',
      'uipro init --ai copilot',
      '.github/prompts',
      'ui-ux-pro-max.prompt.md',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'kiro',
    aiFlag: 'kiro',
    toolName: 'Kiro',
    skillDir: '.kiro/steering/ui-ux-pro-max/',
    entryFile: '.kiro/steering/ui-ux-pro-max/SKILL.md',
    scriptPath: '.kiro/steering/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.kiro/steering/ui-ux-pro-max/',
    templateKind: 'Workflow',
    invocationToken: '/ui-ux-pro-max',
    persistSnippet: [
      'python3 .kiro/steering/ui-ux-pro-max/scripts/search.py "cloud cost management SaaS" --design-system --persist -p "cloudcost" --output-dir .',
      'python3 .kiro/steering/ui-ux-pro-max/scripts/search.py "workspace onboarding wizard" --design-system --persist -p "cloudcost" --page onboarding --output-dir .',
      'python3 .kiro/steering/ui-ux-pro-max/scripts/search.py "responsive tables accessibility" --stack html-tailwind',
    ].join('\n'),
    updatedAt: '2026-12-27',
    keywords: [
      'kiro',
      'kiro ide',
      'kiro ui ux skill',
      'uipro init --ai kiro',
      '.kiro/steering',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'qoder',
    aiFlag: 'qoder',
    toolName: 'Qoder',
    skillDir: '.qoder/skills/ui-ux-pro-max/',
    entryFile: '.qoder/skills/ui-ux-pro-max/SKILL.md',
    scriptPath: '.qoder/skills/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.qoder/skills/ui-ux-pro-max/',
    templateKind: 'Skill',
    invocationToken: '/ui-ux-pro-max',
    persistSnippet: [
      'python3 .qoder/skills/ui-ux-pro-max/scripts/search.py "B2B order operations analytics" --design-system --persist -p "orderops" --output-dir .',
      'python3 .qoder/skills/ui-ux-pro-max/scripts/search.py "filterable table bulk actions" --design-system --persist -p "orderops" --page orders --output-dir .',
      'python3 .qoder/skills/ui-ux-pro-max/scripts/search.py "state stores routing" --stack nuxtjs',
    ].join('\n'),
    updatedAt: '2026-12-27',
    keywords: [
      'qoder',
      'qoder ide',
      'qoder ui ux skill',
      'uipro init --ai qoder',
      '.qoder/skills',
      '/ui-ux-pro-max',
    ],
  },
  {
    slug: 'claude-code',
    aiFlag: 'claude',
    toolName: 'Claude Code',
    skillDir: '.claude/skills/ui-ux-pro-max/',
    entryFile: '.claude/skills/ui-ux-pro-max/SKILL.md',
    scriptPath: '.claude/skills/ui-ux-pro-max/scripts/search.py',
    globalPath: '~/.claude/skills/ui-ux-pro-max/',
    templateKind: 'Skill',
    invocationToken: 'Auto-activated',
    persistSnippet: [
      'python3 .claude/skills/ui-ux-pro-max/scripts/search.py "API observability SaaS dark mode" --design-system --persist -p "pulseapi" --output-dir .',
      'python3 .claude/skills/ui-ux-pro-max/scripts/search.py "public incident status page" --design-system --persist -p "pulseapi" --page status --output-dir .',
      'python3 .claude/skills/ui-ux-pro-max/scripts/search.py "accessible data tables" --stack shadcn',
    ].join('\n'),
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
