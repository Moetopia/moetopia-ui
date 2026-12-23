# 共享 UI 组件参考

当前导出与故事以 `src/index.ts` 和 Storybook 为准。

## 统一参数

| 参数 | 值 | 约束 |
| --- | --- | --- |
| color | primary、secondary、success、warning、danger、info、default | 按钮、徽标和选择控件使用同一语义色；反馈不能只靠颜色表达 |
| size | sm、md、lg | comfortable 下视觉高度分别为 32、36、44px；compact 下为 28、30、36px；默认 md；触摸环境保留至少 44px 操作高度 |
| variant | solid、bordered、flat、light | Button 支持四种；Badge 支持前三种 |
| theme | light、dark | 由根元素 `data-theme` 选择，不在每个组件判断主题 |

基础样式定义在 `src/styles.css` 与 `src/styles/*.css`；圆角通过 `--moe-radius-scale` 统一缩放，具体视觉规范见 [设计规范](DESIGN-SYSTEM.md)，动态主题配置见 [动态主题](theme.md)。明暗主题为每个 solid 语义色分别定义前景色，不共用一个文字色。统一规则不表示每个组件都接受所有参数，具体参数以各组件和 Storybook Controls 为准。

## 组件一览

| 组件 | 行为及组合 |
| --- | --- |
| MoeButton | 原生按钮；默认 type=button；加载时禁用并保留文字占位，防止宽度跳动。iconOnly 必须由调用方提供 aria-label |
| MoeInput | 字符串 v-model；必填 label；关联 description/error；trailing 插槽接收 size |
| MoeTextarea | 字符串 v-model；标签和错误关联；保留原生输入属性和纵向缩放 |
| MoeCheckbox | boolean 或 indeterminate v-model；文字可点击，支持 name/required/disabled |
| MoeSwitch | boolean v-model；具名开关；不自动发送网络请求 |
| MoeRadioGroup | 字符串 v-model；options；方向键选择，跳过禁用项；variant=default/segmented/pills，默认外观和垂直方向保持兼容；后两种默认水平方向，可显式覆盖 orientation；分段选择仍是 radio 语义，不产生 tabpanel |
| MoeStarRating | number/null v-model；必填 label；max 默认 5，整数 1…max，null 为未评分；clearable 默认开启，清除发 null 并返回第一颗星；方向键选择；disabled 禁止操作，readonly 展示具名静态图形；valueLabel(value,max)、emptyLabel、clearLabel 由消费者本地化；value 插槽只替换说明，不改变 radio 的可访问名称 |
| MoeMarkdownEditor | 字符串 v-model；必填 label；v-model:mode=write/split/preview，默认 split；格式插入、选区与焦点恢复；通过 entityKinds/searchEntities/serializeEntity 注入引用；preview/entity/actions 插槽；不依赖业务路由、账号或 API |
| MoeCurrency | amount:string/number/null、currency 三字母代码；locale 默认 zh-CN，消费者显式提供；精确十进制字符串不经 Number、不自动舍入；null 显示 unknownLabel，非法输入显示 invalidLabel；零与负数正常显示；无汇率、统计或国旗推断 |
| MoeSelect | 字符串 v-model；单选 options；键盘选择、Escape 关闭、焦点返回；不支持多选或远程搜索 |
| MoeTabs | 字符串 v-model；items；以 value 命名内容插槽；默认方向键自动激活；segmented/underline 两种 variant，fullWidth 可均分可用空间 |
| MoeBadge | 小型状态文字；不充当按钮 |
| MoeAlert | title、正文、actions；静态默认不播报，announce 开启 role=alert |
| MoeCard | header、正文、footer；默认根元素不交互 |
| MoeDialog | v-model:open；trigger、正文、footer；footer 接收 close；焦点由 Reka 管理 |
| MoeTooltip | text、side；触发器须为可聚焦元素；必要说明不能仅放在 Tooltip |
| MoeSpinner | 必填 label；role=status；页面已有状态播报时避免重复放置 |
| MoeSkeleton | line/avatar/block；装饰性占位；实际加载语义由容器提供 |
| MoeIcon | 现有本地线性 SVG；装饰图标默认隐藏于可访问性树 |
| MoeNavItem | 原生链接；active 对应 aria-current=page；禁用项不提供 href，不进入链接导航；compact 保留可访问名称 |
| MoeNavbar | brand/items/active；brand/actions/mobile-footer 插槽；窄屏显示模态抽屉导航；open 受控；navigate 事件传递原始事件与条目 |
| MoeSidebar | groups/active；v-model:collapsed；分组、计数、收起状态；header/footer 插槽 |
| MoeBreadcrumbs | items；最后一项为当前位置；前置 href 项为链接；长路径自然换行 |
| MoeDropdown | 操作菜单；items；图标、说明、快捷键展示、分隔线、危险及禁用项；select 事件；open 受控 |
| MoeAvatar | name/src；sm/md/lg；circle/square；图片失败时显示名字缩写；当前不提供在线状态或自动抓取图片 |
| MoePagination | total 为总条目数；pageSize 默认 10；v-model:page；滑动选中底板、上一页/下一页、跳页；禁用态与边界保护 |
| MoeLink | 原生链接或 asChild 路由链接；external 添加安全 rel 和新窗口提示；asChild 时提示由调用方提供 |
| MoeDivider | horizontal/vertical；默认 decorative；非装饰性分隔需设置 decorative=false |
| MoeKbd | 展示按键名称，不自动注册快捷键 |
| MoeEmptyState | title/description/icon；动作默认插槽；不伪造数据 |
| MoeProgress | label/value/max；value=null 为不确定进度；showValue 显示百分比 |
| MoeAccordion | 单项展开、可全部收起；字符串 v-model；items；每个 value 对应内容插槽；禁用和方向键导航 |
| MoePopover | trigger/default；open 受控；label 为内容标题，弹层可访问名称由 Reka 关联触发按钮；可交互内容用 Popover，纯提示用 Tooltip |
| MoeToastProvider | 包裹通知使用范围；默认 5 秒；同一应用只放一个 Provider/Viewport；F8 聚焦通知区 |
| MoeToast | title/description/color；v-model:open；依赖 ToastProvider；暂停、关闭与右滑由 Reka 管理 |
| MoeDrawer | 基于 Dialog 的左右抽屉；title/description；open 受控；trigger/default/footer；关闭后归还焦点 |
| MoePasswordInput | 复用 Input；字符串 v-model；显隐按钮；原生属性传递到 input；不判断业务密码强度 |
| MoePinInput | 数字数组 v-model，未填位可为 undefined；默认 6 位；支持粘贴、自动前进、回退、mask；complete 只通知输入完成 |
| MoeSlider | 数字数组 v-model；支持单值/范围；min/max/step；键盘和触摸；数值说明由 label 提供 |
| MoeTable | 泛型 rows/columns/rowKey；原生表格；列插槽、排序事件、aria-sort、加载、空状态；排序和分页数据由调用方维护 |
| MoeSteps | label/items/current；只展示进度，不把步骤伪装成导航；完成项与当前步骤有文字及结构语义 |
| MoeButtonGroup | label；组合按钮；使用正常 Tab 导航，不暗示工具栏方向键模式 |
| MoeTag | label/color；可移除；remove 事件由调用方更新列表 |
| MoeCombobox | 字符串 v-model；options；本地搜索过滤、键盘选择、空结果、禁用与错误；不内置远程请求或创建任意值 |
| MoeNumberInput | number/undefined v-model；Reka NumberField；min/max/step、键盘与增减按钮；默认关闭滚轮改值 |
| MoeFileInput | File[] v-model；原生选择、accept、multiple、禁用、清除；选择文件不等于上传，accept 不替代服务端校验 |
| MoeDateInput | YYYY-MM-DD 字符串 v-model；内部复用 MoeDatePicker 日历弹层，支持 min/max/placeholder/clearable |
| MoeAvatarGroup | label/items/max/size；名字缩写兜底；超出人数有可访问名称；不自动加载成员列表 |
| MoeScrollArea | label/height；垂直与水平滚动条；可聚焦的滚动区域；内容仍使用原生滚动 |
| MoeUserChip | name/description/src；头像与用户说明组合；默认不交互，动作通过插槽提供 |
| MoeCheckboxGroup | 字符串数组 v-model；options；fieldset/legend；独立勾选、单项与整组禁用 |
| MoePageFrame | 公共页框；skipLabel；header/default/footer 插槽；主内容与键盘跳过链接 |
| MoeAuthLayout | 认证布局；illustration/title/caption/description；内容插槽；窄屏隐藏插画，表单自然滚动 |
| MoeAuthShell | 独立认证页壳；header/default/footer/brand 插槽、跳过链接；桌面表单列独立滚动，手机隐藏品牌区；不自动加载图片 |
| MoeProfileLayout | 摘要/内容布局；summary/default 插槽；桌面双栏且摘要吸顶，手机上下排列；不绑定账号或业务 API |
| MoeLanguagePicker | 原生语言名菜单；字符串 v-model、options/label/disabled；当前项勾选、键盘选择、关闭后返回焦点；不读写 Cookie |
| MoeNavigationProgress | active/value/label/error；固定顶部加载条，受外部生命周期控制；value 只作视觉估算，不播报真实百分比 |
| MoeProfileSummary | name/email/src/description；居中头像与身份摘要；无头像时复用名字缩写，不伪造账号角色 |
| MoeLandingLayout | title/description、actions/default 插槽；全宽介绍区域与独立限宽内容分区；不绑定页面路由 |
| MoeWorkspaceLayout | 工作区；sidebar/breadcrumbs/default 插槽；宽屏侧栏、窄屏单列；菜单入口由 Navbar 提供 |
| MoePageHeading | 页面主标题、说明、eyebrow 与 actions；单页主内容只放一个 h1 |
| MoeSettingRow | title/description/icon；内容及 actions 插槽；在多个页面复用设置项或会话操作布局 |
| MoeDescriptionList | key/label/value 列表与按 key 命名插槽；使用 dl/dt/dd；不绑定业务 DTO |
| MoeStatusIndicator | label/state/announce；状态点与可读标签；按需开启状态播报 |

