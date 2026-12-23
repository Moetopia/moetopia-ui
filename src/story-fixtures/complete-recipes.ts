export const completeRecipes: Record<string, string> = {
  RatingPrecision: "<MoeRatingRoot :default-value=\"3.5\" :step=\"0.5\" aria-label=\"半星评分\" v-slot=\"{items}\"><MoeRatingItem v-for=\"item in items\" :key=\"item\" :item=\"item\" v-slot=\"{steps}\"><MoeRatingItemIndicator v-for=\"step in steps\" :key=\"step\" :step=\"step\" :aria-label=\"String(step)\"><span aria-hidden=\"true\">★</span></MoeRatingItemIndicator></MoeRatingItem></MoeRatingRoot>",
  Toaster: '<MoeToastProvider><MoeButton @click="checked = true">发送本地通知</MoeButton><MoeToastRoot v-model:open="checked"><MoeToastTitle>资料已保存</MoeToastTitle><MoeToastDescription>作品资料已更新。</MoeToastDescription><MoeToastClose aria-label="关闭通知">关闭</MoeToastClose></MoeToastRoot><MoeToastViewport /></MoeToastProvider>',
  Chip: '<MoeChip label="游戏" selectable v-model:selected="checked" /><MoeChip label="可移除标签" removable /><output>{{ checked }}</output>',
  Indicator: '<MoeIndicator label="未读通知" :count="12"><MoeButton variant="bordered">消息</MoeButton></MoeIndicator>',
  Callout: '<MoeCallout title="资料说明">这里包含读者需要注意的补充信息。</MoeCallout>',
  SegmentedControl: '<MoeSegmentedControl label="作品类型" :options="options" v-model="selected" />',
  RangeSlider: '<MoeRangeSlider label="评分区间" />',
  OverlayBranch: '<MoePopover label="分支示例"><template #trigger><MoeButton>打开分支弹层</MoeButton></template><p>点击分支按钮不会关闭这里。</p></MoePopover><Teleport to="body"><MoeOverlayBranch class="moe-branch-demo"><MoeButton variant="bordered">独立分支按钮</MoeButton></MoeOverlayBranch></Teleport>',
  BreadcrumbSeparator: '<nav aria-label="面包屑分隔"><a href="#home">首页</a><MoeBreadcrumbSeparator />作品</nav>',
  SearchInput: '<MoeSearchInput v-model="text" label="搜索作品" />',
  SplitButton: '<MoeSplitButton label="保存" :items="menuItems" @action="count++" /><output>{{ count }}</output>',
  FloatButton: '<MoeFloatButton label="新增作品" />',
  ScrollTop: '<div style="height:1400px"><p>向下滚动可显示返回顶部按钮。</p><MoeScrollTop /></div>',
  PrevNext: '<MoePrevNext :previous="{href:\'#previous\',label:\'上一卷\'}" :next="{href:\'#next\',label:\'下一卷\'}" />',
  PrevNextLink: '<MoePrevNextLink href="#chapter" label="下一章" />',
  Ripple: '<MoeRipple><MoeButton>点击查看涟漪</MoeButton></MoeRipple>',
  MultiSelect: '<MoeMultiSelect v-model="multiple" label="作品类型" :options="options" /><output>{{ multiple.join(",") }}</output>',
  MultiCombobox: '<MoeMultiCombobox v-model="multiple" label="搜索多个标签" :options="options" />',
  Autocomplete: '<MoeAutocomplete v-model="text" label="作者建议" :options="options" /><output>{{ text }}</output>',
  Tree: '<MoeTree v-model="node" label="分类树" :items="tree" /><output>{{ node?.label }}</output>',
  TreeSelect: '<MoeTreeSelect v-model="node" label="选择分类" :items="tree" />',
  TagsInput: '<MoeTagsInput v-model="tags" label="标签" /><output>{{ tags.join(",") }}</output>',
  AlertDialog: '<MoeAlertDialog title="移除记录？" description="移除后可在回收站恢复。"><template #trigger><MoeButton>打开确认对话框</MoeButton></template></MoeAlertDialog>',
  Popconfirm: '<MoePopconfirm title="确认操作" description="确认提交当前更改吗？"><MoeButton>弹出确认</MoeButton></MoePopconfirm>',
  Sheet: '<MoeSheet title="作品详情" description="可向下滑动关闭的底部面板。"><template #trigger><MoeButton>打开底部面板</MoeButton></template><p>内容使用统一的 Moe 主题和密度。</p></MoeSheet>',
  HoverCard: '<MoeHoverCardRoot :open-delay="100"><MoeHoverCardTrigger as-child><a href="#profile" class="moe-link">悬停作者资料</a></MoeHoverCardTrigger><MoeHoverCardPortal><MoeHoverCardContent :side-offset="8"><h3 class="font-semibold">记录者</h3><p>游戏与书籍资料贡献者。</p></MoeHoverCardContent></MoeHoverCardPortal></MoeHoverCardRoot>',
  ContextMenu: '<MoeContextMenuRoot><MoeContextMenuTrigger class="moe-panel">在此区域点击右键</MoeContextMenuTrigger><MoeContextMenuPortal><MoeContextMenuContent><MoeContextMenuItem @select="count++">查看详情</MoeContextMenuItem><MoeContextMenuSeparator /><MoeContextMenuCheckboxItem v-model="checked"><MoeContextMenuItemIndicator><MoeIcon name="check" class="size-3.5" /></MoeContextMenuItemIndicator>显示封面</MoeContextMenuCheckboxItem><MoeContextMenuSub><MoeContextMenuSubTrigger>更多分类 <MoeIcon name="chevron-right" class="size-3.5 ml-auto text-muted" /></MoeContextMenuSubTrigger><MoeContextMenuPortal><MoeContextMenuSubContent><MoeContextMenuItem>游戏</MoeContextMenuItem><MoeContextMenuItem>书籍</MoeContextMenuItem></MoeContextMenuSubContent></MoeContextMenuPortal></MoeContextMenuSub></MoeContextMenuContent></MoeContextMenuPortal></MoeContextMenuRoot><output>{{ count }}</output>',
  Menubar: '<MoeMenubarRoot><MoeMenubarMenu><MoeMenubarTrigger>文件</MoeMenubarTrigger><MoeMenubarPortal><MoeMenubarContent><MoeMenubarItem>新建</MoeMenubarItem><MoeMenubarSeparator /><MoeMenubarCheckboxItem v-model="checked"><MoeMenubarItemIndicator><MoeIcon name="check" class="size-3.5" /></MoeMenubarItemIndicator>显示封面</MoeMenubarCheckboxItem></MoeMenubarContent></MoeMenubarPortal></MoeMenubarMenu><MoeMenubarMenu><MoeMenubarTrigger>视图</MoeMenubarTrigger><MoeMenubarPortal><MoeMenubarContent><MoeMenubarItem>列表</MoeMenubarItem></MoeMenubarContent></MoeMenubarPortal></MoeMenubarMenu></MoeMenubarRoot>',
  NavigationMenu: '<MoeNavigationMenuRoot><MoeNavigationMenuList><MoeNavigationMenuItem><MoeNavigationMenuTrigger>资料库</MoeNavigationMenuTrigger><MoeNavigationMenuContent class="moe-panel"><MoeNavigationMenuLink href="#games">游戏</MoeNavigationMenuLink><MoeNavigationMenuLink href="#books">书籍</MoeNavigationMenuLink></MoeNavigationMenuContent></MoeNavigationMenuItem><MoeNavigationMenuItem><MoeNavigationMenuLink href="#about">关于</MoeNavigationMenuLink></MoeNavigationMenuItem></MoeNavigationMenuList><MoeNavigationMenuViewport /></MoeNavigationMenuRoot>',
  Toolbar: '<MoeToolbarRoot aria-label="编辑工具"><MoeToolbarButton @click="count++">保存</MoeToolbarButton><MoeToolbarSeparator /><MoeToolbarToggleGroup type="multiple" aria-label="文字样式"><MoeToolbarToggleItem value="bold" aria-label="加粗">B</MoeToolbarToggleItem><MoeToolbarToggleItem value="italic" aria-label="斜体">I</MoeToolbarToggleItem></MoeToolbarToggleGroup><MoeToolbarLink href="#help">帮助</MoeToolbarLink></MoeToolbarRoot>',
  Toggle: '<MoeToggle v-model="checked" aria-label="标记收藏">收藏</MoeToggle><output>{{ checked }}</output>',
  ToggleGroup: '<MoeToggleGroupRoot type="single" v-model="selected" aria-label="布局"><MoeToggleGroupItem value="one">列表</MoeToggleGroupItem><MoeToggleGroupItem value="two">网格</MoeToggleGroupItem></MoeToggleGroupRoot>',
  Listbox: '<MoeListboxRoot v-model="selected" aria-label="作品类型"><MoeListboxContent aria-label="作品类型"><MoeListboxItem v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</MoeListboxItem></MoeListboxContent></MoeListboxRoot><output>{{ selected }}</output>',
  Editable: '<MoeEditable v-model="text" label="作品名称" />',
  Collapsible: '<MoeCollapsible label="展开额外资料"><p>发行商、制作人员和相关版本信息。</p></MoeCollapsible>',
  DisclosureIcon: '<MoeButton variant="bordered" @click="checked = !checked">切换 <MoeDisclosureIcon :open="checked" /></MoeButton>',
  Splitter: '<MoeSplitterGroup direction="horizontal"><MoeSplitterPanel :default-size="40">目录</MoeSplitterPanel><MoeSplitterResizeHandle aria-label="调整面板宽度" /><MoeSplitterPanel :default-size="60">资料内容</MoeSplitterPanel></MoeSplitterGroup>',
  Stepper: '<MoeStepperRoot v-model="count" :linear="false" aria-label="录入流程"><MoeStepperItem v-for="(title,i) in [\'基本信息\',\'封面\',\'完成\']" :key="i" :step="i+1"><MoeStepperTrigger><MoeStepperIndicator>{{ i+1 }}</MoeStepperIndicator><MoeStepperTitle>{{ title }}</MoeStepperTitle></MoeStepperTrigger></MoeStepperItem></MoeStepperRoot>',
  Form: '<MoeFormRoot @form-submit="values => submitted = JSON.stringify(values)"><MoeFormField name="title" label="作品标题" required description="标题不能为空"><input v-model="text" class="moe-input moe-control moe-focus" /></MoeFormField><MoeButton type="submit">验证并提交</MoeButton></MoeFormRoot><output>{{ submitted }}</output>',
  FormField: '<MoeFormField name="title" label="作品标题" required description="标签、说明和错误自动关联"><input class="moe-input moe-control moe-focus" /></MoeFormField>',
  FormLayout: '<MoeFormLayout><MoeInput label="作品标题" /><MoeInput label="作者" /><MoeButton>保存</MoeButton></MoeFormLayout>',
  InputGroup: '<MoeInputGroup><MoeInputGroupAddon>https://</MoeInputGroupAddon><MoeInput label="作品地址" placeholder="example.test" /></MoeInputGroup>',
  LoadingOverlay: '<MoeButton @click="checked = !checked">切换加载状态</MoeButton><MoeLoadingOverlay :loading="checked"><MoePanel>加载区域内的内容。</MoePanel></MoeLoadingOverlay>',
  Banner: '<MoeBanner title="资料更新" description="新的版本资料已整理完成。" dismissible />',
  RingProgress: '<MoeRingProgress label="阅读进度" :value="count*10" /><MoeButton @click="count = count % 10 + 1">更新进度</MoeButton>',
  MeterGroup: '<MoeMeterGroup label="资料收录" :items="[{id:\'games\',label:\'游戏\',value:70},{id:\'books\',label:\'书籍\',value:30}]" />',
  Statistic: '<MoeStatistic label="收录作品" :value="12345" />',
  NumberFormat: '<MoeNumberFormat :value="1234567.89" :options="{ maximumFractionDigits: 2 }" />',
  Time: '<MoeTime value="2026-12-17T00:00:00Z" :options="{dateStyle:\'long\',timeZone:\'UTC\'}" />',
  Highlight: '<MoeHighlight text="Moetopia 游戏与书籍资料库" query="资料" />',
  CardLink: '<MoeCardLink href="#book"><h2 class="font-semibold">星图与远行记录</h2><p class="moe-description">查看书籍资料 →</p></MoeCardLink>',
  ImageGroup: '<MoeImageGroup label="作品截图" :items="galleryItems" />',
  DataList: '<MoeDataList label="作品列表" :items="rows.slice(0,4)" row-key="id" :columns="2"><template #default="{item}"><MoePanel>{{ item.name }}</MoePanel></template></MoeDataList>',
  VirtualList: '<MoeVirtualList label="虚拟作品列表" :items="rows" row-key="id"><template #default="{item,index}">{{ index+1 }} · {{ item.name }}</template></MoeVirtualList>',
  DataTable: '<MoeDataTable label="作品表格" :rows="rows" :columns="columns" row-key="id" :page-size="5" selectable />',
  Masonry: '<MoeMasonry label="封面墙" :items="rows.slice(0,8)"><template #default="{item,index}"><MoePanel :style="{minHeight:(100+index%3*40)+\'px\'}">{{ item.name }}</MoePanel></template></MoeMasonry>',
  FileUpload: '<MoeFileUpload v-model="files" label="选择封面" accept="image/*" :max-size="1048576" @reject="(_,reason) => submitted = reason" /><output>{{ files.length }} {{ submitted }}</output>',
  Anchor: '<div class="moe-catalog-grid"><MoeAnchor label="本页目录" :items="[{id:\'intro\',label:\'作品简介\'},{id:\'release\',label:\'发行信息\'}]" /><div><section id="intro" style="min-height:300px"><h2>作品简介</h2></section><section id="release" style="min-height:300px"><h2>发行信息</h2></section></div></div>',
  Affix: '<div style="height:600px"><MoeAffix><MoePanel>固定在父容器内的资料工具栏。</MoePanel></MoeAffix></div>',
  MonthGrid: '<MoeMonthGrid label="发行日历" month="2026-12" :items="[{id:\'release\',date:\'2026-12-17\',label:\'新卷发行\'}]" />',
  Tour: '<MoeButton id="tour-target" @click="open = true">开始资料引导</MoeButton><MoeTour v-model:open="open" :steps="[{title:\'作品入口\',description:\'从这里查看完整资料。\',target:\'#tour-target\'},{title:\'完成\',description:\'你已完成引导。\'}]" />',
  SidebarTrigger: '<MoeSidebarTrigger v-model:collapsed="checked" /><output>{{ checked ? "收起" : "展开" }}</output>',
  PaginationInfo: '<MoePaginationInfo :total="55" :page="2" :page-size="10" />',
  PaginationSize: '<MoePaginationSize v-model="size" />',
  PaginationJump: '<MoePaginationJump v-model:page="count" :page-count="10" /><output>{{ count }}</output>',
  ColorArea: '<MoeColorAreaRoot v-model="color"><MoeColorAreaArea /><MoeColorAreaThumb aria-label="选择颜色" /></MoeColorAreaRoot><output>{{ color }}</output>',
  ColorSlider: '<MoeColorSliderRoot v-model="color" channel="hue"><MoeColorSliderTrack /><MoeColorSliderThumb aria-label="色相" /></MoeColorSliderRoot><output>{{ color }}</output>',
  ColorField: '<MoeColorFieldRoot v-model="color"><MoeColorFieldInput aria-label="十六进制颜色" /></MoeColorFieldRoot><output>{{ color }}</output>',
  ColorSwatch: '<MoeColorSwatch color="#24796f" label="Moe 青绿色" />',
  ColorSwatchPicker: '<MoeColorSwatchPickerRoot v-model="color" aria-label="主题色"><MoeColorSwatchPickerItem v-for="hex in [\'#24796f\',\'#8246af\',\'#4169e1\']" :key="hex" :value="hex"><MoeColorSwatchPickerItemSwatch /><MoeColorSwatchPickerItemIndicator><MoeIcon name="check" class="size-3.5" /></MoeColorSwatchPickerItemIndicator></MoeColorSwatchPickerItem></MoeColorSwatchPickerRoot>',
  SliderArea: '<MoeSliderAreaRoot :default-value="[[30,50]]"><MoeSliderAreaArea style="background:var(--moe-surface-raised)" /><MoeSliderAreaThumb :index="0" aria-label="平面坐标" /></MoeSliderAreaRoot>',
  TagGroup: '<MoeTagGroupRoot selection-mode="multiple" aria-label="标签组"><MoeTagGroupItem v-for="tag in tags" :key="tag" :value="tag"><MoeTagGroupItemText>{{ tag }}</MoeTagGroupItemText></MoeTagGroupItem></MoeTagGroupRoot>',
  RovingFocus: '<MoeRovingFocusGroup aria-label="方向键焦点组"><MoeRovingFocusItem as-child><MoeButton>第一项</MoeButton></MoeRovingFocusItem><MoeRovingFocusItem as-child><MoeButton>第二项</MoeButton></MoeRovingFocusItem></MoeRovingFocusGroup>',
  FocusScope: '<MoeFocusScope loop><MoeInput label="范围内第一项" /><MoeButton>范围内第二项</MoeButton></MoeFocusScope>',
  Presence: '<MoeButton @click="checked = !checked">切换显示</MoeButton><MoePresence :present="checked"><MoePanel>Presence 控制的内容。</MoePanel></MoePresence>',
  Label: '<MoeLabel for="label-demo">标题</MoeLabel><input id="label-demo" class="moe-input moe-control" />',
  VisuallyHidden: '<MoeButton icon-only><MoeVisuallyHidden>可访问的隐藏名称</MoeVisuallyHidden><MoeIcon name="search" /></MoeButton>',
  AspectRatio: '<MoeAspectRatio :ratio="16/9"><MoeImage :src="galleryItems[0].src" :alt="galleryItems[0].alt" fit="cover" /></MoeAspectRatio>',
  Primitive: '<MoePrimitive as="article" class="moe-panel">使用 Moe Primitive 组合语义容器。</MoePrimitive>',
  Slot: '<MoeSlot class="moe-panel"><article>合并属性而不增加额外节点。</article></MoeSlot>',
  Viewport: '<MoeViewport><MoePanel>视口容器中的内容。</MoePanel></MoeViewport>',
}

