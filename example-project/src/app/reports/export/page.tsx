// 报告导出页：
// BUG 1: 孤岛页面 — 没有任何菜单入口
// BUG 2: 死胡同 — 没有返回按钮
// BUG 3: 不在全局 Layout 内（下面单独定义了 layout）
// BUG 4: 术语 — 这里叫"创建报告"，其他地方用"新建"和"添加"

export default function ReportExportPage() {
  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>导出报告</h2>
      <div style={{ marginBottom: '16px' }}>
        <label>报告类型</label>
        <select style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
          <option>月度汇总</option>
          <option>项目进度</option>
          <option>成员工作量</option>
        </select>
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label>时间范围</label>
        <input type="date" style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
      </div>
      {/* BUG: 没有返回按钮，用户卡在这个页面 */}
      <button style={{ padding: '8px 24px', background: '#52c41a', color: '#fff', border: 'none', borderRadius: '4px' }}>
        创建报告
      </button>
    </div>
  )
}