`MoeOption` 为 `{ value, label, description?, disabled? }`。RadioGroup 显示 description；当前 Select/Tabs 不显示该字段为选项副说明，不应依赖它承载必须读取的内容。

StarRating 不预置评价词，不读写账号、阅读记录或 API；10 星由消费者传 max=10。无效／越界／非整数输入显示未评分，不自动改写外部模型；max 非有限正数时回退 5，小数向下取整。半星不在当前契约内。只读模式不提交表单字段；可编辑模式可传 name，表单值为整数的字符串。评分的后端校验由业务负责。分段／胶囊 RadioGroup 维持 44px 最小触控高度，长标签可换行，description 保留可见；切换内容面板继续使用 MoeTabs。

## Markdown 编辑器的注入契约

`MoeMarkdownEditor` 提供工具栏、三模式与选区插入交互，不依赖业务 store 或内置渲染器。公开类型从 `@moetopia/ui` 导入，不从包内部路径引入。

| 输入／插槽 | 契约 |
| --- | --- |
| `entityKinds` | `{ key: string, label: string }[]`，类别由消费者定义，组件不预置书目／用户类型 |
| `searchEntities` | `MoeEditorEntitySearch`：接收 `{ kind, query, cursor?, signal }`，返回 Promise `{ items, nextCursor? }`；候选为 `{ key, label, description? }`。这是 UI 回调，不是业务 HTTP 返回体；应用自行适配自身成功／失败／分页契约 |
| `serializeEntity` | `(item, kind) => string`，将选中候选转换为插入文本。仅配置类别、搜索及序列化三个输入时显示引用入口，不推断 ID 语法或 URL |
| `#entity` | `{ item, kind }`，默认显示安全文本；自定义候选只提供内容，不嵌套按钮／链接或改变选项键盘语义 |
| `#preview` | `{ source }`，只呈现正文；应用提供安全 Markdown 渲染器，禁止原始 HTML，并自行落实链接／图片／实体可见性策略。未提供时明确标示纯文本预览并转义输出，不执行 Markdown 或 HTML |
| `#actions` | `{ insertText, disabled }`，扩展工具通过受控插入函数写文本；调用方遵守 disabled，不能注入业务自动写请求 |
| `labels`／`countLabel` | 标签可按公开 `MoeMarkdownEditorLabels` 部分覆盖；计数默认按 Unicode code point，不是阅读字数或服务端长度限制 |
| 其他 | placeholder、description、error、disabled、readonly、rows；debounceMs 默认 150；ref 暴露 focus()、insertText(text)，无需业务穿透 textarea DOM |