for (const name of ['Calendar','RangeCalendar','MonthPicker','MonthRangePicker','YearPicker','YearRangePicker']) completeRecipes[name] = `<Moe${name} label="${name} 日期选择" v-model="${name.includes('Range') ? 'range' : 'date'}" />`
for (const name of ['DateField','DateRangeField','TimeField','TimeRangeField']) completeRecipes[name] = `<Moe${name} label="${name} 分段输入" v-model="${name === 'DateField' ? 'date' : name === 'TimeField' ? 'time' : name === 'TimeRangeField' ? 'timeRange' : 'range'}" />`
completeRecipes.DatePicker = '<MoeDatePicker label="选择发行日期" v-model="date" />'
completeRecipes.DateRangePicker = '<MoeDateRangePicker label="选择日期范围" v-model="range" />'
completeRecipes.DateTimePicker = '<MoeDateTimePicker label="选择发行日期时间" v-model="dateTime" />'

for (const name of ['Text','Heading','Prose','Code','Blockquote','Mark','Panel','Section','Container','Center']) completeRecipes[name] = `<Moe${name}>Moetopia · 游戏与书籍资料</Moe${name}>`
for (const name of ['Stack','Inline','Flex','Grid','SimpleGrid','FormLayout']) completeRecipes[name] = `<Moe${name}><MoePanel>作品资料</MoePanel><MoePanel>发行信息</MoePanel><MoePanel>相关版本</MoePanel></Moe${name}>`
completeRecipes.Space = '<MoeInline>左侧<MoeSpace gap="lg" />右侧</MoeInline>'
completeRecipes.List = '<MoeList><MoeListItem>游戏</MoeListItem><MoeListItem>书籍</MoeListItem></MoeList>'
completeRecipes.ListItem = completeRecipes.List
completeRecipes.DescriptionTerm = '<dl><MoeDescriptionTerm>作者</MoeDescriptionTerm><MoeDescriptionDetails>记录者</MoeDescriptionDetails></dl>'
completeRecipes.DescriptionDetails = completeRecipes.DescriptionTerm
completeRecipes.InputGroupAddon = completeRecipes.InputGroup

