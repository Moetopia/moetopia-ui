# 作品信息站组件

面向作品信息站与图鉴场景的媒体及内容组件。评分、资源卡片、标签、分页与导航树继续使用现有实现。

| 组件 | 用途与接口 |
| --- | --- |
| MoeImage | 封面、截图。src/alt 必填，width/height 预留比例；fit=cover/contain，eager 控制加载，fallbackLabel/fallback 插槽；失败后切换 src 可重试，load/error 传递事件。alt 为空表示装饰。 |
| MoeCarousel | 截图或插图浏览。label/items、v-model:index；默认插槽接收 item/index，actions 插槽扩展放大操作；按钮和触摸横滑，不自动播放、不循环、不发请求。 |
| MoeLightbox | title/items、v-model:open/index；trigger 插槽或外部按钮打开；左右键/按钮切图、Escape 关闭和焦点返回，复用 MoeDialog。 |
| MoeTimeline | label/items；item 包含 id/title，可选 description/date/datetime/state；按 id 命名插槽。保留输入顺序，不推测日期。 |
| MoeSpoiler | v-model:revealed、label/hideLabel；收起时内容不进入可访问性树和键盘导航。这是展示约定，不是保密或权限控制。 |
| MoeLineClamp | text、lines（默认3）、v-model:expanded、expandLabel/collapseLabel；实际溢出才显示操作，响应宽度/内容变化。纯文本不执行 HTML。 |

MoeGalleryItem 为 `{ src, alt, caption?, width?, height? }`。MoeTimelineItem 为 `{ id, title, description?, date?, datetime?, state? }`，state 支持 default/current/complete。类型从主入口导入。

图库展示索引限制在有效整数区间，不擅自改写模型。空 Carousel 显示 emptyLabel，空 Lightbox 不显示模态。删减图片后更新有效展示项。

Image 呈现消费者提供的内容图片，Illustration 管理既有品牌素材；Lightbox 与通用 Dialog、Timeline 与静态 Steps、Spoiler 与 Accordion 的用途不同，复用基础能力而不复制已有组件。

Storybook 的 Media/Content 中有独立示例，Pages/Catalog 与 Pages/Expanded Library 是完整组合。新增 ACG 图鉴与日程组件（`MoePosterCard`、`MoeScheduleStrip`、`MoeCheckinCard`）规范见 [设计规范](DESIGN-SYSTEM.md)。
