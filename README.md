# 徐宁的技术博客

你好，我是徐宁。我把开发中遇到的问题写在这里：一个页面怎样把数据讲清楚，组件之间的状态怎样保持一致，接口和数据库怎样配合，以及 Agent 的能力该怎样验证。

下面是我建议的阅读顺序。每个标题都指向博客中的文章页面；如果想自己挑主题，也可以直接打开[博客总览](https://featherlush.github.io/blog/)。

## 前端：组件、状态与数据表达

- [Vue 3 组件与组合式逻辑](https://featherlush.github.io/blog/vue3-composition-patterns/)：组件该拆到什么程度，复用逻辑时怎样避免把依赖藏起来。
- [Pinia 与 composable 的状态边界](https://featherlush.github.io/blog/pinia-vs-composable-state/)：哪些状态需要跨页面共享，哪些留在局部更容易维护。
- [TypeScript 在 Vue 项目中的边界](https://featherlush.github.io/blog/typescript-vue-boundaries/)：从接口响应到组件属性，梳理类型约束真正能挡住的错误。
- [海洋产业统计看板的图表实现](https://featherlush.github.io/blog/marine-statistics-echarts-dashboard/)：多种统计视图如何表达同一批业务数据。
- [数据看板中的指标口径](https://featherlush.github.io/blog/dashboard-metric-contract/)：图表画出来之前，先把时间范围、单位与汇总规则说清楚。
- [Vite 分包与内容清单](https://featherlush.github.io/blog/vite-chunking-content-manifest/)：内容型站点文章增多后，怎样控制构建产物与页面加载范围。

## 后端：接口、数据与一致性

- [究理 APP 的 REST 接口设计](https://featherlush.github.io/blog/jlapp-rest-api-design/)：把学习流程拆成资源与操作，再处理参数校验和错误反馈。
- [Flask 项目的数据库结构演进](https://featherlush.github.io/blog/travel-flask-schema-migration/)：需求变化时如何迁移表结构，而不让开发数据和运行环境失去同步。
- [学习积分的一致性问题](https://featherlush.github.io/blog/learning-points-consistency/)：积分、答题记录与重复请求之间，哪些约束应由服务端保证。

## Agent 与 AI：从学习路线到工程约束

- [五个递进 Demo，把 Agent 技术一层层练出来](https://featherlush.github.io/blog/agent-demo-ladder/)：从结构化输出、RAG 到工具调用与状态恢复，每一步都有可检查的目标。这是一份练习设计，文中会明确区分计划与已经完成的实践。
- [Agent 工具调用的接口约定](https://featherlush.github.io/blog/agent-tool-contracts/)：工具输入输出怎样定义，才能让失败可以定位、重试有边界。
- [Agent 运行状态与评估](https://featherlush.github.io/blog/agent-run-state-and-evaluation/)：多步任务如何记录过程、控制停止条件，并用固定样例检查结果。
- [这些年 AI 发展带给开发者的变化](https://featherlush.github.io/blog/ai-years-reflections/)：回看几个关键节点，聊聊工具变快之后，哪些工程判断反而更重要。

文章会继续更新。我会尽量写清楚问题发生的场景、当时如何判断，以及哪些只是后续打算验证的想法。欢迎通过 [1347087124@qq.com](mailto:1347087124@qq.com) 交流。
