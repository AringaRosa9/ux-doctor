// 设置页：
// BUG 1: 保存按钮没有 loading 状态
// BUG 2: 保存成功没有反馈提示
// BUG 3: 没有指向"高级设置"子页面的入口

export default function SettingsPage() {
  const handleSave = () => {
    // BUG: 没有 loading，没有成功/失败提示
    fetch('/api/settings', {
      method: 'POST',
      body: JSON.stringify({ theme: 'light' }),
    })
  }

  return (
    <div>
      <h2>设置</h2>
      <div style={{ maxWidth: '500px' }}>
        <div style={{ marginBottom: '16px' }}>
          <label>平台名称</label>
          <input type="text" defaultValue="Vibe项目管理平台"
            style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label>主题</label>
          <select style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
            <option value="light">浅色</option>
            <option value="dark">深色</option>
          </select>
        </div>
        {/* BUG: 没有指向 /settings/advanced 的链接，高级设置成了孤岛 */}
        <button onClick={handleSave}
          style={{ padding: '8px 24px', background: '#1890ff', color: '#fff', border: 'none', borderRadius: '4px' }}>
          保存
        </button>
      </div>
    </div>
  )
}
