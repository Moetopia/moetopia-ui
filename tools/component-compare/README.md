# Actual component comparison

Run `pnpm build:compare` from the repository root. Hina source is read from `D:/misaka10843/Downloads/ui-main`; it is not copied into the production UI library. The generated preview HTML files are intentionally shipped alongside docs/component-picker.html so file:// previews work without a development server. All Hina-only dependencies are development dependencies.

Moe previews execute existing Storybook render functions. Hina previews execute official English documentation demos; component contents are not necessarily identical. Family subcomponents reuse a clearly labeled parent demonstration. The viewer does not claim behavioral parity.

## Smoke verification

Edge loaded all 210 Hina entries and 100 Moetopia matching/family entries with no page exceptions or handled render failures. This is a rendering smoke check, not exhaustive interaction or accessibility acceptance.
