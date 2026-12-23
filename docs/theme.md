# 动态主题与密度

从 `@moetopia/ui/theme` 导入 `createMoeTheme`，传入 `MoeProvider` 的 `theme` 属性；`mode` 支持 `light / dark / system`，`density` 支持 `comfortable / compact`，`pattern` 支持 `none / dots`（可选微点阵背景）。原 `locale` 与所有既有 Moe 组件契约保留。

默认静态种子是 `#24796f`；Storybook 预览默认展示深色模式、`#39c5bb` 种子与 `dots` 点阵。可通过 `secondarySeed`、`neutralSeed`、`semanticSeeds`（`success / warning / danger / info`）和 `overrides.light/dark` 自定义生成。默认中性表面采用哑光深/浅灰阶，所有 soft 容器（`--moe-accent`、`--moe-*-soft`）自动限制 HCT 色度，避免高饱和强调色抢走封面与插画焦点。

```ts
const theme = createMoeTheme({ seed: '#39c5bb', semanticSeeds: { success: '#19764c' } })
// <MoeProvider :theme="theme" mode="dark" density="compact" pattern="dots">
```

- 种子支持三位或六位十六进制；显式角色覆盖支持六位十六进制，非法颜色或未知角色直接抛错。
- 主题对象、密度、点阵模式和显式明暗模式从最近 `Provider` 继承；弹层与遮罩同步继承所属 `Provider` 变量。
- `system` 仅在客户端监听系统偏好，SSR 回退 `light`。
- `getMoeThemeVariables` 返回变量副本；`serializeMoeTheme` 可输出 SSR/静态 CSS，支持自定义 `lightSelector` / `darkSelector`。
- `comfortable` 下 `sm/md/lg` 高度为 `32/36/44px`，`compact` 下为 `28/30/36px`；触摸环境主要操作至少 `44px`。
- 修改 `src/theme.ts` 后执行 `pnpm theme:generate` 更新 `src/styles/theme-default.css`，并运行 `pnpm test:theme` 验证对比度（`>= 4.5:1`）。
- 完整视觉规范见 [设计规范](DESIGN-SYSTEM.md)。
