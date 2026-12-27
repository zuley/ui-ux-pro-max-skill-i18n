# 方案 3：AI 编程助手生态（Cursor / Windsurf / Codex / Antigravity / Copilot）专项落地内容方案

> **数据基线**：Google Search Console 按工具词下钻（2026-09-23 ~ 2026-12-22，近 3 个月）  
> **上游能力基线**：`ui-ux-pro-max-cli@2.15.0`（原生支持 20 个 `--ai` 助手目标，包含 `claude`、`cursor`、`windsurf`、`antigravity`、`codex`、`copilot`、`kiro`、`qoder`、`gemini`、`roocode`、`trae` 等）

---

## 一、 问题诊断：为什么 93% 的工具词流量挤在 Claude，其他主流 IDE 几乎吃不到？

在 GSC 对 Top 1,000 查询词按 AI 编程助手名称做专项下钻，结果暴露出极其明显的内容供给错位：

| AI 编程助手 | 词数 | 近 3 个月点击 | 近 3 个月展示 | 主要着陆页表现（关键反差！） |
| :--- | ---: | ---: | ---: | :--- |
| **Claude / Claude Code** | **315** | **4,455** | **57,095** | 占全部工具关联流量的 **93%**；安装词如 `ui ux pro max skill claude install` 排 **1.3 名 / CTR 34.0%** |
| **Codex** | **30** | **266** | **3,018** | 首页 `/` 承接 2,852 展示（排名 **4.6** / CTR 7.9%）；但导向 `/docs/cli-reference/` 时 **排名 3.3 / CTR 高达 15.9%**！ |
| **Antigravity** | **14** | **39** | **1,546** | **最刺眼的数据反差**：导向 `/docs/cli-reference/` 时 **排名 2.3 / CTR 9.1%**（23 点击 / 254 展示）；被迫导向首页 `/` 时 **排名跌至 9.3 / CTR 暴跌至 0.8%**（8 点击 / 993 展示）！ |
| **Cursor** | **9** | **30** | **217** | 几乎全部砸在首页 `/` 排 **7.7 名**，但只要排进可见区 **CTR 高达 14.3%**（饥渴度极高，缺少承接页！） |
| **Windsurf** | **0** | **0** | **~0** | 几乎完全没有收录与排名（仅 1 条不相关词排第 87 名） |
| **GitHub Copilot / Kiro / Qoder / Gemini CLI** | **0** | **0** | **0** | 在 Top 1,000 查询词中零曝光 |

### 核心根因剖析（三层瓶颈）

1. **标题与元数据过度绑定单一工具（Claude Code）**
   * 英文首页 `<title>` 为 `UI UX Pro Max Skill — Design Intelligence for Claude Code`，`/docs/cli-reference/` 的 `<title>` 为 `Installation Guide | UI UX Pro Max Skill`（连 `Cursor`、`Windsurf`、`Codex`、`Antigravity` 都未出现在 `<title>` 与 `<h1>` 中）。
   * 当开发者搜索 `ui ux pro max skill for antigravity` 或 `ui ux pro max skill cursor` 时，Google 找不到匹配的专属页面，被迫把只写着 `Claude Code` 的首页塞进第 8–10 名——结果 CTR 暴跌至 **0.8%**。
2. **20 个工具全部挤在 `/docs/cli-reference/` 的一个代码块里，缺少专属搜索着陆页**
   * 检查 `messages/en.json` 的 `docs.cli` 与 `docs.examples`：目前所有 20 个工具的安装命令被堆在同一个 `step3.commands` 列表里，每个工具仅占 1 行 `uipro init --ai <tool>`；手动目录表只列了 4 行；激活方式（`/ui-ux-pro-max` vs `$ui-ux-pro-max` vs 自动激活）全部散落在另一个文档 `/docs/examples/` 里。
   * 反观外部搜索结果（`antigravityskills.org`、`superdesign.dev`、`everydev.ai`、`medium.com`），竞品已经针对单个 IDE 写出了包含「安装命令 + 目录路径 + 触发语法 + 常见报错排查」的一页式指南，直接拦截了 `for cursor` / `for antigravity` / `for windsurf` 流量。
