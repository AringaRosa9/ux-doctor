// 用户列表页：
// BUG 1: 删除按钮没有二次确认
// BUG 2: 没有 loading 状态
// BUG 3: 术语混乱 — 这里叫"成员"，侧边栏叫"用户管理"
import Link from 'next/link'

const mockUsers = [
  { id: '1', name: '张三', role: '管理员' },
  { id: '2', name: '李四', role: '开发者' },
]

export default function UsersPage() {
  const handleDelete = (id: string) => {
    // BUG: 没有确认弹窗，直接删除
    fetch(`/api/users/${id}`, { method: 'DELETE' })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2>成员列表</h2>
        {/* BUG: 按钮文案叫"添加"，其他地方叫"新建"和"创建" */}
        <button onClick={() => window.location.href = '/users/create'}>添加成员</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #eee' }}>姓名</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #eee' }}>角色</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #eee' }}>操作</th>
          </tr>
        </thead>
        <tbody>
          {mockUsers.map(user => (
            <tr key={user.id}>
              <td style={{ padding: '8px' }}>
                <Link href={`/users/${user.id}`}>{user.name}</Link>
              </td>
              <td style={{ padding: '8px' }}>{user.role}</td>
              <td style={{ padding: '8px' }}>
                <button onClick={() => handleDelete(user.id)}
                  style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
                  移除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
