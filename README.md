# UX Doctor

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
# 在你的项目根目录下
mkdir -p .claude/skills/ux-doctor
cp skill/SKILL.md .claude/skills/ux-doctor/SKILL.md
cp skill/frameworks.md .claude/skills/ux-doctor/frameworks.md
```

### 方式 2：复制到全局

```bash
# 所有项目都能使用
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

每个阶段输出结构化的摘要，最终的修复计划按优先级排列：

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

## 项目结构

```
ux-doctor/
├── README.md                  # 你正在读的文件
├── LICENSE
├── skill/
│   ├── SKILL.md               # 核心 Skill 文件（混合架构版）
│   └── frameworks.md          # 框架适配参考（路由发现 + 跳转检测 + 404 创建）
├── example-project/           # 示例项目（含故意埋入的 UX 问题）
│   ├── package.json
│   └── src/
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx                    # 首页（无引导）
│       │   ├── dashboard/page.tsx          # 仪表盘（空状态无引导）
│       │   ├── users/page.tsx              # 用户列表（删除无确认）
│       │   ├── users/[id]/page.tsx         # 用户详情（死胡同）
│       │   ├── settings/page.tsx           # 设置（保存无反馈）
│       │   ├── settings/advanced/page.tsx  # 高级设置（孤岛）
│       │   └── reports/export/page.tsx     # 报告导出（孤岛+死胡同）
│       └── components/layout/
│           ├── Sidebar.tsx                 # 侧边栏（含幽灵链接）
│           └── Header.tsx
└── examples/
    └── sample-report.md       # 示例诊断报告
```

## 设计理念

### 为什么不只是一个 lint 规则？

Lint 规则检查单个文件的代码质量。UX Doctor 检查的是**文件之间的关系**：

- 路由 A 是否有菜单入口？→ 需要交叉比对路由配置和导航组件
- 页面 B 是不是死胡同？→ 需要分析页面中的所有出站链接
- 术语是否一致？→ 需要扫描所有页面的用户可见文案

这些跨文件的关联分析是传统 lint 工具做不到的。

### 为什么用 Skill 而不是独立工具？

因为 UX Doctor 的修复能力依赖于 Claude Code 的代码编辑能力。它不只是输出报告——它能直接在你的代码里添加面包屑、修复导航、补充 loading 状态。这是一个纯报告工具做不到的。

### 为什么是混合架构？

- 纯 Skill：小项目够用，但大项目会因为上下文窗口限制导致分析质量下降
- 纯 Agent：小项目过于重量级，增加不必要的延迟和成本
- 混合架构：小项目轻量跑，大项目自动并行，兼顾效率和质量

## Contributing

欢迎贡献！以下是一些方向：

- **新框架支持：** 在 `frameworks.md` 中添加新框架的路由发现策略
- **新检查维度：** 在 SKILL.md 中添加新的 UX 检查项
- **示例项目：** 为其他框架（Vue、Angular 等）创建示例项目
- **实战报告：** 在真实项目上运行并分享诊断报告

## License

MIT
