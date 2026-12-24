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

## Workbook file-level caveats

- Formula cells: 27 cached formula cells in WB-IN (14 in `Tab-45a`, 13 in `Tab-45c`). WB-UP has no formula cells. See [data-validation.md](data-validation.md) (RISK-013).
- No Excel error cells were found in the initial package scan.
- Four WB-IN index titles differ from the worksheet titles: `Tab-10a`, `Tab-37`, `Tab-40a`, `Tab-44`. Both titles are preserved; see [workbook-inventory.md](workbook-inventory.md).
- Python access uses the launcher `py -3.11` (3.11.9, openpyxl 3.1.5). The root `python` command resolves to a Windows Store alias on this machine (RISK-011).