completeRecipes.IconButton = "<MoeButton icon-only aria-label=\"编辑资料\"><MoeIcon name=\"pencil\" /></MoeButton>"
completeRecipes.CloseButton = "<MoeButton icon-only variant=\"light\" aria-label=\"关闭\"><MoeIcon name=\"close\" /></MoeButton>"
completeRecipes.PageBody = "<MoePageBody><MoePanel>页面主内容</MoePanel></MoePageBody>"
completeRecipes.PageAside = "<MoePageAside><MoePanel>页面辅助资料</MoePanel></MoePageAside>"
completeRecipes.SidebarGroup = "<MoeSidebarGroup><MoeSidebarLabel>资料分类</MoeSidebarLabel><a href=\"#games\">游戏</a><a href=\"#books\">书籍</a></MoeSidebarGroup>"
completeRecipes.SidebarLabel = "<MoeSidebarLabel>资料分类</MoeSidebarLabel>"
completeRecipes.DropdownMenu = "<MoeDropdownMenuRoot><MoeDropdownMenuTrigger as-child><MoeButton variant=\"bordered\">高级操作菜单</MoeButton></MoeDropdownMenuTrigger><MoeDropdownMenuPortal><MoeDropdownMenuContent><MoeDropdownMenuItem @select=\"count++\">查看详情</MoeDropdownMenuItem><MoeDropdownMenuSeparator /><MoeDropdownMenuCheckboxItem v-model=\"checked\"><MoeDropdownMenuItemIndicator><MoeIcon name=\"check\" class=\"size-3.5\" /></MoeDropdownMenuItemIndicator>显示封面</MoeDropdownMenuCheckboxItem><MoeDropdownMenuRadioGroup v-model=\"selected\"><MoeDropdownMenuRadioItem value=\"one\">列表布局</MoeDropdownMenuRadioItem><MoeDropdownMenuRadioItem value=\"two\">网格布局</MoeDropdownMenuRadioItem></MoeDropdownMenuRadioGroup><MoeDropdownMenuSub><MoeDropdownMenuSubTrigger>更多分类 <MoeIcon name=\"chevron-right\" class=\"size-3.5 ml-auto text-muted\" /></MoeDropdownMenuSubTrigger><MoeDropdownMenuPortal><MoeDropdownMenuSubContent><MoeDropdownMenuItem>游戏</MoeDropdownMenuItem><MoeDropdownMenuItem>书籍</MoeDropdownMenuItem></MoeDropdownMenuSubContent></MoeDropdownMenuPortal></MoeDropdownMenuSub></MoeDropdownMenuContent></MoeDropdownMenuPortal></MoeDropdownMenuRoot>"
completeRecipes.TableHeader = "<table class=\"moe-table\"><MoeTableHeader><MoeTableRow><MoeTableHead>作品</MoeTableHead><MoeTableHead>类型</MoeTableHead></MoeTableRow></MoeTableHeader><MoeTableBody><MoeTableRow><MoeTableCell>星图与远行记录</MoeTableCell><MoeTableCell>书籍</MoeTableCell></MoeTableRow></MoeTableBody></table>"
completeRecipes.TableBody = "<table class=\"moe-table\"><MoeTableHeader><MoeTableRow><MoeTableHead>作品</MoeTableHead><MoeTableHead>类型</MoeTableHead></MoeTableRow></MoeTableHeader><MoeTableBody><MoeTableRow><MoeTableCell>星图与远行记录</MoeTableCell><MoeTableCell>书籍</MoeTableCell></MoeTableRow></MoeTableBody></table>"
completeRecipes.TableRow = "<table class=\"moe-table\"><MoeTableHeader><MoeTableRow><MoeTableHead>作品</MoeTableHead><MoeTableHead>类型</MoeTableHead></MoeTableRow></MoeTableHeader><MoeTableBody><MoeTableRow><MoeTableCell>星图与远行记录</MoeTableCell><MoeTableCell>书籍</MoeTableCell></MoeTableRow></MoeTableBody></table>"
completeRecipes.TableHead = "<table class=\"moe-table\"><MoeTableHeader><MoeTableRow><MoeTableHead>作品</MoeTableHead><MoeTableHead>类型</MoeTableHead></MoeTableRow></MoeTableHeader><MoeTableBody><MoeTableRow><MoeTableCell>星图与远行记录</MoeTableCell><MoeTableCell>书籍</MoeTableCell></MoeTableRow></MoeTableBody></table>"
completeRecipes.TableCell = "<table class=\"moe-table\"><MoeTableHeader><MoeTableRow><MoeTableHead>作品</MoeTableHead><MoeTableHead>类型</MoeTableHead></MoeTableRow></MoeTableHeader><MoeTableBody><MoeTableRow><MoeTableCell>星图与远行记录</MoeTableCell><MoeTableCell>书籍</MoeTableCell></MoeTableRow></MoeTableBody></table>"