调用方搜索函数应使用 signal 取消请求。组件在新查询、关闭、权限输入变化及卸载时 abort，并通过请求序号忽略不遵守 signal 的过期响应；加载、无结果、失败重试分开展示。分页按当前类别内 key 去重，后端游标与限流仍由调用方负责。异常仅显示通用错误，不把异常原文渲染到页面。

候选选择器是行内搜索组合框，不锁住焦点；方向键选项、Enter 插入、Escape 关闭回到触发按钮，输入法组合时不将 Enter／Escape 当快捷键。普通 Enter 在搜索中不会提交外围表单。关闭不修改正文，选中后回到原选区插入并聚焦；正文被外部替换时关闭旧选择器，避免将旧候选插入新正文。工具栏是普通具名按钮组，采用 Tab 导航；模式切换为单选组，窄屏分屏内容上下排列。

搜索提供者必须仅返回当前主体可见的公开投影；组件不认证用户、不过滤私人实体、不解析正文中的已有引用、不触发提及通知／收藏，也不上传文件。共享预览默认安全不代表应用注入的渲染器已安全，应用仍应验证禁原始 HTML、协议及权限。

```vue
<MoeMarkdownEditor
  v-model="source"
  label="正文"
  :entity-kinds="[{ key: 'document', label: '引用文档' }]"
  :search-entities="searchVisibleDocuments"
  :serialize-entity="serializeDocumentReference"
>
  <template #preview="{ source: text }"><SafeDocumentPreview :source="text" /></template>
</MoeMarkdownEditor>
```

