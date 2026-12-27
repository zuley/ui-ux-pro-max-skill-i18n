# 方案 1：高曝光、超低点击率（CTR）页面抢救方案

> **数据基线**：Google Search Console（2026-09-23 ~ 2026-12-22，近 3 个月） & Google Analytics 4（2026-11-26 ~ 2026-12-23，近 28 天）  
> **适用仓库**：`ui-ux-pro-max-skill-i18n`（非官方多语言翻译与学习资源站，上游基线 `ui-ux-pro-max-cli@2.15.0`）

---

## 一、 问题诊断：为什么这三个页面有近 5 万次展示却几乎无人点击？

通过 GSC 按单页（Page）下钻核心页面表现，发现除此前注意到的 `/docs/getting-started/` 与 `/tutorials/` 外，**`/blog/` 首页同样存在严重的“高展示、零点击”现象**。三个页面合计消耗了 **48,768 次 Google 搜索展示**，却仅换来 **88 次点击（加权平均 CTR 仅 0.18%）**：

| 目标页面 | 近 3 个月展示 | 近 3 个月点击 | CTR | 平均排名 | 对比基准（同站点成功页） |
| :--- | ---: | ---: | ---: | ---: | :--- |
| `/docs/getting-started/` | **22,553** | **67** | **0.3%** | 6.2 | `/docs/cli-reference/`：31,006 展示 / **3,018 点击 / 9.7% CTR** |
| `/tutorials/` | **13,904** | **21** | **0.2%** | 4.9 | `/examples/`：18,297 展示 / **691 点击 / 3.8% CTR** |
| `/blog/` | **12,311** | **0** | **0.0%** | 3.7 | `/blog/avoiding-ai-slop/`：21,723 展示 / **852 点击 / 3.9% CTR** |
| **三页合计** | **48,768** | **88** | **0.18%** | **5.2** | `/docs/examples/`：27,494 展示 / **784 点击 / 2.9% CTR** |

### 1.1 单页查询词下钻：揭示真正的底层归因（Sitelinks 伴生展示）

继续对 `/docs/getting-started/` 与 `/tutorials/` 过滤具体查询词后，数据清晰揭示了根因：

* **`/docs/getting-started/` 的 Top 查询词**：
  * `ui ux pro max skill`：5,028 展示 / 9 点击（CTR **0.2%** / 排名 5.4）
  * `ui ux pro max`：4,103 展示 / 8 点击（CTR **0.2%** / 排名 4.7）
  * `ui/ux pro max`：1,637 展示 / 3 点击（CTR **0.2%** / 排名 5.4）
  * `ui-ux-pro-max`：796 展示 / 1 点击（CTR **0.1%** / 排名 6.2）
  * `ui ux pro max skill claude`：418 展示 / **0 点击**（排名 4.0）
* **`/tutorials/` 的 Top 查询词**：
  * `ui ux pro max`：3,586 展示 / 1 点击（CTR **0.0%** / 排名 3.8）
  * `ui ux pro max skill`：2,519 展示 / **0 点击**（排名 3.5）
  * `ui/ux pro max`：1,795 展示 / **0 点击**（排名 5.5）
  * `ui-ux-pro-max`：863 展示 / **0 点击**（排名 5.7）
  * `how to use ui ux pro max skill`：59 展示 / 1 点击（CTR 1.7% / 排名 **8.6**）

**核心归因结论（两大结构性短板）**：

1. **短板 A：在首页下方作为 Google Sitelinks 曝光时，锚点标题严重缺乏“行动吸引力”**
   * 当用户搜索 `ui ux pro max skill` 时，Google 在你的首页 `/`（第 2.4–3.6 名）下方会展示 2–4 个站内链接（Sitelinks）。每一次首页曝光，这些 Sitelink 都会同步记入一次展示。
   * 同样是 Sitelink，用户看到 **`Installation Guide`**（`/docs/cli-reference/`）时会立刻点击（CTR **9.7%**），因为他们需要复制安装命令；看到 **`Website demo references`**（`/examples/`）会点进去看效果（CTR **3.8%**）。
   * 但看到 **`What is UI UX Pro Max Skill?`**（概念科普口吻）、干瘪的 **`Tutorials`**、以及宽泛的 **`Blog`** 时，已经知道这个工具并带着实操目的搜索的开发者几乎不会点——直接点了首页或 `Installation Guide`。
