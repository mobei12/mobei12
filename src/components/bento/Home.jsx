import { withBase } from '@rspress/core/runtime';
import { Particles, TiltCard, ScrambleText } from './Effects';
import Terminal from './Terminal';
import './bento.css';

const STACK = ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'Vue', 'Svelte', 'Go', 'Node.js', 'Express', 'Turborepo', 'pnpm', 'Tauri', 'Rsbuild', 'webpack', 'Git', 'eCharts', 'Rust 🦀'];
const PROJECTS = [
  { name: 'React-ts-webpack', desc: 'React + TS + Webpack 模板（含 Rsbuild 版本）', url: 'https://github.com/mobei12/React-ts-webpack' },
  { name: 'nodeMongo', desc: 'Express + TypeScript + MongoDB 后端服务', url: 'https://github.com/mobei12/nodeMongo' },
  { name: 'vite-svelte', desc: 'Vite + Svelte + ECharts 图表练习', url: 'https://github.com/mobei12/vite-svelte' },
  { name: 'agent-streaming-ui', desc: '生成式 UI / 流式卡片公开演示（建设中）', url: 'https://github.com/mobei12/agent-streaming-ui' },
];
const CAPABILITIES = [
  {
    title: 'A2UI 与生成式 UI',
    desc: '主导 Agent-to-UI 协议与运行时，把 Agent 的声明式输出渲染成可交互界面，并交付 Ontology 驱动的页面配置设计器。',
    href: '/work/#a2ui',
  },
  {
    title: '流式卡片',
    desc: '设计 WebSocket 流式卡片协议，通过 start / delta 增量生成和前端归一化，让生成中与已完成的卡片共用同一套渲染。',
    href: '/work/#streaming-card',
  },
  {
    title: 'Widget 协议',
    desc: '以 Manifest 为唯一声明来源，自动生成属性面板，并用 Go 打通组件发布、审批、版本固定与页面回退。',
    href: '/work/#widget',
  },
];
const ARTICLES = [
  { title: '为 Agent 对话设计流式卡片协议', desc: '草稿', href: '/article/Architecture/streaming-card-protocol.html' },
  { title: 'Design Token 合同：用 JSON Schema 和契约测试守住多端主题', desc: '草稿', href: '/article/Architecture/design-token-contract.html' },
  { title: '在 Monorepo 里治理 AI 编码', desc: '草稿', href: '/article/Architecture/ai-coding-governance.html' },
];

export default function Home() {
  return (
    <div className="bx-root">
      <Particles />
      <div className="bx-grid">
        <TiltCard className="bx-intro bx-shiny">
          <img src={withBase('/mobei12.png')} alt="MoBei" className="bx-avatar" />
          <p className="bx-kicker">Hi, I'm</p>
          <h1 className="bx-name"><ScrambleText text="MOBEI · 漠北" /></h1>
          <p className="bx-lead">10 年前端 / 全栈经验，现于 Zenflux 负责 AI Agent 平台前端架构。让 Agent「说出」可交互界面：A2UI 生成式 UI、流式卡片与 Widget 协议。</p>
          <div className="bx-actions">
            <a className="bx-btn bx-btn-pri" href={withBase('/work/')}>查看工作项目</a>
            <a className="bx-btn" href={withBase('/article/')}>阅读文章</a>
            <a className="bx-btn" href={withBase('/cv/')}>关于我</a>
          </div>
        </TiltCard>

        {CAPABILITIES.map((item) => (
          <TiltCard key={item.title} className="bx-cap">
            <p className="bx-label">核心能力</p>
            <h3><a href={withBase(item.href)}>{item.title}</a></h3>
            <p className="bx-muted">{item.desc}</p>
            <a className="bx-more" href={withBase(item.href)}>查看工作项目 →</a>
          </TiltCard>
        ))}

        <TiltCard className="bx-work">
          <p className="bx-label">● 当前工作</p>
          <h3>Zenflux · ZenfluxAIOS</h3>
          <ul>
            <li>让 Agent 说出界面：A2UI 协议与运行时</li>
            <li>对话里的流式卡片 · 意图契约 · 嵌入桥</li>
            <li>Widget 生态：人与 Agent 共用组件目录</li>
            <li>Token 合同 · AI 编码治理 · Monorepo 底座</li>
          </ul>
          <a className="bx-more" href={withBase('/work/')}>查看工作项目 →</a>
        </TiltCard>

        <TiltCard className="bx-projects">
          <p className="bx-label">公开仓库</p>
          {PROJECTS.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="bx-proj">
              <b>{p.name} ↗</b><span>{p.desc}</span>
            </a>
          ))}
        </TiltCard>

        <TiltCard className="bx-articles">
          <p className="bx-label">精选文章</p>
          {ARTICLES.map((item) => (
            <a key={item.href} href={withBase(item.href)} className="bx-proj">
              <b>{item.title}</b><span>{item.desc}</span>
            </a>
          ))}
          <a className="bx-more" href={withBase('/article/')}>阅读文章 →</a>
        </TiltCard>

        <TiltCard className="bx-stack">
          <p className="bx-label">技术栈及工具链</p>
          <div className="bx-marquee">
            <div className="bx-track">
              {[...STACK, ...STACK].map((s, i) => <span key={i} className="bx-chip">{s}</span>)}
            </div>
          </div>
        </TiltCard>

        <TiltCard className="bx-loc">
          <p className="bx-label">坐标 & 联系</p>
          <h3>📍 深圳</h3>
          <p className="bx-muted">爱好：电影🎬 单车🚲 音乐🎵 做饭👨‍🍳</p>
          <div className="bx-links">
            <a href="https://github.com/mobei12" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://juejin.cn/user/571401775883960" target="_blank" rel="noreferrer">掘金</a>
            <a href="mailto:mobeigege@icloud.com">Email</a>
          </div>
        </TiltCard>

        <TiltCard className="bx-term-card"><Terminal /></TiltCard>

        <TiltCard className="bx-graph">
          <p className="bx-label">Contributions</p>
          <a href="https://github.com/mobei12" target="_blank" rel="noreferrer">
            <img src="https://ghchart.rshah.org/8b5cf6/mobei12" alt="mobei12 GitHub 贡献图" loading="lazy" />
          </a>
        </TiltCard>
      </div>
    </div>
  );
}
