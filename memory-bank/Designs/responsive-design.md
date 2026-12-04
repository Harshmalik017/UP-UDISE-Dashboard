# Responsive design

**Status:** Responsive styles are implemented locally; owner manual review pending. Widths below remain acceptance targets, not verified outcomes. Phase Three adds no UI tests.

## Breakpoints (PROPOSED, CSS px, min-width)

These match the Tailwind CSS defaults, which are a proposal and not yet confirmed for this project.

| Name | Min width | Layout intent |
|---|---|---|
| Base | 0 | Single column, stacked panels |
| sm | 640 | Two-column KPI grid |
| md | 768 | Filters in a panel, two-column factsheet sections |
| lg | 1024 | Horizontal top navigation, two to three column grid |
| xl | 1280 | Full-width content without sidebar reservation |
| 2xl | 1536 | Content capped at 1440 px |

## Test widths (NFR-005, PROPOSED)

Required layouts are verified at these widths (CSS px):

**320, 375, 768, 1024, 1280, 1440**

In addition:

- **320 px reflow** (WCAG 1.4.10): no two-dimensional scrolling for text content. Only data tables and charts may scroll, inside labelled regions.
- **200% zoom** at 1280 px: no loss of content or function (WCAG 1.4.4).

The browser matrix and the exact test procedure are defined in [current status and verification policy](../PROJECT_STATUS.md).

## Layout rules by width

| Width | Navigation | KPIs | Charts | Tables |
|---|---|---|---|---|
| 320 to 639 | Menu button, disclosure panel | One per row | Full width, 240 to 280 px high | Horizontal scroll in labelled region |
| 640 to 1023 | Menu button | Two per row | Full width | Horizontal scroll if needed |
| 1024 to 1279 | Top navigation | Three per row | Two per row | Full width, scroll only for wide tables |
| 1280 and above | Top navigation | Four per row | Two or three per row | Full width |

## General rules

- No horizontal page scroll at any width. Designated data regions may scroll.
- Content is not clipped or overlapped at any width, including 200% zoom.
- Sticky header and footer elements must not hide focused content (WCAG 2.4.11).
- Touch targets at least 24 x 24 CSS px ([component-guidelines.md](component-guidelines.md)).
- Orientation is not locked (WCAG 1.3.4).
- Map: SVG scales to the full card width with no fixed height cap. District paths remain keyboard-focusable links with text labels and focus/hover values. DEC-027 removes map dropdowns, legend and value list at every width; owner manual small-screen review remains pending ([district-map.md](../Modules/district-map.md)).
- Filters collapse into a panel below 768 px with a count of active filters on the toggle.

## Page-specific notes

- Home keeps Overview, district map and State content in the same scrolling order at all widths. No hidden map preview, separate map page or section-switching controls. Header navigation becomes a labelled mobile dialog; topic buttons wrap.
- State and district highlight cards override the baseline KPI grid under DEC-028: one column below 480 px, two from 480 px and four from 1200 px. Period pills share a wrapping heading/icon row; headings, actions and values scale/wrap.
- Indicator topic cards and all-breakdown analytics charts use one column below 768 px, two from 768 px and three from 1200 px. Topic details open in a modal constrained to the viewport, with a labelled close action and scrolling tables.
- Factsheets: sections stack in the order of [state-factsheet.md](state-factsheet.md) and [district-factsheet.md](district-factsheet.md). The availability summary sits near the top at every width.
- Comparison: side-by-side columns become stacked blocks below 768 px, with each block labelled by geography.

## Exports are not responsive

PDF reports use a fixed A4 landscape grid ([report-layouts.md](report-layouts.md)). Screen layouts are not reproduced one-to-one in PDF.

## Verification (planned)

- Each required page at each test width: no unintended overflow, no overlap, no clipped text.
- Keyboard and focus check at 320 px and 1440 px.
- Automated accessibility scan at 320 px and 1440 px on required flows.
- Results are recorded as evidence, not assumed. No pass is claimed in this document.
