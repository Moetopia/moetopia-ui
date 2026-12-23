import { defineComponent, h, mergeProps, type PropType } from 'vue'

export type MoeSpacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
const spacing = { none: '0px', xs: '4px', sm: '8px', md: 'var(--moe-stack-gap)', lg: '24px', xl: '32px' }
function foundation(name: string, tag: string, kind: string) {
  return defineComponent({
    name: `Moe${name}`, inheritAttrs: false,
    props: { as: String, gap: { type: String as PropType<MoeSpacing>, default: 'md' }, align: { type: String }, justify: { type: String, default: 'start' }, direction: String, wrap: { type: Boolean, default: true }, columns: { type: Number, default: name === 'FormLayout' ? 1 : 3 }, level: { type: Number, default: 2 }, size: { type: String, default: 'md' }, tone: { type: String, default: 'default' }, weight: { type: String, default: 'normal' } },
    setup(props, { attrs, slots }) {
      return () => h(props.as ?? (name === 'Heading' ? `h${Math.max(1, Math.min(6, Math.floor(props.level) || 2))}` : tag), mergeProps({ class: `moe-foundation moe-${kind}`, style: { '--moe-gap': spacing[props.gap] ?? spacing.md, '--moe-columns': Math.max(1, Math.min(12, Math.floor(props.columns) || 1)), alignItems: props.align ?? (kind === 'center' || kind === 'inline' ? 'center' : 'stretch'), justifyContent: props.justify, flexDirection: props.direction, flexWrap: props.wrap ? 'wrap' : 'nowrap' }, 'data-size': props.size, 'data-tone': props.tone, 'data-weight': props.weight }, attrs), slots.default?.())
    },
  })
}
export const MoeStack = /* @__PURE__ */ foundation('Stack', 'div', 'stack')
export const MoeInline = /* @__PURE__ */ foundation('Inline', 'div', 'inline')
export const MoeFlex = /* @__PURE__ */ foundation('Flex', 'div', 'inline')
export const MoeGrid = /* @__PURE__ */ foundation('Grid', 'div', 'grid')
export const MoeSimpleGrid = /* @__PURE__ */ foundation('SimpleGrid', 'div', 'grid')
export const MoeContainer = /* @__PURE__ */ foundation('Container', 'div', 'container')
export const MoeCenter = /* @__PURE__ */ foundation('Center', 'div', 'center')
export const MoeSpace = /* @__PURE__ */ foundation('Space', 'span', 'space')
export const MoeText = /* @__PURE__ */ foundation('Text', 'p', 'text')
export const MoeHeading = /* @__PURE__ */ foundation('Heading', 'h2', 'heading')
export const MoeProse = /* @__PURE__ */ foundation('Prose', 'div', 'prose')
export const MoeCode = /* @__PURE__ */ foundation('Code', 'code', 'code')
export const MoeBlockquote = /* @__PURE__ */ foundation('Blockquote', 'blockquote', 'blockquote')
export const MoeMark = /* @__PURE__ */ foundation('Mark', 'mark', 'mark')
export const MoeList = /* @__PURE__ */ foundation('List', 'ul', 'list')
export const MoeListItem = /* @__PURE__ */ foundation('ListItem', 'li', 'list-item')
export const MoeDescriptionTerm = /* @__PURE__ */ foundation('DescriptionTerm', 'dt', 'term')
export const MoeDescriptionDetails = /* @__PURE__ */ foundation('DescriptionDetails', 'dd', 'details')
export const MoeSection = /* @__PURE__ */ foundation('Section', 'section', 'stack')
export const MoePanel = /* @__PURE__ */ foundation('Panel', 'section', 'panel')
export const MoeFormLayout = /* @__PURE__ */ foundation('FormLayout', 'div', 'form-layout')
export const MoeInputGroup = /* @__PURE__ */ foundation('InputGroup', 'div', 'input-group')
export const MoeInputGroupAddon = /* @__PURE__ */ foundation('InputGroupAddon', 'span', 'input-addon')
export const MoePageBody = /* @__PURE__ */ foundation('PageBody', 'div', 'stack')
export const MoePageAside = /* @__PURE__ */ foundation('PageAside', 'aside', 'stack')
export const MoeSidebarGroup = /* @__PURE__ */ foundation('SidebarGroup', 'section', 'stack')
export const MoeSidebarLabel = /* @__PURE__ */ foundation('SidebarLabel', 'h2', 'label')
export const MoeTableHeader = /* @__PURE__ */ foundation('TableHeader', 'thead', 'table-head')
export const MoeTableBody = /* @__PURE__ */ foundation('TableBody', 'tbody', 'table-body')
export const MoeTableRow = /* @__PURE__ */ foundation('TableRow', 'tr', 'table-row')
export const MoeTableHead = /* @__PURE__ */ foundation('TableHead', 'th', 'table-cell')
export const MoeTableCell = /* @__PURE__ */ foundation('TableCell', 'td', 'table-cell')
