# UI 改造与验收

## 修改内容

- 统一几何、语义前景、hover/press、暗色阴影；菜单、Tabs、表格、导航、数字输入、弹层和组合布局共享密度。
- 完整默认明暗色表及可复现 CSS，移除旧色表重复覆盖；支持序列化作用域。
- 修复嵌套 Provider 模式继承、运行时 system 切换和弹层/遮罩主题。
- 六项新组件及故事，新增作品页、主题隔离和色调矩阵。
- 对照页切换更改文档 URL，修复仅改 hash 导致不重建；修复空 Default 被误选为 Empty。直接匹配故事优先，图标按钮/范围滑块/分段选择展示对应变体。

## 复现命令

```powershell
pnpm typecheck
pnpm test:theme
pnpm test:currency
pnpm build-storybook
pnpm build:compare
pnpm test:browser
```

浏览器脚本使用本机 Edge headless，启动仅绑定127.0.0.1的临时服务，结束后关闭。MOE_BROWSER_CHANNEL 可指定其他已安装浏览器通道。对照页构建仍需本地 Hina 源码，位置见 tools/component-compare/README.md。

## 浏览器覆盖

- HTTP 与 file:// 下实际点击候选并断言新预览 DOM。
- 作品页390/768/1440px、明暗模式和两种密度，检查横向溢出及截图。
- 轮播、灯箱键盘切图/Escape/焦点返回、剧透显示/隐藏、简介展开/收起。
- 空/单图边界、失败图片恢复、短简介无操作按钮。
- 品牌/蓝/紫/橙/灰五种种子的明暗色调矩阵。
- 嵌套主题、换色、Dialog 内 Select、运行时 system。
- AuthShell、Authorization、ConsoleLayout、DocsLayout、ProfileLayout、MarkdownEditor 的窄屏暗色及桌面浅色。
- 减少动效、实际密度高度、触摸目标及横滑。
- 使用 axe 的 WCAG 2 A/AA 与2.1 AA规则检查内容页、色调矩阵和原有组合页面。

截图和机器报告输出到 `artifacts/ui-acceptance/`，该目录不提交。axe 无违规只代表本次自动结果，不替代辅助技术人工验收，也不表示 Hina/Moe 行为等价。不涉及真实业务 API、消费者安装、推送或发布。

## 本次结果

2026-12-17：typecheck、Storybook 构建、实际对照页构建、4项主题测试、5项金额测试及36个浏览器场景通过。所测28个页面/主题组合的 axe 检查无违规，未捕获页面运行异常。额外检查新增及修正映射的18个对照预览，无渲染错误。

本次 [机器报告](validation/report.json)、[桌面浅色截图](validation/catalog-1440-light.png)、[窄屏暗色截图](validation/catalog-390-dark.png) 随文档保留；其他原始截图在本地 artifacts 目录。触摸测试为浏览器模拟，不等于实体手机验收。

## 全量覆盖与动效完善验收（2026-12-23）

### 修改内容

- 补齐 Reka UI 与 Hina 参考组件覆盖，覆盖率审计达 `427/427 Reka parts`、`210/210 Hina entries`、`67 Reka families`；同步生成 `docs/reka-primitives.json` 与 `docs/ui-coverage.json`。
- 优化 `Carousel`、`Image` 加载占位与过渡动效，兼容减少动效偏好（`reduced-motion`）。
- 为 `MoeProvider` 增加中文辅助技术文案（`translations`），当 `locale` 为中文时默认替换 Reka UI 内置英文标签，并允许调用方覆盖；非中文语言直接透传调用方配置。
- 修复 `scripts/update-comparison.mjs` 前缀匹配未限制 PascalCase 词边界导致 `Timeline`、`Textarea`、`CodeBlock` 对照示例被覆盖为 `Time`、`Text`、`Code` 的问题，并重建对照页与 `docs/compare-hina/LICENSE`。

### 新增复现命令

```powershell
pnpm audit:coverage
pnpm test:package
pnpm test:expanded
```

### 验证结果

- `pnpm typecheck`：通过
- `pnpm test:currency`：5 项通过
- `pnpm test:theme`：4 项通过
- `pnpm audit:coverage`：`427/427 Reka parts, 210/210 Hina entries; 67 Reka families`
- `pnpm test:package`：`Button-only consumer: 1554 bytes, Vue external`
- `pnpm build-storybook`：通过
- `pnpm build:compare`：通过
- `pnpm test:browser`：`36` 个场景通过
- `pnpm test:expanded`：`157 stories, 0 failures`（含 `Library/Complete` 全量 axe 检查、关键交互、图片加载/错误恢复/减少动效、快速切图，以及 `ExpandedShowcase` 在 390/768/1440px 明暗模式下的响应式与 axe 检查）
