# Typography

**Status:** Partly implemented. The current app loads Geist via `next/font/google`, with CSS system-font fallbacks. Semantic type-scale utilities are configured and used on current pages. Font licence review, responsive zoom checks and PDF typography remain open.

## Language

- English first ([DEC-002](../DECISIONS.md), [NFR-014](../PRD.md)). All type decisions below cover Latin script only.
- Hindi is deferred. When it is added, a Devanagari-capable font must be chosen and licensed. No such font is specified now.

## Font selection (status)

| Item | Status |
|---|---|
| Font files in project | None present |
| Web font selected | Geist via `next/font/google` |
| Font licence verified | Not recorded |
| CSS fallback stack | `Arial, Helvetica, sans-serif` |
| PDF font | Not decided. Built-in PDF fonts are limited, so a custom font requires a licensed file that is bundled and registered. Verify in the export spike ([OQ-005](../OPEN_QUESTIONS.md)) |

Geist is used by the current app. The CSS fallback stack remains available if the web font cannot load; rendering may vary by operating system.

## Type scale (CSS px)

| Role | Size | Line height | Weight | Notes |
|---|---|---|---|---|
| Page title (h1) | 28 | 1.2 | 700 | Implemented as `text-page-title` |
| Section heading (h2) | 22 | 1.25 | 600 | Implemented as `text-section-heading`; not yet used on current routes |
| Panel heading (h3) | 18 | 1.3 | 600 | Implemented as `text-panel-heading` |
| Body | 16 | 1.5 | 400 | Implemented as `text-body` |
| Table text | 14 | 1.4 | 400 | Implemented as `text-table`; numeric cells use tabular numerals |
| Caption, source, unit note | 14 | 1.4 | 400 | Implemented as `text-caption` |
| KPI value | 32 | 1.1 | 700 | Token defined; no KPI component yet |
| KPI label | 14 | 1.3 | 600 | Token defined; no KPI component yet |

Do not use text smaller than 14 px on screen for any information a user needs.

## Numerals

- Use tabular numerals (`font-variant-numeric: tabular-nums`) in tables, KPI values and axis labels so that columns align.
- Right-align numeric columns. Keep unit labels adjacent to values.
- Display precision follows the indicator definition and is separate from the raw source value. Raw values are not rounded in storage ([TRD](../TRD.md)).

## Source markers

- Source markers (for example `-`, `NA`, `Not available`, `*`) are displayed as text with a plain-language explanation, not as zero and not as a visual dash alone.
- Do not rely on italics, colour or a symbol alone to mark a marker.

## Accessibility

- Text resizes to 200% without loss of content or function (WCAG 1.4.4).
- Content reflows at a 320 CSS px viewport without two-dimensional scrolling, except for data tables ([responsive-design.md](responsive-design.md)).
- Sentence case for headings and labels. Avoid long all-caps text.
- Line length and spacing as set above; no justified text.

## PDF typography (to verify)

- Body and table text at least 8.5 pt, notes and footers at least 8 pt on A4 landscape ([report-layouts.md](report-layouts.md)).
- Text must be extractable and selectable. This is a planned PDF check, not a claimed result.
- Page numbers, source line and disclaimer use the footer style defined in [report-layouts.md](report-layouts.md).
