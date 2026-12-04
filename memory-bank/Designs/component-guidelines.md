# Component guidelines

**Status:** Partly implemented. The app has a basic layout, navigation, footer, generated shadcn Button, semantic type utilities, visible focus treatments for links and buttons, and a global reduced-motion override. The full component APIs, required states and browser interaction verification below remain planned.

Each component must define these states where they apply: default, hover, focus-visible, active, disabled, loading, error, empty, no-data and unsupported.

**DEC-032 current override:** Home statistics use three responsive cards with aligned counts and wrapping headings; no Indicator topics card. Chart-copy buttons have black icons, transparent backgrounds and no borders (including hover), retaining focus indicators. Every dialog close button is white on red. Shared All Schools tables use blue header/body fills; State Government Schools uses green, with management text labels retained. Comparison shares these tables and opens Table with inline downloads. All PDF buttons are natively disabled with an associated visible design-pending reason; no PDF handler is attached. CSV remains available. Standalone district school-level/PGI/reference panels are removed, not topic dialogs or their data.

**Current override (DEC-026):** Heading actions are inline with responsive wrapping. Cards have no Source/definition actions. The overview's two charts have no equivalent table; analytics retain chart/table controls. Availability/omission/source-coverage disclosures are removed from screens; metadata and exports keep reasons. The map uses dropdowns and district-value links instead of a duplicate searchable list. Older availability/table prescriptions below apply only where retained; manual UI review belongs to the owner.

**Latest overrides (DEC-027/028):** The map has no dropdowns or value list; only its district links remain. Card headings/icons and period pills share a wrapping row. Four-column desktop factsheet highlights and three-column topic cards replace the earlier grids; topic details use the installed Base UI modal with labelled close, Escape/focus management and viewport-constrained scrolling. Analytics show all breakdowns in three-column desktop charts and tables; inline values omit Number, retain `%` and other units, and preserve raw missing markers. Compact Location sort controls remain, with plain location text and a final District-only factsheet Actions column. Source pills disclose published State/District/both availability with UDISE+ first. Only PDF/CSV downloads remain.

## Keyboard and focus rules (NFR-002)

**Current DEC-030 override:** Factsheet summary cards and the All available indicators heading are removed; topic-card headings have no value counts. Map heading/year are removed, not accessible district links or observation periods. Table values omit repeated source/status/cell/inferred-unit notes while preserving inline units, estimate qualifiers and missing markers; provenance remains in metadata/downloads. Analytics grid charts hide X-axis labels and UP title text, use State Government Schools wording, light-blue All schools and light-green State Government Schools bars. Overview chart surfaces also differ. Every chart card has an accessible icon-only copy action after its year, with PNG disclaimer/attribution and visible copy/error feedback. Nonempty Data notes use an information-triggered Base UI dialog before PDF, with no standalone/empty notes panel. These rules supersede conflicting historical prescriptions below.

- Every interactive element is reachable and operable by keyboard, in a logical order.
- Focus indicator: visible 2 px outline with a 2 px offset, using `color-focus-ring` ([colour-palette.md](colour-palette.md)). It is never removed with `outline: none` without a replacement.
- Focus is not obscured by sticky headers, dialogs or panels (WCAG 2.4.11).
- Skip link to main content on every page.
- Escape closes dialogs, popovers and tooltips.
- Keyboard traps occur only inside modal dialogs, and focus returns to the triggering control on close.
- Pointer target minimum 24 x 24 CSS px (WCAG 2.2 criterion 2.5.8, AA).

## Reduced motion (NFR-003)

- Respect `prefers-reduced-motion: reduce` globally.
- Chart entry animation is disabled (Recharts animation off). Map zoom and panel transitions are instant.
- No autoplay, parallax or moving content. Loading indicators use static text plus a progress label, not an animated-only cue.

## Buttons

Phase Three uses existing semantic links styled with `control icon-button` for navigation actions, and real buttons for downloads/state changes. Visible labels remain beside decorative Lucide icons. Prose/legal citations and breadcrumbs remain links rather than oversized controls.

- Variants: primary (one per view), secondary, ghost, icon-only (always with an accessible name).
- States: hover changes colour only; disabled uses `aria-disabled="true"` with the reason in visible text linked by `aria-describedby`, so the reason is discoverable.
- **Download PDF** (FR-018): label "Download PDF". While preparing, it shows "Preparing PDF..." in an `aria-live="polite"` status. On failure it shows an error message with a retry action. It never opens a print dialog. Export behaviour is described in [export-architecture.md](../Architecture/export-architecture.md).

## Tabs

Home has no tabs (DEC-025); all sections render continuously. These tab rules apply only to retained chart/table presentation controls.

- Follow the WAI-ARIA tabs pattern: `tablist`, `tab`, `tabpanel`; arrow keys move between tabs, Home and End go to the first and last tab.
- Selected tab shown by theme fill and bold text; inactive tabs are outlined; `aria-selected="true"` remains. Analytics opens Table by default and places PDF/CSV beside the tabs in a wrapping toolbar (DEC-029). Comparison retains its Chart default.
- Unsupported categories are not rendered as empty tabs. They are listed in the availability summary ([FR-021](../PRD.md), [DEC-006](../DECISIONS.md)).

