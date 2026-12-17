# Dynamic theme

Import createMoeTheme from @moetopia/ui/theme. Pass the result as MoeProvider theme, with mode=light/dark/system and density=comfortable/compact. Existing locale and Moe component contracts remain available.

The default seed is #24796f. Optional secondarySeed, neutralSeed, semanticSeeds and overrides customize generation. Explicit role overrides accept six-digit hex colors and do not guarantee contrast. No storage is managed by the library.

Use pnpm theme:generate to refresh the default static CSS. Version 0.3.0 of Material Color Utilities is pinned because 0.4.0 fails direct Node ESM loading.

## Validation limits

Type checking, theme unit cases and Storybook build are automated. Visual acceptance, nested theme mode changes and browser accessibility regression remain pending. The current candidate picker is an initial export inventory: detailed per-component use cases and semantic equivalence classifications remain to be completed.
