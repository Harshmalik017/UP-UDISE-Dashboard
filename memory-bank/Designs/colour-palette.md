# Colour palette

Phase Three surface update: panels use a neutral blue tint; stable topic attributes apply teal, lavender, amber or blue fills, with a rose metadata variant. Exact values are in [globals.css](../../src/app/globals.css). Period pills use navy/on-navy text; grades retain text and the map scale is unchanged. Earlier contrast evidence does not certify the new fills; owner manual review remains pending.

**Status:** Partly implemented. The current light-theme token values are in [globals.css](../../src/app/globals.css) and checked by [accessibility-color-contrast.json](../../data/reports/accessibility-color-contrast.json). Map ramp values remain proposed and unverified.

## Contrast-check requirement (NFR-001, WCAG 2.2 AA)

Each token pair used in the UI must be checked before implementation sign-off:

| Use | Required minimum ratio | Source of requirement |
|---|---|---|
| Normal text (below 18 pt regular or 14 pt bold) | 4.5 : 1 | WCAG 1.4.3 |
| Large text (18 pt regular or 14 pt bold and larger) | 3 : 1 | WCAG 1.4.3 |
| Control boundaries, focus indicators, chart series and map fills needed to identify content | 3 : 1 against adjacent colours | WCAG 1.4.11 |

- Check every combination the component actually renders, including hover, disabled, selected and focus states.
- On claymorphism panels with a gradient, check the lightest and darkest background points.
- Record each result (ratio, pair, tool, date) in the accessibility evidence. Results are not claimed in this document.

## Surface and text tokens

| Token | Hex | Intended use | Pair to check |
|---|---|---|---|
| `color-canvas` | `#F4F7FB` | Page background | Text primary, text secondary |
| `color-surface` | `#FFFFFF` | Tables, cards, dialogs | Text primary, text secondary |
| `color-surface-tint-blue` | `#E8EFF8` | Blue claymorphism panel tint | Text primary |
| `color-surface-tint-teal` | `#DDF3F0` | Teal panel tint for data callouts | Text primary |
| `color-surface-navy` | `#14284B` | Header and primary navigation | `color-text-on-navy` |
| `color-text-primary` | `#0F1E33` | Body text, table values | `color-canvas`, `color-surface` |
| `color-text-secondary` | `#4A5A70` | Captions, source notes, units | `color-canvas`, `color-surface` |
| `color-text-on-navy` | `#FFFFFF` | Text on navy | `color-surface-navy` |
| `color-border-decorative` | `#D5DEEA` | Dividers and table rules only (not for control identification) | Not required (decorative) |
| `color-border-control` | `#6B7A90` | Input, select and button outlines | `color-surface` (3 : 1) |

## Action and focus tokens

| Token | Hex | Intended use | Pair to check |
|---|---|---|---|
| `color-action-primary` | `#1E4E8C` | Primary buttons, links, selected tab underline | White text; `color-surface` |
| `color-action-primary-hover` | `#163D6E` | Hover state of primary action | White text |
| `color-accent-teal` | `#0F766E` | Teal accents, secondary emphasis | `color-surface`, `color-canvas` |
| `color-focus-ring` | `#D26900` | Focus outline (2 px minimum, with offset) | `color-canvas`, `color-surface`, `color-surface-navy` (must pass on all three) |

The focus colour must remain visible against the navy header, so it is checked against that background as well.

## Status tokens (always paired with text and an icon)

| Token | Hex | Meaning | Non-colour cue required |
|---|---|---|---|
| `color-status-success` | `#166534` | Check passed, supported | Check icon and label |
| `color-status-warning` | `#92400E` | Caution, provisional or qualified value | Triangle icon and label |
| `color-status-error` | `#B91C1C` | Invalid input or failed download | Alert icon and label |
| `color-state-no-data` | `#475467` | Missing observation | Diagonal hatch pattern and "No data" text |
| `color-state-unsupported` | `#344054` | Section not supported for this geography | Dashed outline, icon and availability-summary entry |

## Chart and map tokens (chart colors implemented; map ramp proposed)

Categorical series (six, for lines and bars). Each series also has a distinct marker shape or dash pattern ([component-guidelines.md](component-guidelines.md)):

`#1E4E8C`, `#0F766E`, `#7C5CA8`, `#B45309`, `#4B6A8A`, `#2F7D32`

Sequential choropleth ramp (five steps, light to dark), used only for a numeric indicator with a unit-aware legend:

`#E6F4F1`, `#A7D9D0`, `#5FB3A7`, `#1F7F78`, `#0B3D5C`

Rules:

- The ramp must not be used for categorical data.
- Districts with no data use the no-data hatch, never the lightest ramp step.
- A choropleth is never drawn for a state-only indicator ([map architecture](../Architecture/map-architecture.md)).
- Each series and ramp step must be checked against its chart background (3 : 1 as a graphical object).

## Categorical PGI grades

PGI grades are categorical labels, not a numeric scale ([RISK-015](../RISKS_AND_ISSUES.md)). Grade colours, if used, come from the categorical series set and never from a red-to-green ramp, which would imply ranking. Grade text is always shown.

## No colour-only meaning (NFR-004)

- Every status, grade, series, map class and state is identifiable by text, shape, pattern or position.
- Links are underlined or otherwise distinguished from body text, not by colour alone.
- Chart values are available in the table equivalent.

## Print and PDF

- Report colours must remain legible in greyscale print. Each series keeps its pattern or marker.
- Claymorphism shadows are not used in PDF output ([claymorphism-guidelines.md](claymorphism-guidelines.md)).
- Final PDF colour behaviour is validated in the export spike ([OQ-005](../OPEN_QUESTIONS.md)).

## Dark mode

Not in scope for this phase. No dark palette is proposed.

## Verification

- `py -3.11 pipeline\validate_color_contrast.py` checks 38 text, action, focus, control, status and chart pairs from the live CSS tokens. The [report](../../data/reports/accessibility-color-contrast.json) records ratios and thresholds; all 38 pass.
- The focus token changed from the proposal `#B45309` (2.91:1 against navy) to `#D26900`; it passes the 3:1 graphical-object threshold against canvas, surface, both surface tints and navy.
- Map ramp contrast, forced-colors and responsive visual checks remain pending until map/components are implemented.
