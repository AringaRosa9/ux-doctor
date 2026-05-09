// BUG: 侧边栏菜单项存在多个 UX 问题
// 1. "数据分析"指向 /analytics，但这个路由不存在（幽灵链接）
// 2. /settings/advanced 和 /reports/export 页面存在但没有菜单入口（孤岛页面）
// 3. "用户管理"和"成员列表"指向同一个概念但术语不一致

import Link from 'next/link'

const menuItems = [
  { label: '仪表盘', path: '/dashboard', icon: '📊' },
  { label: '用户管理', path: '/users', icon: '👥' },
  { label: '设置', path: '/settings', icon: '⚙️' },
  { label: '数据分析', path: '/analytics', icon: '📈' },  // 幽灵链接：/analytics 不存在
]

export function Sidebar() {
  return (
    <nav style={{
      width: '220px',
      minHeight: '100vh',
      background: '#001529',
      padding: '16px 0',
    }}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link
              href={item.path}
              style={{
                display: 'block',
                padding: '12px 24px',
                color: '#ffffffa6',
                textDecoration: 'none',
                fontSize: '14px',
              }}
            >
              {item.icon} {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
