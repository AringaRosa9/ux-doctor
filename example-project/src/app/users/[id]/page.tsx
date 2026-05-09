// 用户详情页：死胡同 — 没有返回按钮、没有面包屑，用户到了这里回不去
// BUG 1: 死胡同页面
// BUG 2: 没有 loading 状态
// BUG 3: 没有错误处理

export default function UserDetailPage({ params }: { params: { id: string } }) {
  // BUG: 没有 loading 和 error 状态处理
  const user = { id: params.id, name: '张三', email: 'zhangsan@example.com', role: '管理员' }

  return (
    <div>
      {/* BUG: 没有返回按钮或面包屑 */}
      <h2>用户详情</h2>
      <div style={{ background: '#fafafa', padding: '24px', borderRadius: '8px' }}>
        <p><strong>姓名：</strong>{user.name}</p>
        <p><strong>邮箱：</strong>{user.email}</p>
        <p><strong>角色：</strong>{user.role}</p>
      </div>
      <div style={{ marginTop: '16px' }}>
        {/* BUG: 编辑按钮用 window.location 而不是 Link，会整页刷新 */}
        <button onClick={() => window.location.href = `/users/${params.id}/edit`}>
          修改信息
        </button>
      </div>
    </div>
  )
}
