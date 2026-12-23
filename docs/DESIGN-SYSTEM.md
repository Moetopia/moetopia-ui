# Moetopia UI Design System

This document defines the visual language and component design rules for `@moetopia/ui`. All new components, layout updates, and consumer pages built with this library should follow these guidelines so both human contributors and AI agents produce a cohesive, handcrafted ACG platform aesthetic rather than generic SaaS dashboards or AI-generated templates.

## 1. Visual Direction & References

The unified aesthetic blends four real-world ACG platforms:

- **Overall Base (Hikarinagi × 花火漫画)**: Flush translucent navigation, true neutral matte surfaces, rounded `14px–16px` task/panel cards with recessed inner tiles, borderless calendar strips where appropriate, and restrained accent usage.
- **Schedule & Atmosphere (AniBT)**: Optional `20px` subtle dot-matrix canvas (`pattern="dots"`), compact 7-day update strip with a `今天` pill, slim timeline bar with labels placed cleanly **below** the track nodes, and crisp framed poster cards with accent highlight rings for featured items.
- **Library Density & Data Overlay (鲲 Galgame)**: Tight 6-column vertical (`3:4`) poster grids, single-row pill filter bars, corner format/time tags, circular favorite toggles, subtle bottom gradient stat overlays, and click-to-reveal anti-spoiler blurred covers.

## 2. Neutral Matte Surface Ladder

Surfaces are intentionally neutral and matte so book covers, manga pages, and anime illustrations remain the focal point. Do not tint the page canvas with neon colors or decorative corner radial blobs.

| Role Token | Light Mode | Dark Mode | Purpose |
| --- | --- | --- | --- |
| `--moe-background` | `#f6f7f9` | `#0c0d12` | Page canvas |
| `--moe-surface` | `#ffffff` | `#14151c` | Cards, panels, topbar base, framed posters |
| `--moe-surface-raised` | `#f1f2f5` | `#1b1d26` | Recessed tiles, hover rows, input groups, skeleton base |
| `--moe-inset` | `#e6e8ef` | `#242734` | Deep inset wells and tracks |
| `--moe-foreground` | `#14161a` | `#f3f4f6` | Primary text |
| `--moe-muted` | `#5b6170` | `#989dad` | Secondary metadata and timestamps |
| `--moe-line` | `#e4e6ec` | `#272936` | Subtle hairline borders and dividers |
| `--moe-line-strong` | `#cfd3de` | `#373b4d` | Interactive control borders and active hover outlines |

When consumers supply `neutralSeed` to `createMoeTheme()`, neutral roles derive from that seed via Material Color Utilities `SchemeTonalSpot`.

## 3. Accent & Low-Chroma Soft Containers

`@moetopia/ui` preserves full HCT dynamic theming via `createMoeTheme({ seed, secondarySeed, neutralSeed, semanticSeeds, overrides })`:

- **Surgical Accent Usage**: Reserve solid `--moe-primary` / semantic solids for primary CTAs, active navigation indicators, today badges, featured poster rings, progress rings/bars, and focus rings.
- **Low-Chroma Soft Surfaces**: Soft containers (`--moe-accent`, `--moe-*-soft`) clamp HCT chroma to `<= 22` (light tone `93` / ink tone `24`; dark tone `19` / ink tone `86`) so vivid seeds like `#39c5bb` or `#f46685` stay calm, never neon, and always achieve `>= 4.5:1` foreground contrast.
- **Recommended Seeds**: `#39c5bb` (cyan-mint), `#24796f` (default package static CSS deep mint), `#f46685` (sakura pink), `#3b82f6` (archive blue).
- **Opt-In Dot-Matrix Pattern**: Pass `pattern="dots"` on `<MoeProvider>` (or set `data-pattern="dots"` on a container) to enable the subtle `1px` `20px × 20px` AniBT-style grid texture.

## 4. Geometry, Density & Typography

- **Radii** (scaled by `--moe-radius-scale`):
  - Controls (buttons, inputs, tabs, menus): `8px` (`--moe-radius-control`)
  - Panels & cards: `14px` (`--moe-radius-panel`)
  - Framed poster cards: `12px`; borderless cover images: `10px`
  - Filter pills, status badges, corner time badges, favorite icons: `999px`