2. **短板 B：索引页内容过薄 + 缺少独立非品牌/实操长尾词定位**
   * `/tutorials/` 列表页目前只有 **1 个教程系列卡片**（`Build a SaaS landing page`），页面文字总量极少（Thin Content），因此即使在真正匹配教程意图的 `how to use ui ux pro max skill` 上也只排到第 **8.6 名**（反倒是 `/docs/examples/` 排到第 **1.5 名**、CTR **15.8%**）。
   * `/blog/` 列表页的副标题是 `"Independent learning notes and prompt examples; not official project announcements."`，完全没有包含任何搜索意图词（如 `AI UI Prompts`、`Design Systems`、`Avoiding AI Slop`、`Dark Mode`、`Tailwind`），在 SERP 摘要里无法勾起点击欲。
   * 此外，`/docs/examples/`（“如何使用”）虽然在 `how to use ui ux pro max skill` 排名 1.5、CTR 15.8%，但在品牌词 Sitelink 展示 6,245 次时 CTR 仅 0.2%，且其 URL 路径 `/docs/examples/` 与演示画廊 `/examples/` 在语义上容易混淆。

---

## 二、 完整优化方案（兼顾 Sitelink CTR 提升与独立长尾词排名）

> **身份合规前提**：所有标题与摘要改造均遵循仓库 `AGENTS.md` 规定，保持非官方多语言翻译与独立学习站定位，不冒充上游官方作者，所有目录计数继续通过 `[[styles]]` / `[[palettes]]` 等 token 由 `resolveCatalogMessages` 动态注入。

### 2.1 重塑高曝光页面的 `<title>`、`<meta name="description">` 与导航/Sitelink 文本

Google 生成 Sitelink 文本主要抓取三处信号：**目标页 `<title>`、目标页 `<h1>`、以及指向该页的顶栏/页脚锚文本**。建议将这四个页面的文案从“泛泛的类别名”升级为“结果导向 + 清晰数字/动作”：

| 页面 | 当前 `<title>` / 摘要问题 | 建议改造方案（英文主站示例，同步翻译至 `zh/vi/ja/hi`） | 改造预期效果 |
| :--- | :--- | :--- | :--- |
| `/docs/getting-started/` | Title: `What is UI UX Pro Max Skill? \| UI UX Pro Max Skill`<br>问题：停留在“是什么”，对已搜索品牌词的用户零点击冲动 | **Title**：`Quick Start & Core Features ([[styles]] Styles, [[stacks]] Stacks) \| UI UX Pro Max Skill`<br>**H1 / 侧边栏**：`Quick Start & Overview`<br>**Meta Description**：`Start using UI UX Pro Max Skill in 3 minutes: architecture overview, [[styles]] UI styles, [[palettes]] palettes, [[stacks]] stacks, and workflow comparison — unofficial docs.` | 将科普页转化为“3 分钟快速上手 + 核心能力总览”，同时承接 `quick start`、`features`、`getting started` 独立词 |
| `/tutorials/` | Title: `Tutorials \| UI UX Pro Max Skill`<br>问题：过于宽泛，看不出学什么、产出什么 | **Title**：`UI UX Pro Max Tutorials: Step-by-Step Walkthroughs \| UI UX Pro Max Skill`<br>**Meta Description**：`Hands-on step-by-step tutorials for shipping real UIs with UI UX Pro Max Skill — build a 5-step SaaS landing page, pick palettes, and iterate prompts.` | 让 Sitelink 和独立 SERP 一眼看到“5 步实战 SaaS 落地页”，显著拉升点击意愿 |
| `/blog/` | Title: `Blog \| UI UX Pro Max Skill`<br>Desc: `Independent learning notes and prompt examples; not official project announcements.`<br>问题：摘要全是免责声明，缺少技术关键词与干货预告 | **Title**：`AI UI Design Blog: Prompts, Tokens & Anti-Slop Guides \| UI UX Pro Max Skill`<br>**Meta Description**：`Practical notes on avoiding AI slop, dark mode contrast, font pairings, and design tokens with UI UX Pro Max Skill. Unofficial independent learning notes.` | 保留非官方声明的同时，把已被 GSC 验证高点击的 `avoiding AI slop`、`dark mode`、`font pairings`、`design tokens` 放入摘要首句 |
| `/docs/examples/` | Title: `How to Use \| UI UX Pro Max Skill`<br>问题：在品牌词 Sitelink 下不够具体，且易与 `/examples/` 混淆 | **Title**：`How to Use & Prompt Templates (Claude, Cursor, Codex) \| UI UX Pro Max Skill`<br>**Meta Description**：`Copy-paste prompt templates, slash commands (/ui-ux-pro-max, $ui-ux-pro-max), and worked examples for Claude Code, Cursor, Windsurf, and Codex.` | 保留 `How to Use`（稳住现有第 1.5 名），同时新增 `Prompt Templates` 和多工具命令词，拉高 Sitelink CTR 与工具词覆盖 |

