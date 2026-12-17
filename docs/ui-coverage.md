# UI coverage audit

Inventory is based on installed Reka 2.12.0 and the local Hina checkout. Same names do not establish behavioral parity.

## Reka component families

- Accordion
- AlertDialog
- AspectRatio
- Autocomplete
- Avatar
- Calendar
- Carousel
- Checkbox
- Collapsible
- ColorArea
- ColorField
- ColorSlider
- ColorSwatch
- ColorSwatchPicker
- Combobox
- ConfigProvider
- ContextMenu
- DateField
- DatePicker
- DateRangeField
- DateRangePicker
- Dialog
- Drawer
- DropdownMenu
- Editable
- Field
- FocusScope
- Form
- HoverCard
- Label
- Listbox
- Menubar
- MonthPicker
- MonthRangePicker
- NavigationMenu
- NumberField
- Pagination
- PinInput
- Popover
- Presence
- Progress
- RadioGroup
- RangeCalendar
- Rating
- RovingFocus
- ScrollArea
- Select
- Separator
- Slider
- SliderArea
- Splitter
- Stepper
- Switch
- Tabs
- TagGroup
- TagsInput
- TimeField
- TimeRangeField
- Toast
- Toggle
- ToggleGroup
- Toolbar
- Tooltip
- Tree
- Viewport
- YearPicker
- YearRangePicker

## Known partial equivalents

- DateInput uses native date input, not DatePicker.
- Drawer uses Dialog, without gesture snap points.
- Steps is a display, not an interactive Stepper.
- Slider already supports array values; do not duplicate RangeSlider automatically.
- Dropdown lacks checkbox, radio and submenu items.
- Table delegates sorting to consumers; it is not a full DataTable.
- NavigationTree is navigation, not TreeSelect.

Use component-picker.html to record future component choices.

## Real comparison viewer

The viewer compiles actual Moetopia stories and official Vue examples from the local Hina checkout. CSS and Vue instances are isolated in separate frames. Child components display their parent family example and are explicitly identified. Similarity mappings are capability comparisons, not interchangeable API guarantees.

