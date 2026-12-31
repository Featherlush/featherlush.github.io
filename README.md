# 徐宁的项目与技术笔记

你好，我是徐宁。这个网站放着我做过的项目，也放着做项目时留下的技术笔记。我更关心一个功能为什么这样设计、遇到问题怎样定位，以及下一次会如何改进。

想先了解作品，可以从[网站首页](./)进入；想直接读具体问题，下面的文章链接更适合按兴趣挑选。

## 打包后的目录怎么看

这份目录是一套可以直接访问的静态网站：`index.html` 是首页，`projects/` 下的子目录是各项目的介绍页，`blog/` 下的子目录是独立文章，`blog/series/` 用来按系列浏览。`images/projects/` 存放项目展示图片，`assets/` 存放页面运行需要的样式与脚本，`resume/` 提供简历页面和 PDF。

项目页先讲产品要解决什么、有哪些主要功能，再展开我负责的部分和技术取舍；博客则把其中值得单独讨论的问题写透。以下链接直接打开具体文章，不需要在项目目录里寻找源文件。

## 前端：组件、状态与数据表达

- [Vue 3 组件与组合式逻辑](./blog/vue3-composition-patterns/)：组件该拆到什么程度，复用逻辑时怎样避免把依赖藏起来。
- [Pinia 与 composable 的状态边界](./blog/pinia-vs-composable-state/)：哪些状态需要跨页面共享，哪些留在局部更容易维护。
- [TypeScript 在 Vue 项目中的边界](./blog/typescript-vue-boundaries/)：从接口响应到组件属性，梳理类型约束真正能挡住的错误。
- [海洋产业统计看板的图表实现](./blog/marine-statistics-echarts-dashboard/)：多种统计视图如何表达同一批业务数据。
- [数据看板中的指标口径](./blog/dashboard-metric-contract/)：图表画出来之前，先把时间范围、单位与汇总规则说清楚。
- [Vite 分包与内容清单](./blog/vite-chunking-content-manifest/)：内容型站点文章增多后，怎样控制构建产物与页面加载范围。

## 后端：接口、数据与一致性

- [究理 APP 的 REST 接口设计](./blog/jlapp-rest-api-design/)：把学习流程拆成资源与操作，再处理参数校验和错误反馈。
- [Flask 项目的数据库结构演进](./blog/travel-flask-schema-migration/)：需求变化时如何迁移表结构，而不让开发数据和运行环境失去同步。
- [学习积分的一致性问题](./blog/learning-points-consistency/)：积分、答题记录与重复请求之间，哪些约束应由服务端保证。

## Agent 与 AI：从学习路线到工程约束

- [五个递进 Demo，把 Agent 技术一层层练出来](./blog/agent-demo-ladder/)：从结构化输出、RAG 到工具调用与状态恢复，每一步都有可检查的目标。这是一份练习设计，文中会明确区分计划与已经完成的实践。
- [Agent 工具调用的接口约定](./blog/agent-tool-contracts/)：工具输入输出怎样定义，才能让失败可以定位、重试有边界。
- [Agent 运行状态与评估](./blog/agent-run-state-and-evaluation/)：多步任务如何记录过程、控制停止条件，并用固定样例检查结果。
- [这些年 AI 发展带给开发者的变化](./blog/ai-years-reflections/)：回看几个关键节点，聊聊工具变快之后，哪些工程判断反而更重要。

更多文章可以从[博客总览](./blog/)继续浏览。如果你想了解我的经历，可以看[前端工程师简历 PDF](./resume/徐宁-前端工程师.pdf)。欢迎通过 [1347087124@qq.com](mailto:1347087124@qq.com) 联系我。
