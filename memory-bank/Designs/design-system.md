# Design system

**Status:** Partly implemented. Tailwind CSS and shadcn base-nova CSS variables are configured. Light-theme colors, current type-scale utilities, page spacing tokens, a level-1 surface, focus tokens and a reduced-motion override are implemented. Reduced-motion browser verification, broader component states and responsive visual verification remain open.

## Scope

Shared visual rules for the UP Education Department - School Education Analytics Dashboard (UDISE+). The scope is Uttar Pradesh and its districts only ([DEC-003](../DECISIONS.md)), in English first ([DEC-002](../DECISIONS.md)).

Owning documents:

| Concern | Document |
|---|---|
| Colour values and contrast requirements | [colour-palette.md](colour-palette.md) |
| Type scale and font status | [typography.md](typography.md) |
| Surface treatment | [claymorphism-guidelines.md](claymorphism-guidelines.md) |
| Component states, keyboard and focus rules | [component-guidelines.md](component-guidelines.md) |
| Breakpoints and test widths | [responsive-design.md](responsive-design.md) |
| Navigation structure | [navigation.md](navigation.md) |
| Page layouts | [dashboard-home.md](dashboard-home.md), [state-factsheet.md](state-factsheet.md), [district-factsheet.md](district-factsheet.md) |
| A4 landscape exports | [report-layouts.md](report-layouts.md) |

## Principles

Phase Three adds deterministic soft-filled panels, heading/action icons, binding-derived public source names and top-right period pills with reserved header space. These presentation rules apply to scrolling Home and retained analytics/district/comparison routes; legal citations and PDF templates keep their own contracts. Owner manual review remains pending (DEC-025).

1. **Data first.** Numbers, tables and source labels carry the content. Decoration stays secondary.
2. **Restrained surfaces.** Claymorphism is a surface treatment only ([DEC-015](../DECISIONS.md)). It never reduces contrast, focus visibility, semantic control or chart clarity.
3. **Honest status.** Supported, unsupported, no-data, source-marker and planned states look and read different ([FR-021](../PRD.md), [FR-022](../PRD.md), [NFR-016](../ACCEPTANCE_CRITERIA.md)).
4. **No colour-only meaning** ([NFR-004](../PRD.md)). Every status, grade or series also has text, an icon, a pattern or a shape.
5. **Accessible by default.** WCAG 2.2 AA is the intended target ([NFR-001](../PRD.md)). Keyboard operation ([NFR-002](../PRD.md)) and reduced motion ([NFR-003](../PRD.md)) are required.
6. **One data view-model.** Screen, CSV and PDF outputs use the same prepared data, so design decisions for tables and series apply to reports as well ([report-layouts.md](report-layouts.md)).

## Token architecture

- Three tiers: primitive (for example `blue-700`), semantic (for example `color-action-primary`), component (for example `button-primary-bg`). Components consume semantic and component tokens only.
- Current mechanism: semantic CSS custom properties in `src/app/globals.css`, consumed by Tailwind CSS and shadcn/ui ([DEC-007](../DECISIONS.md)). The current light-theme pair audit is recorded in [accessibility-color-contrast.json](../../data/reports/accessibility-color-contrast.json).
- Reduced-motion CSS is implemented; browser verification and remaining component states remain open.
- Forced-colors (Windows high-contrast) mode must keep borders, focus indicators and state text visible. A shadow or tint must never be the only boundary.

## Spacing, radius and size (proposed)

- Spacing: 4 px base scale (4, 8, 12, 16, 24, 32, 48).
- Radius: 16 px for panels and cards, 8 px for controls, 0 for table cells and chart frames.
- Minimum pointer target: 24 x 24 CSS px (WCAG 2.2 criterion 2.5.8, AA). A 44 px target is proposed for primary actions.
- Maximum prose width: about 75 characters.

## Iconography

- Lucide icons ([DEC-007](../DECISIONS.md)).
- Every status icon has a visible text label. Decorative icons use `aria-hidden="true"`.

## Content and language

- All UI text is English in this phase ([NFR-014](../PRD.md)). Hindi is deferred.
- Strings should be kept in one message catalogue so Hindi can be added later. The catalogue mechanism is not decided.
- Number formatting is a display concern. Display precision is separate from raw source values, and raw values are never overwritten ([TRD](../TRD.md)). Formatting rules belong in [data-processing.md](../Modules/data-processing.md).

## Governance

- A new token or component needs an entry in [component-guidelines.md](component-guidelines.md) and a check in [current status and verification policy](../PROJECT_STATUS.md) and [current status and verification policy](../PROJECT_STATUS.md).
- Open design dependencies: no district GeoJSON ([RISK-001](../RISKS_AND_ISSUES.md)), no PDF spike result ([OQ-005](../OPEN_QUESTIONS.md)), and incomplete contrast coverage for the unimplemented map and remaining component states.

## Verification (planned)

- Contrast audit of every semantic token pair against the rules in [colour-palette.md](colour-palette.md).
- Automated accessibility scan with zero serious or critical findings on required flows, plus manual keyboard checks ([PRD](../PRD.md) quality gates).
- Visual review at each width in [responsive-design.md](responsive-design.md).
