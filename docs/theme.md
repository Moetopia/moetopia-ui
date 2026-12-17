# 动态主题与密度

从 `@moetopia/ui/theme` 导入 createMoeTheme，传入 MoeProvider 的 theme 属性；mode 支持 light/dark/system，density 支持 comfortable/compact。原 locale 与所有既有 Moe 组件契约保留。

默认种子是 #24796f。secondarySeed、neutralSeed、semanticSeeds（success/warning/danger/info）和 overrides.light/dark 可自定义生成。种子支持三位/六位十六进制；显式角色覆盖支持六位十六进制，非法颜色或未知角色抛错，不保证任意覆盖后的对比度。库不读写存储或业务状态。

```ts
const theme = createMoeTheme({ seed: '#24796f', semanticSeeds: { success: '#19764c' } })
// <MoeProvider :theme="theme" mode="dark" density="compact">
```

主题对象、密度和显式模式从最近 Provider 继承。嵌套 Provider 只改变 mode 时，会从继承的主题重新选择对应色表。弹层和遮罩继承所属 Provider 的变量，不修改全局根节点。useMoeTheme() 返回只读计算上下文。

未指定主题时兼容根节点 data-theme。system 只在客户端监听；切换模式或卸载会移除监听。MoeThemePicker 仍由调用方绑定。SSR 不访问 DOM，system 在服务端回退 light；要求无闪烁时由消费者预先传入明确模式。

getMoeThemeVariables 返回变量副本。serializeMoeTheme 可生成 SSR/静态 CSS，第二参数支持 `{ lightSelector: '.preview', darkSelector: '.preview.dark' }`；选择器是调用方的可信配置。

comfortable 下 sm/md/lg 视觉高度为32/36/44px，compact 下为28/30/36px。菜单、Tabs、导航、表格、数字输入和弹层共享密度；触摸环境主要操作高度至少44px。控件/面板圆角为8/12px，--moe-radius-scale 保留。品牌插画专用变量独立。

`pnpm theme:generate` 更新默认 CSS，`pnpm test:theme` 验证静态产物和生成对比度。依赖固定0.3.0，因为本机验证0.4.0直接 Node ESM 导入失败。

## 验收

浏览器验收范围与运行方式见 [UI 验收](UI-VALIDATION.md)。生成主题经过明暗、多种种子和嵌套弹层测试；高级角色覆盖仍由调用方负责可用性。
