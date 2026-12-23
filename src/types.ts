export type MoeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
export type MoeSize = 'sm' | 'md' | 'lg'
export type MoeVariant = 'solid' | 'bordered' | 'flat' | 'light'
export interface MoeOption { value: string; label: string; description?: string; disabled?: boolean }
export type MoeIconName = 'languages' | 'sun' | 'moon' | 'eye' | 'eye-off' | 'arrow-right' | 'arrow-left' | 'pencil' | 'trash' | 'copy' | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'menu' | 'close' | 'home' | 'user' | 'users' | 'shield' | 'grid' | 'layers' | 'code' | 'settings' | 'logout' | 'search' | 'bell' | 'check' | 'plus' | 'minus' | 'upload' | 'inbox' | 'external' | 'key' | 'activity' | 'lock' | 'mail' | 'chart' | 'calendar' | 'clock'
export interface MoeNavItem { id: string; label: string; href: string; icon?: MoeIconName; badge?: string; disabled?: boolean }
export interface MoeNavGroup { label: string; items: MoeNavItem[] }
export interface MoeBreadcrumbItem { label: string; href?: string }
export interface MoeMenuItem { id: string; label: string; icon?: MoeIconName; description?: string; shortcut?: string; disabled?: boolean; danger?: boolean; separatorBefore?: boolean }
export interface MoeTableColumn { key: string; label: string; align?: 'start' | 'end'; sortable?: boolean }
export interface MoeAccordionItem { value: string; title: string; description?: string; disabled?: boolean }
export interface MoeSchemaField { name: string; type: string; required: boolean; description?: string; constraints?: string[]; children?: MoeSchemaField[] }
export interface MoeTreeEntry { id: string; label: string; href?: string; description?: string; method?: string; children?: MoeTreeEntry[] }

export interface MoeGalleryItem { src: string; alt: string; caption?: string; width?: number; height?: number }
export interface MoeTimelineItem { id: string; title: string; description?: string; date?: string; datetime?: string; state?: 'default' | 'current' | 'complete' }

export interface MoeTreeNode { id: string; label: string; disabled?: boolean; children?: MoeTreeNode[] }
export interface MoeScheduleDay { key: string; day: string; weekday: string; count: string; today?: boolean }
export interface MoeScheduleNode { id: string; label: string; active?: boolean }
export interface MoeCheckinDay { key: string; weekday: string; day: string; reward: string; done?: boolean; today?: boolean }
