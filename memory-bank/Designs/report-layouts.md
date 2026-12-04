# Report layouts (A4 landscape)

**Status:** Planned. No PDF or CSV export exists. The PDF approach is a planned browser-side, lazily loaded `@react-pdf/renderer` path that has not been spiked ([DEC-004](../DECISIONS.md), [RISK-002](../RISKS_AND_ISSUES.md), [OQ-005](../OPEN_QUESTIONS.md)). Print or Save as PDF is not an acceptable substitute ([FR-018](../PRD.md)).

## Page and margins (PROPOSED)

- Size: A4 landscape, 297 x 210 mm (842 x 595 pt) ([NFR-008](../PRD.md)).
- Margins: 12 mm left and right, 14 mm top, 14 mm bottom (proposal, to verify in the spike).
- Header band: about 18 mm. Footer band: about 12 mm.
- Body text: at least 8.5 pt in tables, at least 8 pt for notes. See [typography.md](typography.md).

## Required on every page

| Element | Content |
|---|---|
| Header | Report title; geography (Uttar Pradesh or district canonical name); report type |
| Context line | Active filters (for example, "Period: 2025-26 (UDISE+ core); Management: all") |
| Source line | Source family and reference period for the content on that page |
| Footer left | Attribution line (see below) |
| Footer centre | Disclaimer text (see below) |
| Footer right | "Page X of Y" ([NFR-008](../PRD.md)) |
| Omitted-coverage note | When sections are not shown, a note on the page where they would appear, referring to the availability summary |
| Legend | For every colour, pattern or marker used on that page |

Disclaimer, exact text from the plan ([current status and verification policy](../PROJECT_STATUS.md)):

> This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department.

Attribution: the exact copyright line and developer-profile URL from the brief must be copied verbatim into the attribution text ([methodology.md](../Modules/methodology.md)). The brief text is not reproduced in this design document. The official UDISE+ portal link is also to be confirmed before use.

## Pagination rules

- Table rows do not split across pages.
- Table header row repeats on every continuation page; the title carries "(continued)".
- A chart stays with its caption and its table equivalent; if it does not fit, it moves to the next page with its table.
- Sections begin on a new page only when the remaining space is too small for the section heading and its first block.
- No chart is clipped. Chart sizes are set from the page body area.
- Long district or source names wrap within their column and are not truncated.

## Report 1: State factsheet

| Page | Content |
|---|---|
| 1 | Title band; source-period table; UP overview KPIs; availability summary (first part) |
| 2 onward | Supported categories table; state-only indicator sections; PGI and PARAKH sections; each with source line |
| Last | Coverage summary table; methodology notes; disclaimer |

## Report 2: District factsheet

| Page | Content |
|---|---|
| 1 | Title band with canonical district name and alias note if applicable; profile (aggregate school statistics); availability summary |
| 2 | Infrastructure, digital and teacher sections |
| 3 | Enrolment, progression and district teacher distribution sections |
| 4 | PGI categorical grades (history strip); PARAKH (assessment 2024) |
| 5 | UP comparison table (district and UP columns kept separate and labelled); omissions list |

Pages are a guide; the actual page count depends on content and is verified in the spike.

## Report 3: Comparison

- District vs district or district vs UP only ([DEC-014](../DECISIONS.md)).
- One table per indicator with a column per geography, each labelled with its geography and period.
- Blocked comparisons (incompatible units, definitions or periods) listed on a separate page with the reason.
- PGI grades compared as categorical text, never ranked numerically ([FR-017](../PRD.md)).

## Series and colour in PDF

- Series come from the same prepared data as the screen ([export-architecture.md](../Architecture/export-architecture.md)).
- Each series uses colour plus a marker or pattern, legible in greyscale ([colour-palette.md](colour-palette.md)).
- No CSS shadows, gradients or blur ([claymorphism-guidelines.md](claymorphism-guidelines.md)).

## File names (PROPOSED)

- State: `uttar-pradesh_state-factsheet_<period-label>.pdf`
- District: `district_<canonical-slug>_factsheet_<period-label>.pdf`

Non-ASCII text in names is transliterated to ASCII for file names; the report body keeps the canonical text.

## CSV companion (reference only)

CSV output is defined in [export-architecture.md](../Architecture/export-architecture.md). It is UTF-8, includes metadata and status columns, and mitigates spreadsheet formula injection ([FR-019](../PRD.md)).

## PDF validation (planned)

Checks to run in the export spike, with results recorded and not assumed:

- Page size and orientation on every page.
- Text extraction and selection.
- No chart or table clipping.
- Page numbers and totals correct.
- Large tables, multi-page factsheets and non-ASCII text.
- Filename output and download error handling.
- Clear behaviour on mobile and common browsers.

Pass criteria are set by [OQ-005](../OPEN_QUESTIONS.md) and tested under [current status and verification policy](../PROJECT_STATUS.md).
