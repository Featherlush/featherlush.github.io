const e=`---
title: 从页面能用，到规则说清：这个博客的阅读路线
excerpt: 以学习应用、旅游后台、数据工作台与 AI 工具串起实现和复盘。先看我负责什么，再看设计取舍、失败路径和仍缺的验证。
category: 成长随笔
categoryId: career
date: 2026-12-07
author: 徐宁
series: product-engineering
pinned: true
---

这个站最早按框架整理笔记：Vue 一组、Express 一组，图表和课设又各自一组。写法方便回忆某段代码，却不容易解释我为什么这样做。

这次整理，我沿着做过的项目补了一条阅读路线。项目页讲目标和分工，旧笔记保留实现，新的复盘解释规则与不足。复盘发表于现在，不会把今天想到的方案倒写成当时已经交付的能力。

## 想看全栈开发，从两个应用开始

[究理 APP](/projects/jiuli-app)里，我参与移动端、接口和数据设计。先读项目页，再看[接口设计复盘](/blog/jlapp-rest-api-design)和[积分一致性](/blog/learning-points-consistency)。前者说明实现如何组织，后者追问一次作答怎样影响多份数据。

[旅游 APP](/projects/travel-app)里，移动端由队友开发，我负责后端和管理台。想按开发过程读，可以从[Flask 工厂与蓝图](/blog/travel-flask-create-app-blueprints)走到[请求边界](/blog/travel-flask-request-boundary)、[事务](/blog/travel-sqlalchemy-session-transaction)、[上传](/blog/travel-upload-lifecycle)、[表结构迁移](/blog/travel-flask-schema-migration)，最后看[查询成本](/blog/travel-list-query-budget)和[报错定位](/blog/travel-flask-error-observability)。想看业务判断，则读[内容生命周期](/blog/travel-content-lifecycle)与[鉴权复盘](/blog/travel-flask-jwt-dual-auth)。

## 想看复杂前端，先看数据怎样被解释

[用电工作台](/projects/electricity-forecast)和[海洋产业面板](/projects/marine-industry)包含多图联动；[图表模板平台](/projects/real-estate-viz)偏向可配置展示。建议先读[数据口径](/blog/dashboard-metric-contract)，再按需要查 D3 和 ECharts 系列。

图表只是输出形式。判断一个面板是否可靠，还要看同一份筛选条件是否贯穿全页、数据缺失如何表示、结果是否能追溯到来源。

## 想看 AI 与 Agent，先区分已经做过的事

[ShapeWeave](/projects/shape-weave)是参数驱动的生成工具，已有界面、模型调用与几何处理经验。[可用结果与成本](/blog/ai-image-acceptance-cost)讨论它还缺哪些验证。

[Agent 学习路线](/blog/agent-learning-roadmap)从 Python 接口走到 RAG 和 LangChain；[递进 Demo](/blog/agent-demo-ladder)用会议纪要、独立讲义、单位换算、报销草稿与资料研究逐级练习。现阶段这些是设计笔记，尚未构成上线 Agent 产品。[工具契约](/blog/agent-tool-contracts)和[任务状态](/blog/agent-run-state-and-evaluation)继续解释执行边界。想看我对技术变化的个人感受，可以读[AI 跑得太快](/blog/ai-years-reflections)。

## 这次整理也留下了缺口

我还缺实际的自动化回归结果、部署后的故障记录、数据库迁移与恢复演练，以及来自真实使用者的任务反馈。[全栈功能验收](/blog/fullstack-release-evidence)整理了下一步该收集什么证据；文章里的用例不能替代执行结果。

后续补这些内容时，我希望每篇都能留下输入、环境、操作和观察到的结果。没有数据就先不写改善百分比；没有部署，就写清演示和本地验证的范围。

如果只看一篇项目介绍，希望你能判断我的责任边界；如果继续看实现和复盘，希望你能顺着追问为什么这样做，以及哪里还需要改。

标签：工程化, 成长
`;export{e as default};