- **Density**:
  - `comfortable` (default): `sm/md/lg` controls `32 / 36 / 44px`, row height `36px`, panel padding `20px`, stack gap `16px`.
  - `compact`: `sm/md/lg` controls `28 / 30 / 36px`, row height `30px`, panel padding `14px`, stack gap `12px`.
  - `pointer: coarse`: interactive controls, rows, and tabs enforce a `44px` minimum touch target.
- **Typography**:
  - Stack: `'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, sans-serif` (no remote font requests).
  - Always use `font-variant-numeric: tabular-nums` for dates, ratings, counters, schedules, pagination, and prices.
  - Use natural, direct Chinese UI copy for domain labels (`发售日历`, `今日更新`, `最新收录`, `每日签到`, `共 5,556 部`).

## 5. Motion & Micro-Interactions

Defined in `src/styles/motion.css` and `src/styles/catalog.css`:

- Durations: `--moe-motion-fast: 140ms`, `--moe-motion-normal: 220ms`, `--moe-motion-slow: 300ms`, `--moe-motion-skeleton: 1400ms`.
- Curves: `--moe-ease-out: cubic-bezier(.16, 1, .3, 1)` and `--moe-ease-spring: cubic-bezier(.22, 1, .36, 1)`.
- Standard feedback:
  - Buttons use translucent `::after` hover/active overlays (`0.07` / `0.12`) and subtle press scale (`0.98`) instead of `filter: brightness(...)`.
  - Framed poster cards lift slightly (`translateY(-2px)`) with border strengthening; unblurred cover artwork gently zooms (`scale(1.03)`).
  - Disclosure chevrons (`Select`, `Tree`, `Accordion`) rotate smoothly with `--moe-ease-spring`.
  - Dialogs and Lightbox use blurred dark backdrops (`backdrop-filter: blur(8px)`) with crisp fade/scale entrances.
  - Skeleton placeholders and loading images use a soft directional shimmer (`moe-image-shimmer`).
- **Reduced Motion**: Every animation, transform hover, and transition must turn off cleanly under `@media (prefers-reduced-motion: reduce)`.

## 6. Signature Component Patterns

- **Flush Topbar (`MoeNavbar`)**: `56px` min height, translucent surface with `backdrop-filter: blur(12px)`, `1px` bottom hairline, pill active nav items.
- **Cards (`MoeCard`)**: Clean spacing between header and body **without** a default horizontal header divider line. Reserve bottom border lines for footers only.
- **Poster Cards (`MoePosterCard`)**:
  - `variant="framed"` (default): `1px` hairline border, `12px` radius, `3:4` cover, top-left badge/tag pills, top-right circular favorite button, bottom gradient stats overlay + `#bottom-right` slot (e.g. subscribe icon), compact 2-line title, muted subtitle, and rating/meta/time row. Supports `featured` accent ring and `blurred` click-to-reveal spoiler mask.
  - `variant="borderless"`: Date + weekday header directly above a `10px`-rounded cover and plain title/subtitle on the canvas (ideal for calendar strips).
- **Schedule Strip (`MoeScheduleStrip`)**: 7-day selector with floating `今天` pill + slim timeline bar (`现在` clock, dotted track with labels placed **below** nodes to prevent collisions, `#next-up` slot).
- **Check-in Card (`MoeCheckinCard`)**: Matte `14px` card with 7 recessed `--moe-surface-raised` day tiles, accent-tinted today tile, and `#action` slot.

## 7. Anti-Patterns (Avoid These)

- **No decorative English uppercase eyebrows** above Chinese titles (e.g., `CURATED SHELF`, `MOETOPIA · COMPONENT LIBRARY`, `EDITION`).
- **No blurry pastel corner glow blobs** behind neutral matte pages.
- **No neon/high-chroma soft containers** on banners, chips, callouts, or tags that overpower cover artwork.
- **No heavy enterprise card boxes** with `1px` full inner header dividers on every small info block.
- **No raw ASCII disclosure glyphs** (`>`, `v`) in interactive trees or menus; use inline SVG icons with rotation transitions.
- **No overlapping overlay captions** on `3:4` covers; keep bottom scrim stats and card body metadata visually separated.