> **关键细节检查**：中文（`zh`）、日语（`ja`）等其他 4 个语种的标题与摘要同步按 `lib/seo.ts` 的长度上限（英文/越文 ≤ 155 字符，中日文 ≤ 110 字符）精心本地化，确保在 SERP 既不截断又能准确传达干货卖点。

---

### 2.2 解决 `/tutorials/` 和 `/blog/` 的“薄索引页（Thin Index）”问题

仅有 Title 优化还不够，如果页面本身内容过薄，Google 在非品牌词上仍不会给出高排名，且用户点进来停留时间短（GA4 显示 `/tutorials/build-a-saas-landing` 平均停留仅 **6 秒**）。

#### A. 升级 `/tutorials/` 索引页（`app/[locale]/tutorials/page.tsx`）
1. **首屏增加「学习路径导览 + 章节直达清单」**：
   * 在系列卡片下方直接展开当前系列（及后续新增系列）的 5 个核心步骤链接与每步产出物说明（如 Step 01 选风格与配色、Step 02 首轮提示词模板、Step 03 最小迭代法、Step 04 真实数据图表、Step 05 上线自检表），使索引页本身具备丰富的语义文本（300–500 词）与深层步骤直链。
2. **补充 `ItemList` / `Course` 轻量结构化数据**：
   * 在 `/tutorials/` 与 `/tutorials/[series]/` 页面增加 `ItemList`（指向各分步教程 URL 与排序 `position`），帮助搜索引擎理解这是一个结构化的多步实战课程。
3. **规划新增第 2–3 个高需求实战系列**（彻底告别“只有 1 个卡片”的尴尬）：
   * 系列 2（优先级最高）：**《用 UI UX Pro Max Skill + Tailwind 打造暗黑模式 SaaS 仪表盘》**（精准承接 `dark mode`、`dashboard`、`tailwind`、`shadcn` 需求）。
   * 系列 3：**《在 Cursor / Antigravity / Codex 中为现有项目统一设计系统》**（与方案 3 联动，承接非 Claude 开发者）。

#### B. 升级 `/blog/` 索引页（`app/[locale]/blog/page.tsx`）
1. **增加「精选必读（Featured / Most Popular）」顶部导读位**：
   * 将全站已验证流量最高的 `avoiding-ai-slop`（五语超 1,050 点击）与高潜力的 `dark-mode-thats-actually-dark`、`glassmorphism-neumorphism-flat` 放在显眼推荐区，并补充简短主题分类说明（Prompt 工程 / 配色与暗黑模式 / 字体与排版 / 设计系统落地）。
2. **补充 `CollectionPage` + `ItemList` JSON-LD**，强化博客聚合页的内容语义信号。

#### C. 优化 `/docs/getting-started/` 首屏结构（`content/docs/page-definitions.tsx`）
1. **首屏顶部新增 30 秒速览卡片（TL;DR Quick Box）**：
   * 当前 `/docs/getting-started/` 打开后是纯文字“为什么设计智能很重要”。在 `<section id="overview">` 上方加入一块精炼的「3 步快速开始（安装命令 → 触发方式 → 核心目录速查）」摘要框，并放一个直接跳转到 `/docs/cli-reference/`（安装指南）和 `/examples/`（39+ 演示）的快捷按钮，把从 Sitelink 进入的用户顺畅导流至高互动深层页面。