| ConfigProvider | MoeProvider | 类似/部分覆盖 |  |
| Button | MoeButton | 已有对应组件 |  |
| IconButton | MoeButton | 类似/部分覆盖 | MoeButton iconOnly 已覆盖图标按钮，不需重复新增。 |
| CloseButton | MoeButton | 类似/部分覆盖 | MoeButton iconOnly + close 图标；语义标签由调用方提供。 |
| CopyButton | MoeCopyButton | 已有对应组件 |  |
| ButtonGroup | MoeButtonGroup | 已有对应组件 |  |
| Tag | MoeTag | 已有对应组件 |  |
| Chip | MoeTag | 类似/部分覆盖 |  |
| Avatar | MoeAvatar | 已有对应组件 |  |
| AvatarGroup | MoeAvatarGroup | 已有对应组件 | 这是 Avatar 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Badge | MoeBadge | 已有对应组件 |  |
| Indicator | MoeStatusIndicator | 类似/部分覆盖 |  |
| Callout | MoeAlert | 类似/部分覆盖 |  |
| Alert | MoeAlert | 已有对应组件 |  |
| Pagination | MoePagination | 已有对应组件 |  |
| PaginationContent | MoePagination | 组合能力/部分覆盖 | 这是 Pagination 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| PaginationInfo | MoePagination | 组合能力/部分覆盖 | 这是 Pagination 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| PaginationSize | MoePagination | 组合能力/部分覆盖 | 这是 Pagination 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| PaginationJump | MoePagination | 组合能力/部分覆盖 | 这是 Pagination 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Table | MoeTable | 已有对应组件 |  |
| TableHeader | MoeTable | 组合能力/部分覆盖 | 这是 Table 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TableBody | MoeTable | 组合能力/部分覆盖 | 这是 Table 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TableRow | MoeTable | 组合能力/部分覆盖 | 这是 Table 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TableHead | MoeTable | 组合能力/部分覆盖 | 这是 Table 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TableCell | MoeTable | 组合能力/部分覆盖 | 这是 Table 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Tabs | MoeTabs | 已有对应组件 |  |
| TabsList | MoeTabs | 组合能力/部分覆盖 | 这是 Tabs 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TabsTrigger | MoeTabs | 组合能力/部分覆盖 | 这是 Tabs 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TabsContent | MoeTabs | 组合能力/部分覆盖 | 这是 Tabs 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Input | MoeInput | 已有对应组件 |  |
| Textarea | MoeTextarea | 已有对应组件 |  |
| NumberInput | MoeNumberInput | 已有对应组件 |  |
| PasswordInput | MoePasswordInput | 已有对应组件 |  |
| Select | MoeSelect | 已有对应组件 |  |
| Combobox | MoeCombobox | 已有对应组件 |  |
| CommandPalette | MoeSearchPalette | 类似/部分覆盖 |  |
| CommandPaletteInput | MoeSearchPalette | 组合能力/部分覆盖 | 这是 CommandPalette 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Tree | MoeNavigationTree | 类似/部分覆盖 | MoeNavigationTree 用于链接导航，不具备通用树选择行为。 |
| TreeSelect | MoeNavigationTree | 类似/部分覆盖 | 导航树不是树选择器，仅展示相近结构。 |
| Checkbox | MoeCheckbox | 已有对应组件 |  |
| CheckboxGroup | MoeCheckboxGroup | 已有对应组件 |  |
| RadioGroup | MoeRadioGroup | 已有对应组件 |  |
| Switch | MoeSwitch | 已有对应组件 |  |
| Slider | MoeSlider | 已有对应组件 |  |
| RangeSlider | MoeSlider | 类似/部分覆盖 | MoeSlider 使用数组值，可覆盖范围滑块。 |
| DateField | MoeDateInput | 类似/部分覆盖 | MoeDateInput 是原生日期输入，不是分段日期编辑。 |
| DatePicker | MoeDateInput | 类似/部分覆盖 | MoeDateInput 使用浏览器日期面板，Hina 为自绘选择器。 |
| Rating | MoeStarRating | 类似/部分覆盖 |  |
| Progress | MoeProgress | 已有对应组件 |  |
| Empty | MoeEmptyState | 类似/部分覆盖 |  |
| Result | MoeStatusPage | 类似/部分覆盖 |  |
| Statistic | MoeStatGrid | 类似/部分覆盖 | StatGrid 是组合统计面板，非单个 Statistic。 |
| FormField | MoeInput | 类似/部分覆盖 | MoeInput 已有标签/错误/说明，但缺少通用表单上下文。 |
| PinInput | MoePinInput | 已有对应组件 |  |
| SegmentedControl | MoeRadioGroup | 类似/部分覆盖 | MoeRadioGroup segmented/pills 已有单选分段能力。 |
| Card | MoeCard | 已有对应组件 |  |
| CardLink | MoeResourceCard | 类似/部分覆盖 | ResourceCard 有资源链接场景，非通用可链接卡片。 这是 Card 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Link | MoeLink | 已有对应组件 |  |
| Kbd | MoeKbd | 已有对应组件 |  |
| CodeBlock | MoeCodeBlock | 已有对应组件 |  |
| DescriptionList | MoeDescriptionList | 已有对应组件 |  |
| NumberFormat | MoeCurrency | 类似/部分覆盖 |  |
| Divider | MoeDivider | 已有对应组件 |  |
| Accordion | MoeAccordion | 已有对应组件 |  |
| AccordionItem | MoeAccordion | 组合能力/部分覆盖 | 这是 Accordion 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| AccordionTrigger | MoeAccordion | 组合能力/部分覆盖 | 这是 Accordion 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| AccordionContent | MoeAccordion | 组合能力/部分覆盖 | 这是 Accordion 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| NavLink | MoeNavItem | 类似/部分覆盖 |  |
| Sidebar | MoeSidebar | 已有对应组件 |  |
| SidebarLabel | MoeSidebar | 组合能力/部分覆盖 | 这是 Sidebar 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| SidebarGroup | MoeSidebar | 组合能力/部分覆盖 | 这是 Sidebar 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| AppShell | MoeWorkspaceLayout | 类似/部分覆盖 | 已有 WorkspaceLayout，需按侧栏、响应式与插槽能力比较。 |
| Page | MoePageFrame | 类似/部分覆盖 |  |
| PageHeader | MoePageHeading | 类似/部分覆盖 | 这是 Page 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| PageBody | MoePageFrame | 组合能力/部分覆盖 | 这是 Page 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| PageAside | MoePageFrame | 组合能力/部分覆盖 | 这是 Page 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Breadcrumb | MoeBreadcrumbs | 类似/部分覆盖 |  |
| BreadcrumbItem | MoeBreadcrumbs | 组合能力/部分覆盖 | 这是 Breadcrumb 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| BreadcrumbSeparator | MoeBreadcrumbs | 组合能力/部分覆盖 | 这是 Breadcrumb 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| TooltipProvider | MoeTooltip | 组合能力/部分覆盖 | 这是 Tooltip 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Tooltip | MoeTooltip | 已有对应组件 |  |
| Popover | MoePopover | 已有对应组件 |  |
| DropdownMenu | MoeDropdown | 类似/部分覆盖 |  |
| DropdownMenuItem | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuCheckboxItem | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuGroup | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuSub | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuLabel | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuSeparator | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuRadioGroup | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| DropdownMenuRadioItem | MoeDropdown | 组合能力/部分覆盖 | 这是 DropdownMenu 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Dialog | MoeDialog | 已有对应组件 |  |
| Drawer | MoeDrawer | 已有对应组件 |  |
| SidebarTrigger | MoeSidebar | 类似/部分覆盖 | 这是 Sidebar 组合中的子组件，右侧展示所属组件族的真实示例，不作为独立新增组件计数。 |
| Skeleton | MoeSkeleton | 已有对应组件 |  |
| Spinner | MoeSpinner | 已有对应组件 |  |
| ScrollArea | MoeScrollArea | 已有对应组件 |  |
| DataTable | MoeTable | 类似/部分覆盖 | MoeTable 已有列插槽和排序事件，缺少高级筛选、编辑与虚拟化。 |
| Stepper | MoeSteps | 类似/部分覆盖 | MoeSteps 仅展示进度，Hina Stepper 支持交互流程。 |
| QRCode | MoeQrCode | 类似/部分覆盖 |  |

Preview exceptions: ConfigProvider displays a real child Button inside the actual provider; Toaster uses the official toast action example plus the real Toaster; QRCode uses the official qr-code hero; DescriptionTerm/DescriptionDetails use the real DescriptionList example.
