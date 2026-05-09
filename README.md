# UX Doctor

**English** | [中文](#中文) | [日本語](#日本語)

A Claude Code Skill that diagnoses and auto-fixes UX issues caused by vibe coding.

AI generates code fast, but the resulting pages are often "functional but frustrating" — broken navigation, orphan pages, unclear workflows, inconsistent interactions. UX Doctor systematically diagnoses these usability problems and generates fix code.

## What problems does it solve?

Typical outputs of vibe coding (AI-assisted rapid development):

| Problem | Symptom | User Reaction |
|---------|---------|---------------|
| **Orphan Pages** | Page exists but no menu or link points to it | "Where is this feature?" |
| **Dead Ends** | Can't navigate back from detail page | "How do I go back?" |
| **Ghost Links** | Menu points to non-existent page | "Nothing happens / 404" |
| **Broken Flow** | No clear order of operations | "What's next?" |
| **Missing Feedback** | Clicked save, no confirmation | "Did it work?" |
| **Inconsistent Terms** | Same thing called different names on different pages | "Is this the same thing?" |

**Root cause:** AI generates code page by page — each page works fine, but nobody designed the **connections between pages**.

## How does it work?

5-phase systematic diagnosis. Outer Skill controls the flow, inner Agent handles parallel analysis when needed:

```
/ux-doctor
  |
  +- Phase 1: Discovery
  |  Auto-detect tech stack, extract routes, analyze navigation
  |  Decision: pages > 30 -> enable Agent parallel mode
  |
  +- Phase 2: Topology                    <- parallelizable
  |  Build page reachability graph, find orphans/dead-ends/ghost links
  |
  +- Phase 3: Journey
  |  Walk core user flows, mark friction points step by step
  |
  +- Phase 4: Consistency                 <- parallelizable
  |  Check operation/terminology/visual consistency across pages
  |
  +- Phase 5: Auto-Fix
     Output prioritized fix plan, apply code changes after confirmation
```

### Hybrid Architecture

- **Small projects (<=30 pages):** Skill runs sequentially, simple and efficient
- **Large projects (>30 pages):** Phases 2 and 4 auto-launch Agent Workers in parallel, divide by module

## Framework Support

| Framework | Router | Status |
|-----------|--------|--------|
| Next.js 13+ | App Router | ✅ Full |
| Next.js 12 | Pages Router | ✅ Full |
| React | React Router v5/v6 | ✅ Full |
| Vue 3 | Vue Router 4 | ✅ Full |
| Nuxt 3 | File-based | ✅ Full |
| Angular | Angular Router | ✅ Full |
| SvelteKit | File-based | ✅ Full |

## Installation

### Option 1: Copy to project (recommended)

```bash
mkdir -p .claude/skills/ux-doctor
cp skill/SKILL.md .claude/skills/ux-doctor/SKILL.md
cp skill/frameworks.md .claude/skills/ux-doctor/frameworks.md
```

### Option 2: Copy to global

```bash
cp -r skill/ ~/.claude/skills/ux-doctor/
```

Then type `/ux-doctor` in Claude Code to run.

## Quick Start

The repo includes an example project with intentional UX issues:

```bash
cd example-project
# Type /ux-doctor in Claude Code
```

Issues embedded in the example:
- 2 orphan pages (`/settings/advanced`, `/reports/export`)
- 2 dead-end pages (`/users/[id]`, `/reports/export`)
- 1 ghost link (sidebar "Analytics" -> `/analytics` doesn't exist)
- Delete without confirmation dialog
- Save without feedback
- Empty state without guidance
- Inconsistent terminology
- `window.location` instead of `<Link>` causing full page reload

Full report example: [`examples/sample-report.md`](examples/sample-report.md)

## Sample Output

Each phase outputs a structured summary. The final fix plan is prioritized:

```
P0 - Must Fix
  1. [Orphan] /settings/advanced - Add "Advanced Settings" entry under Settings menu
  2. [Dead End] /users/[id] - Add breadcrumb: Home > Users > User Detail

P1 - Should Fix
  3. [Empty State] /dashboard - Add "Create your first project" guidance
  4. [No Confirm] /users delete - Add Modal.confirm

P2 - Nice to Have
  5. [Terms] Unify to "Create" (replace 3x "Add" and 2x "New")
```

Users can choose: fix all / fix P0 only / confirm one by one.

## Project Structure

```
ux-doctor/
├── README.md
├── LICENSE
├── skill/
│   ├── SKILL.md               # Core Skill (hybrid architecture)
│   └── frameworks.md          # Framework reference (route discovery + link detection + 404)
├── example-project/           # Example project with intentional UX issues
│   ├── package.json
│   └── src/
└── examples/
    └── sample-report.md       # Sample diagnostic report
```

## Design Philosophy

**Why not just a lint rule?** Lint checks single files. UX Doctor checks **relationships between files** — cross-referencing route configs, navigation components, and page links. Traditional linters can't do this.

**Why a Skill, not a standalone tool?** UX Doctor's fix capability depends on Claude Code's code editing ability. It doesn't just report — it directly adds breadcrumbs, fixes navigation, and adds loading states in your code.

**Why hybrid architecture?** Pure Skill degrades on large projects (context window limits). Pure Agent is overkill for small projects. Hybrid adapts automatically.

## Contributing

- **New frameworks:** Add route discovery strategies in `frameworks.md`
- **New checks:** Add UX check items in `SKILL.md`
- **Example projects:** Create examples for Vue, Angular, etc.
- **Real-world reports:** Run on real projects and share results

## License

MIT

---

<a id="中文"></a>

# UX Doctor

[English](#ux-doctor) | **中文** | [日本語](#日本語)

**专治 vibe coding 产生的前端 UX 问题。**

用 AI 生成代码很快，但生成的页面往往"能用但不好用"——导航断裂、页面孤岛、流程不清、交互不一致。UX Doctor 是一个 Claude Code Skill，能自动诊断这些系统性可用性问题，并生成修复代码。

## 它解决什么问题？

Vibe coding（AI 辅助快速开发）的典型产物：

| 问题 | 表现 | 用户感受 |
|------|------|----------|
| **页面孤岛** | 页面存在但没有任何菜单或链接指向它 | "这个功能在哪？" |
| **死胡同** | 进了详情页就回不去列表 | "我怎么回去？" |
| **幽灵链接** | 菜单指向不存在的页面 | "点了没反应/404" |
| **流程断裂** | 不知道先做什么后做什么 | "然后呢？" |
| **缺少反馈** | 点了保存不知道成功没 | "生效了吗？" |
| **术语混乱** | 同一个东西在不同页面叫不同名字 | "这是同一个东西吗？" |

**根本原因：** AI 按指令逐页生成代码，每个页面功能完整，但没有人设计过页面之间的**连接关系**。

## 它是怎么工作的？

5 个阶段的系统化诊断，外层 Skill 控制流程，内层按需启用 Agent 并行分析：

```
/ux-doctor
  │
  ├─ 阶段 1：Discovery（全局探测）
  │  自动识别技术栈、提取路由清单、分析导航结构
  │  决策：页面数 > 30 → 后续启用 Agent 并行模式
  │
  ├─ 阶段 2：Topology（拓扑分析）           ← 可并行
  │  构建页面可达性图，找出孤岛/死胡同/幽灵链接
  │
  ├─ 阶段 3：Journey（旅程模拟）
  │  站在用户视角走核心流程，逐步标记摩擦点
  │
  ├─ 阶段 4：Consistency（一致性审计）       ← 可并行
  │  检查操作模式/术语/视觉的跨页面一致性
  │
  └─ 阶段 5：Auto-Fix（自动修复）
     按优先级输出修复计划，确认后直接改代码
```

### 混合架构

- **小项目（≤ 30 页面）：** Skill 顺序执行，简单高效
- **大项目（> 30 页面）：** 阶段 2 和 4 自动启用多个 Agent Worker 并行分析，按模块分治

## 框架支持

| 框架 | 路由方案 | 支持状态 |
|------|----------|----------|
| Next.js 13+ | App Router | ✅ 完整支持 |
| Next.js 12 | Pages Router | ✅ 完整支持 |
| React | React Router v5/v6 | ✅ 完整支持 |
| Vue 3 | Vue Router 4 | ✅ 完整支持 |
| Nuxt 3 | 文件路由 | ✅ 完整支持 |
| Angular | Angular Router | ✅ 完整支持 |
| SvelteKit | 文件路由 | ✅ 完整支持 |

## 安装

### 方式 1：复制到项目（推荐）

```bash
mkdir -p .claude/skills/ux-doctor
cp skill/SKILL.md .claude/skills/ux-doctor/SKILL.md
cp skill/frameworks.md .claude/skills/ux-doctor/frameworks.md
```

### 方式 2：复制到全局

```bash
cp -r skill/ ~/.claude/skills/ux-doctor/
```

安装后在 Claude Code 中输入 `/ux-doctor` 即可触发。

## 快速体验

项目自带了一个故意包含各种 UX 问题的示例项目：

```bash
cd example-project
# 在 Claude Code 中输入 /ux-doctor
```

示例项目中埋的问题：
- 2 个孤岛页面（`/settings/advanced`, `/reports/export`）
- 2 个死胡同页面（`/users/[id]`, `/reports/export`）
- 1 个幽灵链接（侧边栏"数据分析" → `/analytics` 不存在）
- 删除操作没有确认弹窗
- 保存操作没有反馈
- 空状态没有引导
- 术语不一致（用户/成员、新建/创建/添加、保存/确认）
- 使用 `window.location` 代替 `<Link>` 导致整页刷新

完整的诊断报告示例见 [`examples/sample-report.md`](examples/sample-report.md)。

## 诊断报告长什么样？

```
🔴 P0 — 必须修复
  1. [孤岛] /settings/advanced — 在侧边栏"设置"下添加"高级设置"入口
  2. [死胡同] /users/[id] — 添加面包屑：首页 > 用户列表 > 用户详情

🟡 P1 — 建议修复
  3. [空状态] /dashboard — 添加"创建第一个项目"引导
  4. [删除确认] /users 删除按钮 — 添加 Modal.confirm

🟢 P2 — 优化项
  5. [术语] 统一为"新建"（替换 3 处"创建"和 2 处"添加"）
```

用户可以选择：全部修复 / 只修复 P0 / 逐项确认。

## 设计理念

**为什么不只是 lint 规则？** Lint 检查单个文件。UX Doctor 检查的是**文件之间的关系**——交叉比对路由配置、导航组件和页面链接。传统 lint 做不到。

**为什么用 Skill 而不是独立工具？** UX Doctor 的修复能力依赖 Claude Code 的代码编辑能力。它不只是出报告——它能直接改代码。

**为什么是混合架构？** 纯 Skill 在大项目会因上下文窗口限制降质。纯 Agent 对小项目过重。混合架构自动适配。

## 贡献

- **新框架支持：** 在 `frameworks.md` 中添加路由发现策略
- **新检查维度：** 在 `SKILL.md` 中添加 UX 检查项
- **示例项目：** 为其他框架创建示例项目
- **实战报告：** 在真实项目上运行并分享诊断报告

## 许可证

MIT

---

<a id="日本語"></a>

# UX Doctor

[English](#ux-doctor) | [中文](#中文) | **日本語**

**Vibe codingが生み出すフロントエンドUX問題を自動診断・修復するClaude Code Skill。**

AIによるコード生成は高速ですが、生成されたページは「動くけど使いにくい」ことが多い——ナビゲーションの断絶、孤立ページ、不明瞭なフロー、一貫性のないインタラクション。UX Doctorはこれらのユーザビリティ問題を体系的に診断し、修復コードを生成します。

## どんな問題を解決するか？

Vibe coding（AI支援による高速開発）の典型的な産物：

| 問題 | 症状 | ユーザーの反応 |
|------|------|----------------|
| **孤立ページ** | ページは存在するが、メニューやリンクがない | 「この機能どこ？」 |
| **行き止まり** | 詳細ページから一覧に戻れない | 「どうやって戻るの？」 |
| **ゴーストリンク** | メニューが存在しないページを指す | 「押しても反応しない/404」 |
| **フロー断絶** | 何を先にやるべきか分からない | 「次は？」 |
| **フィードバック欠如** | 保存を押したが成功したか不明 | 「反映された？」 |
| **用語の不統一** | 同じものが異なるページで異なる名前 | 「これ同じもの？」 |

**根本原因：** AIは指示に従いページ単位でコードを生成する——各ページは機能的だが、ページ間の**つながり**を誰もデザインしていない。

## どう動くのか？

5フェーズの体系的診断。外層のSkillがフローを制御し、内層のAgentが必要に応じて並列分析：

```
/ux-doctor
  │
  ├─ Phase 1：Discovery（全体探索）
  │  技術スタック自動検出、ルート一覧抽出、ナビ構造分析
  │  判定：ページ数 > 30 → Agent並列モード有効化
  │
  ├─ Phase 2：Topology（トポロジー分析）      ← 並列可能
  │  ページ到達可能性グラフ構築、孤立/行き止まり/ゴーストリンク検出
  │
  ├─ Phase 3：Journey（ジャーニーシミュレーション）
  │  ユーザー視点でコアフローを歩き、摩擦ポイントを特定
  │
  ├─ Phase 4：Consistency（一貫性監査）        ← 並列可能
  │  操作パターン/用語/ビジュアルのクロスページ一貫性チェック
  │
  └─ Phase 5：Auto-Fix（自動修復）
     優先度別の修復計画を出力、確認後にコードを直接修正
```

### ハイブリッドアーキテクチャ

- **小規模プロジェクト（30ページ以下）：** Skillが逐次実行、シンプルで効率的
- **大規模プロジェクト（30ページ超）：** Phase 2と4でAgent Workerを並列起動、モジュール単位で分割処理

## フレームワーク対応

| フレームワーク | ルーター | 対応状況 |
|---------------|----------|----------|
| Next.js 13+ | App Router | ✅ 完全対応 |
| Next.js 12 | Pages Router | ✅ 完全対応 |
| React | React Router v5/v6 | ✅ 完全対応 |
| Vue 3 | Vue Router 4 | ✅ 完全対応 |
| Nuxt 3 | ファイルベース | ✅ 完全対応 |
| Angular | Angular Router | ✅ 完全対応 |
| SvelteKit | ファイルベース | ✅ 完全対応 |

## インストール

### 方法1：プロジェクトにコピー（推奨）

```bash
mkdir -p .claude/skills/ux-doctor
cp skill/SKILL.md .claude/skills/ux-doctor/SKILL.md
cp skill/frameworks.md .claude/skills/ux-doctor/frameworks.md
```

### 方法2：グローバルにコピー

```bash
cp -r skill/ ~/.claude/skills/ux-doctor/
```

インストール後、Claude Codeで `/ux-doctor` と入力して実行。

## クイックスタート

意図的にUX問題を埋め込んだサンプルプロジェクト付き：

```bash
cd example-project
# Claude Codeで /ux-doctor と入力
```

サンプルに埋め込まれた問題：
- 孤立ページ 2件（`/settings/advanced`, `/reports/export`）
- 行き止まりページ 2件（`/users/[id]`, `/reports/export`）
- ゴーストリンク 1件（サイドバー「データ分析」→ `/analytics` 存在しない）
- 確認ダイアログなしの削除操作
- フィードバックなしの保存操作
- ガイダンスなしの空状態
- 用語の不統一
- `<Link>`の代わりに`window.location`を使用（フルページリロード発生）

完全な診断レポート例：[`examples/sample-report.md`](examples/sample-report.md)

## 診断レポートの例

```
P0 — 必須修復
  1. [孤立] /settings/advanced — サイドバー「設定」に「詳細設定」を追加
  2. [行き止まり] /users/[id] — パンくず追加：ホーム > ユーザー一覧 > ユーザー詳細

P1 — 推奨修復
  3. [空状態] /dashboard — 「最初のプロジェクトを作成」ガイダンスを追加
  4. [確認なし] /users 削除ボタン — Modal.confirmを追加

P2 — 改善項目
  5. [用語] 「新規作成」に統一（「追加」3箇所、「作成」2箇所を置換）
```

選択可能：全修復 / P0のみ / 1件ずつ確認。

## 設計思想

**なぜlintルールではないのか？** Lintは単一ファイルをチェックする。UX Doctorは**ファイル間の関係**をチェックする——ルート設定、ナビコンポーネント、ページリンクのクロスリファレンス。従来のlintでは不可能。

**なぜSkillであり、独立ツールではないのか？** UX Doctorの修復機能はClaude Codeのコード編集能力に依存する。レポートだけでなく、コードを直接修正できる。

**なぜハイブリッドアーキテクチャか？** 純粋なSkillは大規模プロジェクトでコンテキストウィンドウの制約により品質が低下する。純粋なAgentは小規模プロジェクトには過剰。ハイブリッドは自動的に適応する。

## コントリビューション

- **新フレームワーク対応：** `frameworks.md`にルート探索戦略を追加
- **新チェック項目：** `SKILL.md`にUXチェック項目を追加
- **サンプルプロジェクト：** Vue、Angular等のサンプルを作成
- **実践レポート：** 実プロジェクトで実行し結果を共有

## ライセンス

MIT
