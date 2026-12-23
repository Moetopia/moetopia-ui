# Moetopia UI

面向二次元书籍、漫画、插画与社区工具站的共享 Vue 3 组件库，基于 Reka UI、Tailwind CSS v4 与确定性 HCT 动态配色。

## 安装与引入

```ts
import '@moetopia/ui/styles.css'
import { MoeProvider, MoeButton, MoePosterCard } from '@moetopia/ui'
```

Tailwind CSS 消费者请在自己的样式入口中声明应用源码 `@source`，本包不扫描消费方仓路径。

## 常用命令

```powershell
pnpm install
pnpm storybook
pnpm typecheck
pnpm test:currency
pnpm test:theme
pnpm audit:coverage
pnpm test:package
pnpm build-storybook
```

## 文档

- [设计规范](docs/DESIGN-SYSTEM.md)
- [动态主题与 SSR](docs/theme.md)
- [组件参考](docs/component-reference.md)
- [作品信息站组件](docs/catalog-components.md)
- [开发约定](AGENTS.md)
