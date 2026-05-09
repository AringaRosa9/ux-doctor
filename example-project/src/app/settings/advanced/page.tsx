// 高级设置：孤岛页面 — 存在但没有任何菜单或链接指向它
// 用户只有手动输入 URL 才能到达

export default function AdvancedSettingsPage() {
  return (
    <div>
      <h2>高级设置</h2>
      <div style={{ maxWidth: '500px' }}>
        <div style={{ marginBottom: '16px' }}>
          <label>API 密钥</label>
          <input type="text" placeholder="sk-..."
            style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label>Webhook URL</label>
          <input type="text" placeholder="https://..."
            style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </div>
        {/* BUG: 按钮文案叫"确认"，其他页面叫"保存" — 术语不一致 */}
        <button style={{ padding: '8px 24px', background: '#1890ff', color: '#fff', border: 'none', borderRadius: '4px' }}>
          确认
        </button>
      </div>
    </div>
  )
}
