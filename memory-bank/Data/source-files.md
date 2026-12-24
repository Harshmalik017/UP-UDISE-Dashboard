# Source files

This document records the two supplied source workbooks: identity, structure and the immutability rule. Counts are verified against the workbooks; the derived inventories are in [workbook-inventory.md](workbook-inventory.md) and the machine-readable catalogues in [table-inventory.csv](table-inventory.csv). The overall plan is in [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Workbook identity

| Code | File | Bytes | SHA-256 | Worksheets | Data tables | Index sheet |
|---|---|---:|---|---:|---:|---|
| WB-IN | `Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx` | 1,192,717 | `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F` | 58 | 57 | `Table Index` |
| WB-UP | `Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx` | 1,375,269 | `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722` | 48 | 47 | `Table Index` |
| **Total** | | **2,567,986** | | **106** | **104** | 2 index sheets |

Verification status: the owner requested relocating both workbooks from the project root directly into `memory-bank` on 2026-12-04. Both SHA-256 values matched before and after the move; filenames and bytes are unchanged.

The owner removed the workbooks from this workspace. The pipeline expects the
original files at these paths under `memory-bank`; restore unmodified copies
through an authorised channel before source-verified generation or local build.

## Worksheet structure

- **WB-IN (state and India workbook)**: 58 worksheets = 1 `Table Index` + 57 data tables. The data tables are base Tab-1 to Tab-47 plus nine supplementary sheets: `Tab-9a`, `Tab-10a`, `Tab-10b`, `Tab-40a`, `Tab-40b`, `Tab-40c`, `Tab-40d`, `Tab-45a`, `Tab-45b`, `Tab-45c`. That is 47 + 10 = 57.
- **WB-UP (Uttar Pradesh district workbook)**: 48 worksheets = 1 `Table Index` + 47 data tables (base Tab-1 to Tab-47 only).
- Each `Table Index` sheet has a `Table No.` and `Table title` column, with a "Go to table" link per row.
- Table counts are not unique indicator counts. Indicator counts are in [indicator-classification.md](indicator-classification.md).

## Immutability rule (NFR-012)

- The two workbooks are source evidence and must not be modified, re-saved, renamed or moved by any documentation or pipeline step. The owner-authorized one-time relocation is recorded in DEC-031; future processing uses these Memory Bank paths.
- Documentation work reads the workbooks read-only. The SHA-256 values above are the reference for checks before and after documentation and data generation.
- Status: both workbooks were re-hashed before and after the Tab-1 generation run on 2026-12-03 and matched these values. The current Tab-1 pipeline enforces pre/post checks for both inputs; the full pipeline must preserve this invariant (see [data-processing-workflow.md](data-processing-workflow.md)).
- Derived data (catalogues, JSON, reports) must be written to separate project files, never back into the workbooks.

## Redistribution and provenance

- Public redistribution rights for the workbooks are **not independently verified** (RISK-010, OQ-006). Public accessibility is not treated as a licence.
- The workbook footnotes name their budget and survey sources, but this document does not restate those sources as verified licence terms.
- Attribution wording and the UDISE+ portal link are handled in the methodology and README documents, not here.

## Additional map candidate (MAP-001.1, partial)

The unchanged NFHS geometry at [up-districts.source.geojson](../../data/boundaries/up-districts.source.geojson) is served only as derived SVG paths after hash/diagnostic/approval checks for illustrative local use under DEC-024. [Boundary evidence](./boundary-source.md) retains the source chain, both conflicting notices and unknown vintage/original CRS. This is not an official-boundary or public-release acceptance claim; no source workbook is offered for download.

## Additional equity-analysis source

The published equity snapshot uses the revised
`Uttar_Pradesh_District_Equity_Analysis_and_PAB_2025-26_2026-27_UNICEF_23.12.2026.xlsx`
(SHA-256 `FB3D1ABCBC0AD96B2AF892840B1A97BAE204C4C89A6BBC2CA0B15932E31F8A08`).
The read-only extractor verifies this hash before and after reading the
workbook outside the repository.

The superseded equity source,
`Uttar_Pradesh_District_Equity_Analysis_and_PAB_2025-26_2026-27_UNICEF_9th_Dec_2026.xlsx`
contains 36 worksheets and has SHA-256
`8BA5F1CC4B0EAEA55FE2B833008AB264CD0FC0FC8EACFA1C1001CA5FCA093A26`.
On 2026-12-17, the owner supplied its location outside the repository and
authorised the `Bottom10_Lists` view. Read-only extraction and a subsequent
`--check` both verified this hash before and after processing.
Neither workbook is copied into the project or offered for download.
The [coverage register](./equity-coverage.md) documents the 120 non-ST
source-list snapshot, source-matched cached district/UP values and their
distinction from verified primary observations.

### PAB finance publication

The owner's 24 December request authorises read-only extraction of all 11
`PAB_*` / `PAB26_*` worksheets and `Equity_PAB_Linkage` from the revised
23 December source above. [The extractor](../../pipeline/build_finance.py)
uses the existing source-integrity wrapper before and after reading. It
publishes [finance.json](../../src/data/generated/finance.json) separately;
it does not modify the source or regenerate the UDISE+ observations.

The publication retains all 6,791 populated cells across 486 nonempty rows:
raw values, source coordinates, number formats and original formulas with
cached results. Empty formula caches (including empty-string results) stay
unavailable, never zero. No new indicator or district IDs are created.
The [Finance page](../../src/app/finance/page.tsx) pairs the twelve original
summary figures in five metric cards, with expenditure and utilisation sharing
one card. It keeps both reporting periods and
spill-over bases explicit rather than calculating misleading year-on-year changes.
Each card opens its source-matched overview section in a dialog with separate
2025-26 and 2026-27 controls. The duplicate Budget overview choice is omitted
from the report explorer.
The publication retains all source tables and supplementary numeric values,
all 75 district allocation rows and rank workings, and all 16 equity/PAB
evidence chains; the page omits only printed-total and check-only diagnostics.
Compact period controls select 2026-27 or equity linkage. Report navigation stays visible beside report details
on wide screens and wraps on smaller screens. Changing periods
keeps the same report when its counterpart exists, otherwise opens the
period's first available report. Report rows use responsive labeled cards
instead of horizontally scrolling tables; long lists use expandable cards with
a short preview. District rank workings are separate and expandable; the
district allocation cards retain physical quantities and need indicators.
There is no search field or row/column-count text. The workbook provenance
and report source/definition accordions are removed at the owner's request;
their original contents remain in the publication and these source notes.
Source notes appear as yellow warning pills; standalone "Printed as Rs ...
crore" notes are omitted where the amounts are already shown in lakh.
Discrepancies and reconciliation notes use red warning-triangle alerts.
The 2025-26 overview's Rs 0.99 lakh
scheme-total discrepancy and Rs 11 lakh spill-over mismatch are called out near
the top of the page, and the 2026-27 key-issues report is highlighted in red.
Fresh non-recurring, fresh recurring and total fresh amounts are grouped
together; spill-over and the approved total including spill-over appear in
separate groups. Both overview periods group related performance and
spill-over fields inside cards without calculating new values. Contextual
icons and consistent education-level tints aid navigation, while source
notices use a full-width inline layout. Major-component dialogs group recurring,
non-recurring and total sets in separate measure tables and show remaining
figures separately. The expansion switch includes hidden records and indicates
mixed states without selecting either action. Supplementary figures and their
denominators are organized in cards; the unlabeled source figure remains
unlabeled. Comparison cards appear in a separate section above the explorer
and preserve both years and differing reporting bases. Fresh and recommended
groups use distinct tints and icons. Fresh-budget cards show year sub-cards;
recommended components use two tables without a separate Total card.
The sub-components report is accessed from the comparison area as a whole,
not filtered by major component, and retains both source sections. Its 2025-26
table shows only approved total, expenditure total and unspent; other fields
remain in the publication. Its 2026-27 table shows only the source's proposed
total and recommended total; other fields remain in the publication.
Sub-component rows with zero values across all three 2025-26 totals or both
2026-27 totals are highlighted in red; unavailable values do not count as zero.
Recommended components show the source's 2025-26 to 2026-27 percentage
change only when the source's prior-year basis matches the displayed amount;
unavailable values or mismatched bases are shown explicitly.
The comparison guidance notice is removed; the education-level group identifies
its fresh-approval basis outside the year cards.
Equity activity tables for both source years and the 2026-27 progress table
open from year buttons in two cards above the explorer. The 2025-26 button on
the progress card opens the separately labeled spill-over and surrender table;
the reports have different bases. A third, red card opens the 2026-27
key-issues table; no earlier-year report is implied. Info dialogs retain source
notes and supplementary values where available; these reports are omitted from
the explorer. Snapshot figures use separate period/date pills and retain source
qualifiers.
Printed-total and check-only columns/rows are hidden from the
page to avoid presenting diagnostics as approved figures. The source values,
notes, formulas and checks remain unchanged in the publication. Section
headings, derived numeric rows and numeric raw-value tooltips remain available.
The header period is a pill and its separate amount-unit subtitle is removed;
amount cards and report value labels retain their units.
Monetary values, physical quantities,
rupees per unit, percentages, percentage points and ratios keep their source
headings and formats. Source colour descriptions refer to Excel, not the UI.
The owner's presentation cleanup removes the separate introductory caveat
panel, technical worksheet names, column letters, source row numbers and
cell-address/formula tooltips. Embedded worksheet references use readable
report labels; numeric raw-value tooltips remain. Original coordinates,
formulas and names are preserved in the publication, not displayed on the page.
The refreshed navy header, responsive budget and report cards, highlighted
totals and labeled report values use existing palette tokens.
Calculated-value status is retained in numeric tooltips instead of extra
asterisks and explanatory paragraphs.

Reproduce or check with Python 3.11/openpyxl and the unchanged source outside
the repository; replace the placeholder with its authorised local location:

```powershell
py -3.11 pipeline\build_finance.py --source "<source-workbook-path>"
py -3.11 pipeline\build_finance.py --source "<source-workbook-path>" --check
py -3.11 -B -m unittest pipeline.test_finance
node --test pipeline\test_finance.mjs
```

These are secondary-source transcriptions and workbook-author calculations
and recommendations, not new verified UDISE+ observations or government
approvals. No primary PAB minutes have been independently reconciled. Preserve:

- The 2025-26 Rs 0.99 lakh printed-grand-total discrepancy and Rs 11 lakh
  difference between Section II and Annexure II spill-over.
- The 2026-27 financing rounding difference; distinguish spill-over before
  cancellations from actual spill-over afterwards.
- Different expenditure reporting dates and approval bases (fresh versus
  including spill-over), component rounding checks, and district allocation
  quantity reconciliation notes.
- Workbook inconsistencies between narrative claims and detailed tables.
  Notes are shown as supplied; checks and cached formulas stay in the
  publication, while display-only printed/check diagnostics are omitted from
  the page rather than silently reconciled.

District allocations are aggregate physical quantities, not district funding
amounts; no school names or UDISE school codes are published. Workbook-author
linkage recommendations are explicitly distinguished from approved activities.
Public redistribution and primary-source acceptance remain open under
[OQ-013](../PRD.md#oq-013-equity-attachment-revision-evidence-and-release-clearance).

## Workbook file-level caveats

- Formula cells: 27 cached formula cells in WB-IN (14 in `Tab-45a`, 13 in `Tab-45c`). WB-UP has no formula cells. See [data-validation.md](data-validation.md) (RISK-013).
- No Excel error cells were found in the initial package scan.
- Four WB-IN index titles differ from the worksheet titles: `Tab-10a`, `Tab-37`, `Tab-40a`, `Tab-44`. Both titles are preserved; see [workbook-inventory.md](workbook-inventory.md).
- Python access uses the launcher `py -3.11` (3.11.9, openpyxl 3.1.5). The root `python` command resolves to a Windows Store alias on this machine (RISK-011).