例中的搜索、序列化和安全渲染器由应用实现；共享包不提供同名业务服务。完整合成数据示例与可执行交互断言在 `MarkdownEditor.stories.ts`。

## 精确金额展示

`MoeCurrency` 与纯函数 `formatMoeCurrency(amount, currency, locale?, useGrouping?)` 共用格式化逻辑。函数返回 `{ valid, currency, text }`，失败时 text 为空；调用方不能把失败当 0。三字母代码被转为大写，是否为本业务允许的币种由应用校验；不将币种映射为地区。

字符串必须是普通带可选正负号的十进制数（如 `'-1234.050'`），不接受千位符、空白或科学计数法。整数部分用 BigInt 本地化，小数原样保留并至少补到币种默认位数；不会按币种位数截断输入，因此 JPY `'1.25'` 仍显示 1.25，是否允许这种金额由业务校验。TWD `'160'` 显示 160.00。精度与业务结算舍入不由视觉组件决定。

数值输入必须有限且绝对值不超过 MAX_SAFE_INTEGER；需要精确十进制及大整数时始终传字符串。输入数值此前已丢失的精度无法恢复。显示始终含币种代码，避免同符号歧义；`useGrouping=false` 可去掉分组；`size=sm/md/lg`、`unknownLabel`、`invalidLabel`、装饰性 `#icon({ currency })` 可定制。

组件不取汇率、不读偏好或本地存储、不求和，不输出参考估算。SSR 和浏览器传同一 locale，并在消费环境核对 Intl 数据一致性。精度用例可运行 `pnpm test:currency`。

旧 Button 调用继续兼容：variant 的 primary/secondary/quiet 分别映射为 solid/bordered/light；size 的 default/icon 分别映射为 md/md 图标按钮。新代码使用统一参数。

