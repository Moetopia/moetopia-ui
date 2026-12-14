export interface MoeEditorEntityKind { key: string; label: string }
export interface MoeEditorEntity { key: string; label: string; description?: string }
export interface MoeEditorSearchRequest { kind: string; query: string; cursor?: string; signal: AbortSignal }
export interface MoeEditorSearchResult { items: MoeEditorEntity[]; nextCursor?: string }
export type MoeEditorEntitySearch = (request: MoeEditorSearchRequest) => Promise<MoeEditorSearchResult>
export type MoeEditorEntitySerializer = (item: MoeEditorEntity, kind: string) => string
export type MoeEditorMode = 'write' | 'split' | 'preview'
export interface MoeMarkdownEditorLabels {
  format: string
  heading: string
  bold: string
  italic: string
  strike: string
  quote: string
  code: string
  list: string
  link: string
  sample: string
  mode: string
  write: string
  split: string
  preview: string
  previewRegion: string
  previewFallback: string
  search: string
  close: string
  loading: string
  empty: string
  searchError: string
  insertError: string
  retry: string
  more: string
  results: string
}
