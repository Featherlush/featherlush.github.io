const n=`---
title: "电脉智绘·数据工作台"
description: "一套面向用电数据查看与预测分析的工作台。用户可选择或上传数据集、设置预测时长和特征条件，在同一页面查看历史与预测曲线、层级节点和异常列表，并沿具体节点继续核查数据变化。"
date: "2025-06-01"
gradient: "linear-gradient(135deg, rgba(59,130,246,0.25) 0%, rgba(37,99,235,0.38) 100%)"
status: "进行中"
category: "viz"
tier: "collab"
demoUrl: null
codeUrl: null
featured: true
cover: "/images/projects/electricity-forecast/cover.png"
coverLayout: wide
---

## 项目概述

这个工作台把数据上传、预测参数、时序图和异常列表放在同一页。我负责前端模块拆分、图表和接口联调；预测模型由团队提供。另一个[分析面板版本](/projects/electricity-forecast-paper)侧重特征与误差展示。

系统对接多尺度 LSTM-KAN 预测服务，在同一屏联动历史电量、预测曲线、特征贡献与层级误差，支撑负荷研判与异常用电筛查。

## 工作台要帮助人完成哪一步判断

从页面功能看，使用者先选数据和时间范围，查看预测与实际的偏差，再下钻到具体节点。我负责的是把这条查看路径接起来：参数输入、服务调用、图表呈现和节点联动。模型训练与预测能力评估由团队承担，不能把前端交付等同于提升了预测准确率。

现在复盘，我更愿意把页面定位为“帮助定位待核查数据”。高误差只是一条线索，数据缺失、时间口径和模型偏差都可能造成它，不能仅凭红色节点就判定业务异常。界面应该让使用者能返回原始时间段，看到依据，而不只给一个醒目的数字。

## 我的工程贡献与业务取舍

我将数据总览、预测控制、时序视图、层级树和异常列表拆成面板，用 Pinia 共享选中节点和时间条件；与 Python 服务对齐预测天数、特征开关和节点标识。这样使用者沿某个节点继续查看时，不必在每张图里重新选条件。

多面板也带来阅读负担。下一版我会优先突出“当前看哪份数据、哪段时间、哪个节点”，而不是继续增加图表。异常列表应能引导进入对应曲线，辅助解释原因；这项体验需要按真实核查任务验证，现有材料没有操作耗时或使用效果数据。

完整的数据口径讨论见[几个数字如何说同一件事](/blog/dashboard-metric-contract)。

## 仪表盘模块

### 数据总览

支持拉取服务端数据集或上传本地 CSV，展示文件名、时间范围、天数与特征数，作为每次分析会话的数据入口，并驱动右侧图表区刷新。

### 控制面板

预测天数可在 7、10、30、90 天间切换；节假日、工作日、风速、多日平均气温等特征可单独开关。点击生成后，预测区与层级结构会按新参数整体重算。

\`\`\`javascript
const payload = {
  duration: predictionDays.value,
  features: { holiday, workday, wind, mat },
  nodeId: selectedNode.value?.id
}
await axios.post('/api/predict', payload)
\`\`\`

### 预测数据时序视图

Tab 在数据呈现、预测数据与历史数据之间切换。主图展示工业用电等指标的历史预测、真实值与未来预测曲线；子图拆分重点样本与一般样本做对比；折线节点标注预测误差百分比，悬停可看 Tooltip。

### 总电量与预测解释

卡片汇总本周下周、本旬下旬、本月下月、本季度下季度等剩余与预测电量，单位万 kW·h，帮助理解不同时间尺度下的负荷变化。

### 电量层级结构

基于 D3.js 绘制可交互树图，按周、旬、月、季度切换层级。节点按预测误差着色，点击可下钻至工业、非工业及更细粒度节点，并与 Pinia 全局状态联动，驱动其他面板同步更新。

\`\`\`javascript
const treeLayout = d3.tree().size([height, width])
const root = treeLayout(d3.hierarchy(treeData))
svg.selectAll('.link')
  .data(root.links())
  .join('path')
  .attr('d', d3.linkHorizontal().x(d => d.y).y(d => d.x))
\`\`\`

### 异常数据

自动汇总高误差节点，生成自然语言提示，表格列出节点名称与误差百分比，便于快速定位异常主体。

## 技术实现

可视化前端采用 Vue 3 与 Vite，CSS Grid 排布六大功能面板。D3.js 负责自定义时序图与层级树图，ECharts 辅助统计展示；Element Plus 与 Ant Design Vue 承担表单与消息反馈；Pinia 管理选中节点、时间区间与预测天数等跨组件状态。

模型侧通过 Axios 请求预测、层级与异常检测等 REST 接口，前端按节点 ID、时间窗口与特征配置组装参数。数据层支持 CSV 上传与服务端数据集拉取，树形层级与样本名录以 JSON 维护。

\`\`\`css
.dashboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto 1fr 1fr;
  gap: 12px;
}
\`\`\`

| 类别 | 技术 | 用途 |
|------|------|------|
| 框架 | Vue 3、Vite、Pinia | 组件化与状态管理 |
| 可视化 | D3.js、ECharts | 时序曲线、层级树、统计图 |
| UI | Element Plus、Ant Design Vue | 控制面板与交互反馈 |
| 请求 | Axios | 对接预测与异常检测 API |
| 工具 | Lodash.debounce | 高频交互防抖 |

## 核心实现

多 Store 协同是日常开发的重点。TreeNode_transfer、Interval、PredictionDuration、SelectedTimeStore 等模块串联选节点、改时间、重新预测与全屏刷新。

TimeSeriesView 用分层 SVG 画主图与子图，支持缩放、悬停与日期点击联动。HierarchyView 用 d3.tree 与 d3.link 绘制层级树，节点颜色映射误差热力。异常检测面板按接口返回的 error_percent 排序，并生成可读摘要文本。

\`\`\`javascript
export const useSelectedTimeStore = defineStore('selectedTime', {
  state: () => ({ start: null, end: null, nodeId: null }),
  actions: {
    setRange(start, end) {
      this.start = start
      this.end = end
    }
  }
})
\`\`\`

## 职责与成果

- 负责大创项目申报、技术路线设计与前端模块拆分
- 完成仪表盘布局、控制面板与 D3 时序和层级可视化核心开发
- 实现多面板状态联动与异常检测结果展示
- 对接团队提供的模型接口，负责结果展示，不承担模型训练

## 维护时需要关注的问题

用户连续切换节点和时间范围时，旧请求可能比新请求更晚返回。后续应为请求增加版本标识或取消机制，只接受当前筛选条件对应的响应。多个图表共享状态时，还需要把加载中、空数据和接口失败分别展示，不能让上一轮的曲线看起来像新结果。这里列的是维护检查项，尚无压力测试结论。

技术栈：Vue 3, Vite, Pinia, D3.js, ECharts, Element Plus, Ant Design Vue, Axios, Python
`;export{n as default};
