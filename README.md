# 你好，我是漠北（MoBei）

**AI Agent 前端架构 · 全栈开发工程师 · 深圳**

10 年前端 / 全栈经验，现于 Zenflux 负责 AI Agent 平台（ZenfluxAIOS）的前端架构，让 Agent 能「说出」可交互界面。

*Frontend architect and full-stack engineer focused on generative UI and AI agent applications.*

[个人网站](https://mobei12.github.io/mobei12/) · [工作项目](https://mobei12.github.io/mobei12/work/) · [文章](https://mobei12.github.io/mobei12/article/) · [掘金](https://juejin.cn/user/571401775883960) · [Email](mailto:mobeigege@icloud.com)

## AI Agent 前端

- **A2UI 与生成式 UI**：主导 Agent-to-UI 协议与前端架构，实现运行时内核、组件目录和 Widget SDK，把 Agent 的声明式输出渲染成可交互界面；交付 Ontology 驱动的页面配置设计器。
- **流式卡片**：设计 WebSocket 流式卡片协议，通过 start / delta 增量生成和前端归一化，让生成中与已完成的卡片共用同一套渲染；落地智能体意图契约、H5 嵌入桥和 MCP 服务管理界面。
- **Widget 开放生态**：以 Widget Manifest 为唯一声明来源，根据 settings_schema 自动生成属性面板，维护 Studio 源码模板与 host-bridge SDK；用 Go 实现组件发布、审批、版本固定与页面回退相关流程。
- **工程底座与 AI 编码治理**：维护多端 Monorepo（pnpm + Turbo，9 个应用 / 24 个共享包）；主导 34 项亮暗主题 Design Token 合同；编写 AGENTS.md、Rules 和 Skills，推动团队知识库与 llms.txt 文档入口。

## 过往经历

智慧城市与工业互联网、HIS 医疗系统、电工接线仿真小程序，以及 H5、混合 App 与支付后端。多次担任前端负责人或技术经理，负责技术选型、任务拆解和团队规范建设。

详见 [个人网站 · 关于我](https://mobei12.github.io/mobei12/cv/)。

## 公开仓库

| 仓库 | 说明 |
| --- | --- |
| [React-ts-webpack](https://github.com/mobei12/React-ts-webpack) | React 18 + TypeScript + Webpack 5 项目模板，集成 Ant Design、React Router 6 和 Axios 封装，另有 [Rsbuild 版本](https://github.com/mobei12/React-ts-webpack/tree/chore/Rsbuild-test) |
| [nodeMongo](https://github.com/mobei12/nodeMongo) | 为 React 项目提供后端服务的 Express + TypeScript + MongoDB 项目 |
| [ShowMySelf](https://github.com/mobei12/ShowMySelf) | React + TypeScript 前端展示项目，包含图表、请求、加载、消息和主题切换等组件 |
| [vite-svelte](https://github.com/mobei12/vite-svelte) | Vite + Svelte + ECharts 图表练习 |
| [Code-Guide](https://github.com/mobei12/Code-Guide) | 2019 年整理的前端开发与 ESLint 规范 |
| [proxychains-rs](https://github.com/mobei12/proxychains-rs) | Fork 自 [tianrking/proxychains-rs](https://github.com/tianrking/proxychains-rs)，用于学习 Rust |

## 我在写

- [为 Agent 对话设计流式卡片协议](https://mobei12.github.io/mobei12/article/Architecture/streaming-card-protocol.html)（草稿）
- [Design Token 合同：用 JSON Schema 和契约测试守住多端主题](https://mobei12.github.io/mobei12/article/Architecture/design-token-contract.html)（草稿）
- [在 Monorepo 里治理 AI 编码](https://mobei12.github.io/mobei12/article/Architecture/ai-coding-governance.html)（草稿）

## 常用技术

- **AI Agent 前端**：A2UI / 生成式 UI、流式卡片、Widget Manifest / Catalog / SDK、AGENTS.md / Rules / Skills
- **前端**：React 19、Vue 3、TypeScript、SSR；Web、H5、小程序、Tauri
- **后端**：Go（Gin、GORM、gRPC）、Node.js / Express、Redis、MySQL、MongoDB
- **工程化**：pnpm + Turbo、Vite、Webpack、Rsbuild、Vitest、Playwright

工作之外：做饭、骑单车、看电影、听音乐。

## 贡献图

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mobei12/mobei12/output/github-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/mobei12/mobei12/output/github-snake.svg" />
  <img alt="contribution snake" src="https://raw.githubusercontent.com/mobei12/mobei12/output/github-snake-dark.svg" />
</picture>
</div>
