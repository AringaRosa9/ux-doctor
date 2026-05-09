// 仪表盘：空状态没有引导，新用户看到的是一片空白
export default function DashboardPage() {
  const projects: any[] = []

  return (
    <div>
      <h2>仪表盘</h2>
      {projects.length === 0 ? (
        // BUG: 空状态只显示"暂无数据"，没有引导用户去创建第一个项目
        <p>暂无数据</p>
      ) : (
        <div>项目列表...</div>
      )}
    </div>
  )
}