## Dialogs

- `role="dialog"` with an accessible name; `alertdialog` for destructive or blocking confirmations.
- Initial focus on the heading or first control; focus trapped while open; focus returns to the trigger on close.
- Body scrolls inside the dialog at 200% zoom and 320 CSS px width.
- Dialogs are not used for PDF progress; use an inline status instead.

## Tables

- DEC-031: Indicator pages and topic dialogs reuse management-split hierarchical tables, with All Schools and State Government Schools separated where reported. A source-matching count and percentage occupy one cell (`count (percentage%)`); percentages without matching counts remain visible. Distinct periods, estimates, dimensions and source bindings are never combined. Other management records remain in a separate table, and missing splits are explicitly named. Dialogs have no Categories column. Source/year pills and topic-action pills have 1 px black borders.
- Native `<table>` with a caption or accessible name and `<th scope>` on headers. Under DEC-029, analytics removes the rounding caption and uses an accessible table name; periods and inline units remain in cells.
- Analytics breakdowns are hierarchical columns with common parent headings and source-column ordering. Distinct location/period/dimension/estimate rows are preserved; missing intersections say not reported. There is no Categories column or source checkbox. Source family, workbook, sheet, cell, status and unit/status accompany each value by default.
- Sortable headers are buttons inside `<th>` with `aria-sort`.
- Numeric cells right-aligned with tabular numerals; units in header or caption.
- Source markers appear as text with their explanation. Empty cells are never shown as zero.
- A scrollable table wrapper is focusable (`tabindex="0"`) and labelled, so keyboard users can scroll it.
- Sticky header row must not cover focused cells (WCAG 2.4.11).
- Empty result: row text "No data for this selection", not a blank table.

## Tooltips

- Shown on hover **and** keyboard focus; dismissible with Escape; stays open while hovered (WCAG 1.4.13).
- Role `tooltip`, linked by `aria-describedby`.
- Tooltips never contain the only copy of a value. Every chart has its table equivalent.
- No interactive content inside tooltips.

## Filters

- Each filter has a visible label. Selects and comboboxes follow platform keyboard conventions.
- Options are limited to registry-supported valid combinations ([FR-016](../PRD.md)). Dependent filters never silently reset to a misleading default.
- Invalid URL values produce a visible message stating what was ignored and what value is now applied.
- Active filters are listed as removable chips, each named "Remove filter: [name]".
- Result count changes are announced in an `aria-live="polite"` region.
- Source-aware period selector: each period shows its source family and reference period ([DEC-018](../DECISIONS.md)). No universal 2025-26 filter.
- Disabled district-only controls on state pages show the coverage reason ([FR-016](../PRD.md)).

## Map legend

- Legend is an HTML list, not an image, so it is readable by assistive technology and zoomable.
- Each class shows swatch plus numeric range or category text, with units.
- The no-data class uses the hatch pattern and the text "No data".
- The map's accessible equivalent is the district table ([district-map.md](../Modules/district-map.md)).

## Charts

- Every chart has a title, a caption with source family, reference period and unit, and an accessible name and description.
- Visible table equivalent beside or below each chart (or a toggle that shows it). The table holds the same values as the chart.
- Series are distinguished by marker shape or dash pattern as well as colour.
- Recharts charts are not used for PDF output directly; report charts are built from the shared series data ([export-architecture.md](../Architecture/export-architecture.md)).

## No-data state (FR-022)

- Text: "No data reported for [geography] in [source family], [reference period]."
- When the source gives a marker, show it with its plain meaning, for example "Source marker: '-' (not available)". Meanings are verified per source before display ([DEC-012](../DECISIONS.md)).
- Never show zero, a state value in a district cell, an estimate, or a value from another year.

## Unsupported state (FR-021, DEC-006)

- The section is not rendered. Its entry appears in the availability summary with: section name, reason, source family, reference period and coverage ID from [coverage-matrix.csv](../Data/coverage-matrix.csv).

## Availability summary (FR-021)

- Shown on every factsheet and on the dashboard home. Collapsed by default only if the count is visible in the heading (for example "Availability summary: 6 sections not shown").
- Each entry is a row: section, reason, source family, period, link to [methodology](../Modules/methodology.md).
- The summary is included in every PDF as the omitted-coverage note ([report-layouts.md](report-layouts.md)).

## Loading and error states

- Loading: skeleton blocks without shimmer when reduced motion is set, plus text "Loading [section]".
- Error: plain-language message, source of the error where safe, and a retry control. No raw stack traces.

## Verification (planned)

- Component checklist per state in [current status and verification policy](../PROJECT_STATUS.md).
- Keyboard-only walkthrough of each required flow, recorded as evidence.
- Automated accessibility scan on required flows ([TRD](../TRD.md) testing section).