3. **搜索需求极度具体，通用文档页无法给出“开箱即抄”的针对性回答**
   * 用户搜 `how to install ui ux pro max skill in antigravity` 或 `ui ux pro max skill codex` 时，想立刻看到：
     1. 专属 CLI 安装命令（项目级 + `--global` 全局级）；
     2. 生成到哪个目录（例如 Antigravity 与 Codex 是 `.agents/skills/ui-ux-pro-max/`，Cursor 是 `.cursor/skills/ui-ux-pro-max/`，Windsurf 是 `.windsurf/skills/ui-ux-pro-max/`）；
     3. 怎么在对话框里触发（Codex 必须用 **`$ui-ux-pro-max`**，Cursor/Windsurf/Antigravity/Copilot 用 **`/ui-ux-pro-max`**，Claude Code 自动激活）；
     4. 该 IDE 特有的“技能未生效”排查步骤。

---

## 二、 整体内容与架构方案：打造「AI 助手集成指南中心（Tool Guides Hub）」

### 2.1 优先级分批矩阵（基于需求规模 × 竞争空白 × 上游已验证事实）

> **事实核查红线**（严格遵守 `UPDATE_PLAN.md` 与 `AGENTS.md`）：所有命令、生成目录与触发前缀必须严格对齐 `ui-ux-pro-max-cli@2.15.0` 已验证事实，不臆造未发布参数，明确标注本站为非官方多语言文档与学习指南。

| 批次 | 目标工具页（Slug） | 核心目标关键词 | 核心差异化实操事实（CLI 2.15.0 已核实） | 预期流量潜力 |
| :---: | :--- | :--- | :--- | :---: |
| **第一批（立刻上线）** | **`/docs/install-cursor/`**<br>（或 `/guides/cursor/`） | `ui ux pro max skill cursor`, `cursor ui ux skill`, `how to install ui ux pro max in cursor` | 命令：`uipro init --ai cursor`<br>路径：`.cursor/skills/ui-ux-pro-max/`<br>调用：斜杠命令 `/ui-ux-pro-max ...`<br>痛点：与 `.cursor/rules/` 差异、重启生效检查 | ⭐⭐⭐⭐⭐<br>（最大潜在开发人群） |
| **第一批（立刻上线）** | **`/docs/install-codex/`** | `ui ux pro max skill codex`, `codex ui ux skill`, `install ui ux pro max codex` | 命令：`uipro init --ai codex`<br>路径：`.agents/skills/ui-ux-pro-max/`<br>调用：**`$ui-ux-pro-max ...`**（独特 `$` 前缀！） | ⭐⭐⭐⭐⭐<br>（已有 3,018 展示基础） |
| **第一批（立刻上线）** | **`/docs/install-antigravity/`** | `ui ux pro max skill antigravity`, `how to install ui ux pro max skill in antigravity` | 命令：`uipro init --ai antigravity`<br>路径：`.agents/skills/ui-ux-pro-max/`<br>调用：`/ui-ux-pro-max ...`<br>痛点：解救当前首页 993 展示 / 0.8% CTR 错配 | ⭐⭐⭐⭐⭐<br>（已有 1,546 展示基础） |
| **第一批（立刻上线）** | **`/docs/install-windsurf/`** | `ui ux pro max skill windsurf`, `windsurf ui ux skill`, `windsurf design skill` | 命令：`uipro init --ai windsurf`<br>路径：`.windsurf/skills/ui-ux-pro-max/`<br>调用：`/ui-ux-pro-max ...`（Cascade 交互流程） | ⭐⭐⭐⭐<br>（蓝海空白词） |
| **第二批（跟进补充）** | **`/docs/install-copilot/`** & **`/docs/install-claude-code/`** | `github copilot ui ux skill`, `ui ux pro max skill claude install`, `claude code design skill` | Copilot：VS Code `/` 选 `ui-ux-pro-max`<br>Claude Code：`.claude/skills/ui-ux-pro-max/` 自动激活 + `CLAUDE.md` / `MASTER.md` 协同 | ⭐⭐⭐⭐ |

---

### 2.2 路由架构选型：为什么推荐复用独立静态子路由 `/guides/[tool]/`（而非全塞进 Blog 或把 Docs 侧边栏撑爆）？

