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
