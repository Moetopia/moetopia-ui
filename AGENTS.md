# AGENTS.md

## Project Overview

`@moetopia/ui` is the sole source-of-truth shared UI component library for Moetopia (derived from AIO commit `c9b5f7f7eb92149fc382ddd121c1ed52149627e0` `packages/ui`, preserving existing brand assets and stories). Built with Vue 3, TypeScript, Reka UI, Tailwind CSS v4, and Storybook, it delivers a cohesive ACG platform aesthetic (books, manga, illustrations, schedules, and community tools) backed by deterministic HCT dynamic theming.

Out of scope (do not introduce): Nuxt dependencies, authentication/session state, business API calls, implicit `localStorage`/cookie persistence, or consumer-specific routing logic. All reusable visuals and interactions belong in this repository.

Distribution rule: while a remote Git repository is unavailable, consumers install a tarball generated from a pinned source commit and record both source commit and package SHA-256 in `vendor/ui-source.json`. Never hand-edit tarballs or copy component files into business repositories.

## Repository Structure

```text
moetopia-ui/
├── .storybook/             # Storybook config & theme/density/pattern/seed toolbars
├── docs/
│   ├── DESIGN-SYSTEM.md    # Authoritative visual design & motion guide
│   ├── catalog-components.md
│   ├── component-reference.md
│   ├── reka-primitives.json
│   └── theme.md            # Dynamic HCT theme API & SSR notes
├── scripts/
│   ├── audit-ui-coverage.mjs
│   ├── expanded-browser-check.mjs
│   ├── generate-primitives.mjs
│   ├── package-smoke.mjs
│   ├── theme-generate.mjs
│   └── ui-browser-check.mjs
├── src/
│   ├── assets/             # Preserved mascot and scene illustrations
│   ├── components/         # Public Moe* Vue components & *.stories.ts
│   ├── primitives/         # Generated Reka UI styled primitive wrappers
│   ├── story-fixtures/     # Shared Storybook sample data & showcases
│   ├── styles/             # Internal CSS layers (tokens, motion, catalog, theme-default)
│   ├── index.ts            # Main library entry (keep side-effect free)
│   ├── styles.css          # Public CSS entry (@moetopia/ui/styles.css)
│   ├── theme.ts            # Pure HCT theme generator (@moetopia/ui/theme)
│   ├── theme-context.ts    # Theme/density/pattern injection helpers
│   ├── overlay-branches.ts # DismissableLayer branch guard helper
│   ├── foundations.ts      # Layout & typography primitives
│   └── types.ts            # Shared exported TypeScript types
├── tests/
│   ├── fixtures/           # Tree-shaking smoke entry
│   ├── currency.test.mjs
│   └── theme.test.mjs
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── AGENTS.md
```

## Engineering Principles & Code Standards

### Think Before Coding
- Before writing code, evaluate whether the design is the simplest, cleanest, and most optimal solution for the actual problem.
- Prefer clarity and directness over cleverness or premature abstraction. Do not introduce wrappers, generics, or indirection layers unless there are multiple concrete callers or a clear testing boundary.

### No Redundant or Defensive Fallback Code
- Write only what is required. Do not add speculative fallback paths, silent default-swallowing chains, unused compatibility shims, or "just in case" recovery branches.
- Fail fast and explicitly (for example, `createMoeTheme` throws on invalid seeds or unknown override keys rather than silently falling back).
- Keep components and helpers small, cohesive, and single-purpose. Avoid duplicating styles, dead exports, or unused props.

### Minimal Comments
- Do not write comments unless strictly necessary. Code, naming, and types must be self-explanatory.
- Never write comments that restate what the code does, nor boilerplate doc comments on internal helpers.
- Only add a brief English comment when explaining a non-obvious **why** or an external constraint/invariant.

### Vue, TypeScript & CSS Conventions
- Read and follow `docs/DESIGN-SYSTEM.md` for all visual, layout, color, typography, and motion changes.
- All colors and theme roles are defined via `src/theme.ts` / `src/styles/theme-default.css` and consumed as `--moe-*` variables in `src/styles.css` and `src/styles/*.css`. Never hardcode colors inside ordinary UI components.
- Whenever `src/theme.ts` changes, regenerate static defaults with `pnpm theme:generate` and verify contrast with `pnpm test:theme`.
- Keep `src/index.ts` tree-shakeable and side-effect free; verify with `pnpm test:package`.
- Preserve `pointer: coarse` `44px` minimum touch targets and disable animations/transforms under `@media (prefers-reduced-motion: reduce)`.
- Keep Storybook stories (`*.stories.ts`) synchronized with every component addition or API change.
- Run commands compatible with Windows PowerShell 5.1 when automating locally (avoid bash-only syntax like `&&`).
- Prefer FastCtx when reading or editing local files if available in the environment.

## Validation

Before committing any change, run the relevant checks:
- `pnpm typecheck`
- `pnpm test:currency`
- `pnpm test:theme`
- `pnpm audit:coverage`
- `pnpm test:package`
- `pnpm build-storybook`
- `pnpm test:browser` (when styles, theme, media, navigation, or core controls change)
- `pnpm test:expanded` (when `Library/Complete`, primitives, or `ExpandedShowcase` change)

## Commits

After adding or changing functionality, run the relevant validation and create a Git commit.
- Write commit subjects and bodies in English.
- Use exactly `type (scope): summary` (for example, `feat (ui): add poster card and schedule strip components`).
- Group commits by complete functionality.
- Review staged changes before committing and include only task-related source, stories, scripts, tests, and documentation.
- Do not commit `artifacts/`, `storybook-static/`, `node_modules/`, `*.tgz`, or unrelated lock-file rewrites.
- Do not push or publish unless explicitly requested.
