import { defineComponent, h, mergeProps, type Component } from 'vue'
import { useForwardExpose } from 'reka-ui'
import { useMoeThemeAttributes } from '../theme-context'
import { guardMoeOverlayBranch } from '../overlay-branches'

const structural = /(?:Portal|Provider|Virtualizer)$|^(?:DialogRoot|AlertDialogRoot|PopoverRoot|TooltipRoot|HoverCardRoot|ContextMenuRoot|ContextMenuSub|DropdownMenuRoot|DropdownMenuSub|MenubarMenu|MenubarSub|NavigationMenuItem|Presence|Slot|FocusScope)$/

export function styledPrimitive<T extends Component>(component: T, part: string): T {
  return defineComponent({
    name: `Moe${part}`,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      const theme = useMoeThemeAttributes()
      const { forwardRef } = useForwardExpose()
      return () => h(component, mergeProps(structural.test(part) ? {} : { ...theme.value, class: 'moe-part', 'data-moe-part': part }, /Content$|Popup$/.test(part) ? { onPointerDownOutside: guardMoeOverlayBranch, onFocusOutside: guardMoeOverlayBranch } : {}, attrs, { ref: forwardRef }), slots)
    },
  }) as T
}