| 方案选项 | 优点 | 缺点 | 结论 |
| :--- | :--- | :--- | :--- |
| A. 写成普通 Blog 文章 (`/blog/cursor-setup/`) | 零代码改动，直接写 MDX | 归属在 Blog 目录下，带时间感，不如文档/指南 URL 在安装类查询上有权威性；侧边栏不展示 | 次选 |
| B. 全部平铺进 `docsNav` 顶层 | 复用 `DocsShell` | Docs 侧边栏瞬间从 5 项膨胀到 11+ 项，移动端导航变臃肿 | 需分组折叠 |
| **C. 新增结构化集成指南路由 `/docs/guides/[tool]/`（或 `DocsShell` 下挂「By AI Assistant」折叠子组）** | 1. URL 语义极佳（如 `/docs/guides/cursor/`、`/zh/docs/guides/codex/`）<br>2. 复用现有 `DocsShell`、`ContentProvenance`、`BreadcrumbJsonLd`、`FaqJsonLd`、`buildPageMetadata`<br>3. 天然集成进 `sitemap.ts`、`llms.txt`、`search-index.json` 与 `postbuild.mjs` 守卫<br>4. 在 `/docs/cli-reference/` 顶部用「选择你的 AI 助手」图标卡片矩阵一键分流！ | 需新增 1 套数据驱动模板组件（约半天开发量） | **强烈推荐** |

---

### 2.3 每个 AI 助手专项页的“高转化黄金页面模板”

拒绝生成薄内容/换壳页（Doorway Pages）！Google 会惩罚仅仅把命令里 `cursor` 换成 `windsurf` 的套壳页面。每个工具专项页必须包含 **至少 60% 以上该工具专属的差异化实操内容**：

1. **精准 `<title>` 与 `<h1>`**（直击最高 CTR 词形 `install` + 工具名）：
   * Cursor：`Install UI UX Pro Max Skill in Cursor: Setup & Slash Commands`
   * Codex：`UI UX Pro Max Skill for Codex CLI: Install & $ui-ux-pro-max Guide`
   * Antigravity：`Install UI UX Pro Max Skill in Antigravity: .agents/skills Setup`
   * Windsurf：`Install UI UX Pro Max Skill in Windsurf: Setup & Cascade Prompts`
2. **首屏 10 秒复制区（Quick Install Box）**：
   * 前置检查（`node -v`、`python3 --version`）
   * 一键安装命令（项目级 `uipro init --ai <tool>` + 全局级 `uipro init --ai <tool> --global`）
   * 离线/免 npm 复制路径对照（明确给出该工具确切的 `.cursor/skills/...` 或 `.agents/skills/...` 目录树）
3. **专属触发方式与 Prompt 实战模板（工具差异核心）**：
   * 清晰对比该工具的真实触发语法（如 Codex 的 `$ui-ux-pro-max` vs Cursor/Windsurf/Antigravity 的 `/ui-ux-pro-max`）；
   * 结合该工具工作习惯给出 3 个端到端任务示例（如落地页、Dashboard、存量项目搭配 `--persist` 生成 `design-system/<project-slug>/MASTER.md` 并指导助手读取该文件）。
4. **本地 Python 检索引擎自检命令**：
   * 给出该工具对应路径的 `python3 <skill-dir>/scripts/search.py "accessible" --stack html-tailwind` 验证命令，帮用户快速定位是“文件没放对”还是“IDE 未加载技能”。
5. **工具专属排错 FAQ（挂载 `FaqJsonLd`）**：
   * 针对每个工具单独编写 4–5 个高频问题（例如：Cursor 中 `.cursor/skills/` 与旧版 `.cursorrules` 冲突怎么处理？Codex 为什么输入 `/ui-ux-pro-max` 不生效而要用 `$ui-ux-pro-max`？Antigravity 全局技能目录与工作区 `.agents/skills/` 优先级如何？更新和卸载时如何保留 `design-system/` 目录？）。
6. **横向对比与站内互链**：
   * 底部提供「其他 AI 助手安装指南」卡片网格 + 关联链接至 `/docs/design-system-generator/`、`/examples/` 与 `avoiding-ai-slop`。

---

### 2.4 同步强化现有高权重入口页的工具词覆盖（立竿见影的协同改造）

