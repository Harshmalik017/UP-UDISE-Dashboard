# Claymorphism guidelines

**Status:** Partly implemented. A single blue-tinted level-1 panel style is used for the overview coverage callout. The broader panel inventory and visual checks remain planned.

## Definition

Claymorphism is a **surface treatment** for a small number of panels: soft rounded corners, a light inner highlight, and a soft outer shadow on a navy, blue or teal tinted surface. It does not change content, meaning or interaction ([DEC-015](../DECISIONS.md)).

Readability, focus indicators, semantic controls and chart clarity are governed by WCAG 2.2 AA ([NFR-001](../PRD.md)), not by the surface style.

## Where it is used

| Element | Treatment |
|---|---|
| KPI cards on the dashboard home | Clay level 1 |
| Factsheet section panels | Clay level 1 |
| Filter panel and availability summary panel | Clay level 1 |
| Dialogs | Clay level 2 (single panel, no nested clay) |
| Data tables, chart frames, map canvas, form inputs | Clay level 0 (flat, bordered) |
| Focus rings, error text, status text | Never clay-styled |

Restraint: at most one clay panel per visual group, and no clay panel inside another clay panel.

## Elevation levels

| Level | Background | Border | Shadow (proposal) |
|---|---|---|---|
| Clay 0 (flat) | `color-surface` | 1 px `color-border-decorative` | None |
| Clay 1 (panel) | `color-surface`, or a blue or teal tint at most two gradient stops | 1 px white at 80% opacity on top edge, 1 px `color-border-decorative` | `0 6px 16px rgba(20,40,75,0.10)` plus `0 1px 2px rgba(20,40,75,0.08)` |
| Clay 2 (dialog) | `color-surface` | 1 px `color-border-control` | `0 12px 24px rgba(20,40,75,0.16)` |

## Rules

1. **Contrast on every background point.** Text on a gradient must meet the ratios in [colour-palette.md](colour-palette.md) at the lightest and darkest point.
2. **Borders carry boundaries.** A shadow is never the only boundary of a control. Control outlines use `color-border-control` (3 : 1).
3. **No glass or blur behind text.** Backdrop blur is not used behind any text.
4. **Focus is drawn outside the surface.** The focus ring is a separate outline with offset and is never shadowed or hidden by a clay panel ([component-guidelines.md](component-guidelines.md)).
5. **Forced-colors mode.** Under `@media (forced-colors: active)`, shadows and gradients are removed and borders carry the structure.
6. **Reduced motion.** Non-essential animations and transitions are disabled when `prefers-reduced-motion: reduce` is set. Hover changes colour only ([NFR-003](../PRD.md)).
7. **Charts and maps stay flat.** No shadow inside charts, legends or map canvases. Shadows blur thin lines and small legend swatches.
8. **Reports are flat.** PDF renderers do not reproduce CSS shadows. Report panels are bordered boxes ([report-layouts.md](report-layouts.md)).
9. **Print-safe.** Clay tints must not be needed to read a table or legend in greyscale.

## Tints

- Blue panels: `color-surface-tint-blue` (`#E8EFF8`).
- Teal callouts: `color-surface-tint-teal` (`#DDF3F0`).
- Navy is reserved for the header and primary navigation, not for panels.

## Verification

- Contrast check of text and focus ring on each panel tint; the current contrast report includes both configured tints. No gradient surface is implemented.
- Visual review of clay panels at every width in [responsive-design.md](responsive-design.md).
- Manual checks with forced-colors and reduced-motion settings enabled, recorded in [current status and verification policy](../PROJECT_STATUS.md).