共享布局样式集中在 `src/styles/layouts.css`。Navbar 支持 subtitle 和独立 mobileItems，用同一组件组合应用顶栏与窄屏工作区入口。Tabs 支持默认内容插槽以复用登录/注册表单结构；命名插槽仍优先。Card 的 headingLevel 默认为 h2，嵌套场景可选择 h3/h4。

## 导航与数据边界

`MoeNavEntry` 为公共导航条目类型，来自内部 `MoeNavItem` 类型，与同名组件区分。导航使用稳定 id 匹配 active，href 由应用提供；不根据部分 URL 自动推断权限或当前路由。Navbar/Sidebar 的 navigate 事件不自动阻止默认跳转，Storybook 为演示而调用 preventDefault。应用接入时可处理事件并调用实际路由，也可让真实链接正常导航；需保留 Ctrl/Cmd/Shift 点击等浏览器行为。

Navbar 在 1024px 以下切换抽屉，选择条目、Escape、遮罩点击均可关闭；回到桌面宽度时自动关闭旧抽屉。actions 插槽应保持紧凑，复杂搜索表单应在宽屏或独立弹层中组织。Sidebar 收起状态建议每项提供图标；没有图标时文字缩略保留。

Pagination 的 page 为从 1 开始的页码。调用方必须提供非负 total、正整数 pageSize，并在查询条件变化导致页码失效时同步重置 page。本轮仅提供按钮分页，不伪称已经支持可爬的分页链接。Table 不内置服务器请求、虚拟滚动、行选择和列拖拽；sort 事件与排序方向必须由调用方一起维护，故事提供真实的本地排序示例。

Toast 不能承载必须及时确认的安全操作或成为表单错误的唯一提示。头像 name 供读屏器识别，不传真实用户数据到 Storybook。PinInput 不校验验证码正确性，也不连接发送验证码接口。

## 交互动效

页面/布局转场与导航加载条样式在 `src/styles/experience.css`，由应用路由层绑定页面生命周期。page 使用 160ms 淡入/位移，layout 使用 140ms 淡入淡出；减少动态效果时移除位移。PageFrame 支持全高 sidebar 槽；Sidebar 新增 title/footerText 默认展示，折叠标签由应用传入当前语言。

动效定义在 `src/styles/motion.css`，统一使用 `src/styles.css` 的时长和缓动变量：快速反馈 140ms、状态切换 220ms、指示条及对话框进入 300ms。不新增动画依赖。

- Tabs 默认采用分段轨道与滑动选中底板，通过 Reka TabsIndicator 跟随标签位置及宽度；underline 使用同一指示条。内容轻量淡入，不同时保留两个可交互面板。
- Button 按压轻微缩放；Input 焦点光晕；Checkbox/Radio 选中标记进入；Switch 滑块平滑移动。禁用控件不提供按压反馈。
- Select 箭头旋转、弹层缩放淡入淡出；Tooltip 同样使用轻量弹层过渡；Dialog 遮罩淡入淡出、面板轻微位移缩放，退出完成后卸载。弹层保留 Reka 的焦点及键盘管理，依据其 [动画机制](https://reka-ui.com/docs/guides/animation) 接入。
- Pagination 使用测量后的滑动选中底板；Sidebar 平滑收起；Drawer 左右滑入滑出；Accordion 按内容高度展开收起；Progress 平滑更新；Toast 淡入、可右滑关闭。
- `prefers-reduced-motion: reduce` 时取消上述位移、缩放和过渡，同时保留静态选中、错误和加载文字；不要求用户等待动画才能操作。

动效不用于反复装饰静态 Card、Badge 或 Alert。

## 风格与内容组件

当前主题/密度以 [动态主题](theme.md) 和 [设计规范](DESIGN-SYSTEM.md) 为准。新增 Image、Lightbox、Carousel、Timeline、Spoiler、LineClamp 的接口见 [作品信息站组件](catalog-components.md)。现有 Moe* 参数、事件、插槽与功能保留，Dialog 额外透传 closeAutoFocus。
