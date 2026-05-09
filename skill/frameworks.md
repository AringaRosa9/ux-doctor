# 框架适配参考

各前端框架的路由发现策略、跳转检测模式和 404 页面创建方式。

---

## Next.js

### App Router（Next.js 13+）

**路由发现：**
```bash
find app/ -name "page.tsx" -o -name "page.jsx" -o -name "page.js"
```
- 目录路径即路由路径：`app/dashboard/page.tsx` → `/dashboard`
- 动态路由：`app/users/[id]/page.tsx` → `/users/:id`
- 路由组：`app/(admin)/settings/page.tsx` → `/settings`（圆括号目录不计入路径）
- 并行路由：`app/@modal/login/page.tsx` → 不是独立路由，跳过

**布局发现：**
```bash
find app/ -name "layout.tsx" -o -name "layout.jsx"
```
- `app/layout.tsx` 是根布局，所有页面继承
- `app/dashboard/layout.tsx` 是 dashboard 子布局
- 检查布局组件中是否包含导航元素（Sidebar, Header 等）

**跳转检测：**
```bash
grep -rn "from ['\"]next/link['\"]" --include="*.tsx" --include="*.jsx"
grep -rn "useRouter" --include="*.tsx" --include="*.jsx"
grep -rn "redirect(" --include="*.tsx" --include="*.jsx"
```
- `<Link href="/path">` — 声明式导航
- `router.push("/path")` / `router.replace("/path")` — 编程式导航
- `redirect("/path")` — 服务端重定向

**404 页面创建：**
- 文件：`app/not-found.tsx`
- 模板：
```tsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1>404</h1>
      <p>页面不存在</p>
      <Link href="/">返回首页</Link>
    </div>
  )
}
```

### Pages Router（Next.js 12 及以下）

**路由发现：**
```bash
find pages/ -name "*.tsx" -o -name "*.jsx" -o -name "*.js" | grep -v "_app" | grep -v "_document" | grep -v "_error" | grep -v "api/"
```
- 文件路径即路由路径：`pages/users/index.tsx` → `/users`
- 动态路由：`pages/users/[id].tsx` → `/users/:id`

**404 页面创建：**
- 文件：`pages/404.tsx`

---

## React (React Router)

### v6（createBrowserRouter）

**路由发现：**
```bash
grep -rn "createBrowserRouter\|createRoutesFromElements\|<Route " --include="*.tsx" --include="*.jsx"
```
- 找到路由配置文件后，提取所有 `path` 属性值
- 注意嵌套路由：子路由的完整路径 = 父路由 path + 子路由 path

**跳转检测：**
```bash
grep -rn "<Link to=\|<NavLink to=\|useNavigate\|navigate(" --include="*.tsx" --include="*.jsx"
```
- `<Link to="/path">` / `<NavLink to="/path">` — 声明式
- `const navigate = useNavigate(); navigate("/path")` — 编程式

**布局发现：**
- 搜索使用 `<Outlet />` 的组件，这些是布局组件
- 路由配置中 `element: <Layout />` + `children: [...]` 是嵌套布局

**404 页面创建：**
- 在路由配置最后添加兜底路由：
```tsx
{ path: "*", element: <NotFound /> }
```

### v5（Switch + Route）

**路由发现：**
```bash
grep -rn "<Route.*path=" --include="*.tsx" --include="*.jsx"
grep -rn "<Switch" --include="*.tsx" --include="*.jsx"
```

---

## Vue (Vue Router)

### Vue 3 + Vue Router 4

**路由发现：**
```bash
grep -rn "createRouter\|routes.*=.*\[" --include="*.ts" --include="*.js" --include="*.vue"
```
- 找到路由配置数组，提取 `path` 和 `component` / `name`
- 注意 `children` 嵌套路由