除了新建专项页，同时微调 2 个现有高权重页面，立刻把权重传导给新页面：
1. **升级 `/docs/cli-reference/`（`Installation Guide`）**：
   * 将 `<title>` 优化为：`Install UI UX Pro Max Skill (Claude, Cursor, Windsurf, Codex & Antigravity)`（兼顾短清晰与 5 大热门工具词；中文等其他语言同理精炼控制长度）。
   * 在页面最顶部增加 **「选择你的 AI 编程助手（Choose Your Assistant）」卡片导航**，直接点击进入对应的 `/docs/guides/<tool>/` 专项页，将 `/docs/cli-reference/` 现有 31,006 展示的权威度精准分流给各工具页！
2. **激活首页 `Hero` 顶部的 8 个工具徽章（`components/hero.tsx` 第 27–35 行）**：
   * **极佳的现成 UI 位置！** 目前首页 Hero 最显眼的位置已经画了 8 个精美徽章：`Claude Code`、`Cursor`、`Windsurf`、`Antigravity`、`GitHub Copilot`、`Kiro`、`Codex`、`Qoder`——但它们现在全是不可点击的纯 `<div>`！
   * 把有专项指南的工具徽章升级为可点击的 `<Link href={docGuidePath(locale, tool)}>`，既丝毫不改变首页视觉排版与文案，又直接从**全站权重最高的根首页首屏**向 `Cursor`、`Windsurf`、`Antigravity`、`Codex`、`Copilot` 专项页传递顶级内链权重！

---

## 三、 仓库代码级改动清单

| 步骤 | 目标文件 | 具体改动内容 |
| :---: | :--- | :--- |
| 1 | `content/docs/guides.ts`（新增） | 定义受支持的工具专项页清单（`cursor`、`codex`、`antigravity`、`windsurf`，后续可扩展 `copilot`、`claude-code`）及对应 CLI 2.15.0 核实路径与触发命令 |
| 2 | `app/(en)/docs/guides/[tool]/page.tsx` & `app/[locale]/docs/guides/[tool]/page.tsx`（新增） | 遵循双布局架构与 `prefixedLocales`（严禁生成 `/en/*`），使用 `buildPageMetadata`、`BreadcrumbJsonLd`、`FaqJsonLd`、`ContentProvenance` 静态导出 |
| 3 | `lib/locale-path.ts` | 新增 `docGuidePath(locale, tool)` 路径构造器 |
| 4 | `components/hero.tsx` | 将已有专项指南的 `ToolBadge` 升级为 `<Link>`，零视觉干扰完成首页首屏权重导流 |
| 5 | `content/docs/page-definitions.tsx` | 在 `cli-reference` 顶部加入「按 AI 助手查看专项指南」卡片矩阵 |
| 6 | `app/sitemap.ts`、`app/(en)/llms.txt/route.ts`、`lib/search-index.ts` | 自动将所有工具专项页纳入 Sitemap（含 `lastModified`）、`llms.txt` 与站内搜索 JSON |
| 7 | `messages/{en,zh,vi,ja,hi}.json` | 添加各工具专项页的差异化本地化文案，并更新 `docs.cliReference` 标题；跑通 `pnpm run check:content && pnpm run lint && pnpm run build:cf` |

---

## 四、 预期量化收益与验收指标（上线 60 天复盘）

| 目标维度 | 当前基线（近 3 个月） | 预期目标（上线 60 天内） |
| :--- | :--- | :--- |
| **Antigravity 词簇** | 39 点击 / 1,546 展示（首页 993 展示仅排 9.3、CTR 0.8%） | 专项页接管展示，平均排名从 9.3 提升至 **2.0–3.5**，CTR 拉升至 **10%–18%** → **180–300 点击/季** |
| **Codex 词簇** | 266 点击 / 3,018 展示（首页排名 4.6） | 专项页与首页形成双位占位，平均排名进 **前 2.5**，CTR 提升至 **14%–20%** → **450–650 点击/季** |
| **Cursor 词簇** | 30 点击 / 217 展示（首页排名 7.7，但 CTR 14.3%） | 专属页解锁长尾安装与用法词曝光，展示扩容至 **3,000–6,000+** → **350–700 点击/季** |
| **Windsurf & Copilot 词簇** | 0 点击 / ~0 展示 | 从 0 实现首页收录占位 → **150–350 点击/季** |
| **方案 3 合计预期** | 非 Claude 工具词合计 ~335 点击/季 | 预计每季度净增 **+800 ~ +1,650** 次高精准安装意向点击，并顺带提升 **AI Assistant（ChatGPT / Perplexity / Claude）引用与直接引流** |