2. **强化首页到文档页的锚文本信号**：
   * 检查 [navbar.tsx](file:///Users/zley/WORK/Github/ui-ux-pro-max-skill-i18n/components/navbar.tsx) 和 [footer.tsx](file:///Users/zley/WORK/Github/ui-ux-pro-max-skill-i18n/components/footer.tsx) 中指向 `/docs/getting-started/`、`/tutorials/`、`/blog/` 的文案与 `title`/周边语义，确保导航清晰简洁，同时把 `QuickStart` 区块（`components/quick-start.tsx`）的按钮链接与描述打磨得与目标页定位完全一致。

---

## 三、 仓库代码级改动清单

| 步骤 | 目标文件 | 具体改动内容 |
| :---: | :--- | :--- |
| 1 | `messages/{en,zh,vi,ja,hi}.json` | 更新 `docs.nav.gettingStarted`、`docs.nav.examples`、`tutorials.title/subtitle`、`blog.title/subtitle`（新增独立的 `metaTitle` / `metaDescription` 字段，避免把页面可见的简短 `<h1>` 变得过长！） |
| 2 | `app/[locale]/docs/[slug]/page.tsx` | `generateMetadata` 优先读取 `metaTitle` / `metaDescription`（若未定义则回退 `titleKey` / `descriptionKey`），做到 **SERP Title 高点击率 + 页面 H1 简洁清爽** 两全其美 |
| 3 | `app/[locale]/tutorials/page.tsx` & `app/[locale]/blog/page.tsx` | 接入独立 `metaTitle` / `metaDescription`；在 `/tutorials/` 卡片内嵌展示前 5 步快速直达清单；补充 `CollectionPage` / `ItemList` JSON-LD |
| 4 | `content/docs/page-definitions.tsx` | 在 `getting-started` 顶部增加 3 步速览 Quick Box 与内链引导 |
| 5 | `scripts/check-content.mjs` & `scripts/postbuild.mjs` | 运行五语言 key 对齐检查、token 校验与全站 SEO 守卫验证 |

> **关键设计技巧**：不要把 `navbar.tutorials`（导航栏按钮显示 `"Tutorials"`）改长，而是通过在 `messages/*.json` 中增加专门的 `metaTitle` / `metaDescription` 字段，只优化搜索引擎看到的 `<title>` 和 `<meta name="description">`，既不影响顶部导航栏的清爽排版，又能最大化 SERP 点击率！

---

## 四、 实施排期、预期收益与验收指标

### 实施排期（总计约 0.5–1 个工作日）
* **Day 1 上午**：改造 `messages/*.json` 独立 SEO 元数据字段与 4 个目标页的 `generateMetadata` + `/tutorials/` 步骤预览展开 + `ItemList` JSON-LD，本地跑通 `check:content` / `lint` / `build:cf` 并发布。
* **Day 1 下午**：在 GSC「网址检查」中对 `/docs/getting-started/`、`/tutorials/`、`/blog/`、`/docs/examples/`（及 `/vi/`、`/ja/`、`/zh/` 对应页）手动提交“请求编入索引”，加速 Google 重抓新标题。
* **第 2–4 周（观察窗口）**：在 GSC 记录变更前后 28 天对比数据。

### 预期量化收益（上线 28 天后验收标准）
* `/docs/getting-started/`：CTR 由 **0.3% → 1.5%–2.5%**（单页每季度预计新增 **+270 ~ +500** 点击，年化 **+1,100 ~ +2,000** 点击）。
* `/tutorials/`：CTR 由 **0.2% → 1.2%–2.0%**（同步改善 `how to use ui ux pro max skill` 排名从 8.6 进入前 5，每季度新增 **+150 ~ +260** 点击）。
* `/blog/`：CTR 由 **0.0% → 1.0%–1.8%**（每季度新增 **+120 ~ +220** 点击）。
* `/docs/examples/`：整体 CTR 由 **2.9% → 4.5%+**（每季度新增 **+400+** 点击）。
* **方案 1 合计预期**：在不依赖大改架构或外链建设的前提下，仅靠抢救现有已有的 7.6 万+ 季度展示存量，即可预计每季度净增 **+950 ~ +1,400** 次高意图自然搜索点击（**+10% 左右的非首页自然流量增量**）。