**跳转检测：**
```bash
grep -rn "<router-link to=\|<RouterLink to=\|useRouter\|\$router\.push\|\$router\.replace" --include="*.vue" --include="*.ts" --include="*.js"
```
- `<router-link :to="'/path'">` — 声明式
- `const router = useRouter(); router.push('/path')` — 编程式（Composition API）
- `this.$router.push('/path')` — 编程式（Options API）

**布局发现：**
- 搜索使用 `<router-view>` 或 `<RouterView>` 的组件
- 这些是布局组件，`<router-view>` 是子路由的渲染出口

**404 页面创建：**
```ts
{ path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
```

---

## Nuxt

### Nuxt 3

**路由发现：**
```bash
find pages/ -name "*.vue"
```
- 文件路径即路由：`pages/users/index.vue` → `/users`
- 动态路由：`pages/users/[id].vue` → `/users/:id`
- Catch-all：`pages/[...slug].vue` → 匹配所有未匹配的路由

**跳转检测：**
```bash
grep -rn "<NuxtLink to=\|navigateTo(\|useRouter" --include="*.vue" --include="*.ts"
```
- `<NuxtLink to="/path">` — 声明式
- `navigateTo('/path')` — 编程式
- `const router = useRouter(); router.push('/path')` — 编程式

**布局发现：**
```bash
find layouts/ -name "*.vue"
```
- `layouts/default.vue` 是默认布局
- 页面通过 `definePageMeta({ layout: 'admin' })` 指定布局
- 检查哪些页面设置了 `layout: false`

**404 页面创建：**
- 文件：`pages/[...slug].vue` 或 `error.vue`

---

## Angular

**路由发现：**
```bash
grep -rn "RouterModule.forRoot\|RouterModule.forChild\|Routes\s*=" --include="*.ts"
```
- 找到路由模块文件，提取 `path` 和 `component`
- 注意懒加载模块：`loadChildren` / `loadComponent`

**跳转检测：**
```bash
grep -rn "routerLink=\|this\.router\.navigate\|this\.router\.navigateByUrl" --include="*.ts" --include="*.html"
```
- `[routerLink]="['/path']"` — 模板中声明式
- `this.router.navigate(['/path'])` — 编程式

**布局发现：**
- 搜索包含 `<router-outlet>` 的组件
- 这些是布局/容器组件

**404 页面创建：**
```ts
{ path: '**', component: NotFoundComponent }
```

---

## SvelteKit

**路由发现：**
```bash
find src/routes/ -name "+page.svelte"
```
- 目录路径即路由：`src/routes/users/+page.svelte` → `/users`
- 动态路由：`src/routes/users/[id]/+page.svelte` → `/users/:id`

**跳转检测：**
```bash
grep -rn "<a href=\|goto(" --include="*.svelte" --include="*.ts"
```
- `<a href="/path">` — SvelteKit 自动拦截同源链接
- `import { goto } from '$app/navigation'; goto('/path')` — 编程式

**布局发现：**
```bash
find src/routes/ -name "+layout.svelte"
```

**404 页面创建：**
- 文件：`src/routes/+error.svelte`

---

## 通用跳转检测（所有框架）

除了框架特定的导航 API，还要检查：

```bash
# 原生跳转（通常是不规范用法）
grep -rn "window\.location\.href\s*=\|window\.location\.assign\|window\.location\.replace" --include="*.tsx" --include="*.jsx" --include="*.vue" --include="*.ts" --include="*.js" --include="*.svelte"

# window.open（新窗口打开）
grep -rn "window\.open(" --include="*.tsx" --include="*.jsx" --include="*.vue" --include="*.ts" --include="*.js"

# 原生 a 标签（可能绕过了框架路由）
grep -rn "<a\s.*href=" --include="*.tsx" --include="*.jsx" --include="*.vue" --include="*.html" --include="*.svelte" | grep -v "http://" | grep -v "https://" | grep -v "mailto:" | grep -v "#"
```

使用 `window.location` 进行内部导航是一个问题标记——它会导致整页刷新，丢失应用状态。
