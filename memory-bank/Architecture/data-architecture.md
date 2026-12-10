# Data architecture

**Status: Partly implemented.** All 104 tables are structurally staged. The local analytical publisher now emits 124,755 UP-only observations across 104 content-addressed table partitions, with schema, coverage, provenance and reproducibility checks. It omits 274 bindings and labels inferred units honestly. This is not complete semantic certification. See [current status](../PRD.md#implementation-status-and-verification) and [publication evidence](../../data/reports/dashboard-publication.json).

## Current publication mechanism

[build_dashboard_data.py](../../pipeline/build_dashboard_data.py) reuses the source guard, staged table loader, canonical roster, coverage generator and Ajv schema validator. The manifest whitelists immutable hashed filenames; server loaders verify file hashes before projecting selected observations into client components. The manifest is replaced atomically only after two byte-identical extractions. `npm run build` first checks the generated files for drift. Original workbook bytes and markers are never rewritten.

Partitioning is currently by source table, with explicit domain, grain and period inside the contract. This is a documented deviation from the original directory hierarchy, not completion of DATA-007.2. Per-file actual byte sizes are recorded in [current status and verification policy](../PRD.md#implementation-status-and-verification); no unmeasured threshold is imposed. Full workbook/staging payloads and boundary candidates are not public assets.

Shared definitions: [TRD](../TRD.md), [PRD](../PRD.md). JSON layout and partitioning: [json-database-design](json-database-design.md).

## Principles

- Source workbooks are immutable inputs; SHA-256 must match before and after each run (NFR-012, AC-007).
- Source metadata and the indicator registry are kept separate from analytical observations.
- Table-specific header paths; no global forward-fill of merged headers (DEC-011).
- Marker tokens are preserved raw and never coerced to zero (DEC-012).
- Stable internal district IDs `dist-<slug>`; no official LGD or UDISE code joins (DEC-009, OQ-003).
- Data is static JSON produced at build time (DEC-008, FR-024).

## Existing catalogues

| File | Contents | Verified facts |
|---|---|---|
| [table-inventory.csv](../Data/table-inventory.csv) | One row per data table | 104 rows; source families: UDISE+ core 73 (WB-IN 37, WB-UP 36), CMS 5, District PGI 2, CAMS 2, Government education expenditure (percentage) 2, Education finance 7, PARAKH 13 |
| [indicator-registry.csv](../Data/indicator-registry.csv) | One row per source binding (`binding_key`) | 3,847 bindings; 2,142 unique `indicator_id` values; 3,749 resolved; 98 blocked; no unresolved duplicate paths |
| [district-aliases.csv](../Data/district-aliases.csv) | Canonical districts and approved PARAKH aliases | 81 rows: 75 canonical + 6 PARAKH aliases |
| [district-registry.json](../../src/data/generated/district-registry.json) | Generated canonical district IDs and Tab-1 labels | 75 unique internal IDs; no official code fields |
| [coverage-matrix.csv](../Data/coverage-matrix.csv) | Per-sheet coverage, periods, grain and limitations | Drives UI support decisions (FR-025) |
| [coverage-support.json](../../data/generated/coverage-support.json) | Source-guarded table-level state, district, history and filter metadata | 104 rows; does not certify binding-level eligibility or indicator dimension combinations |

Unique indicator count is taken from registry `indicator_id`, never assumed equal to table count (plan section 11).

### Registry value types

| Value type | Bindings |
|---|---:|
| count | 1,695 |
| percent | 1,834 |
| ratio/index | 86 |
| currency | 228 |
| categorical | 4 |

The source-hash-guarded audit resolved all 293 original unit flags (27 corrected counts, 38 verified percentages, 228 verified currency bindings). The 72 source header/value conflicts, 24 cross-workbook aggregate conflicts and two Tab-40a denominator gaps remain blocked (RISK-007; OQ-010 is resolved).

## Observation contract

Taken from plan section 7 and applied to every analytical observation:

| Field | Type | Rule |
|---|---|---|
| `indicator_id` | string | Stable ID from the registry |
| `geography_type` | enum | State or district (UP aggregate is not a district) |
| `geography_id` | string | `up` or `dist-<slug>` |
| `source_period` | string | Source-aware label; never relabelled (FR-023) |
| `estimate_status` | string | Source qualifier where present (e.g. RE/BE for finance) |
| `dimensions` | object | Only valid combinations for the indicator |
| `value` | number, string or null | PGI grades are strings |
| `value_status` | enum | `observed`, `unresolved_marker`, or `categorical_grade`; see the [schema](../../data/schemas/observation.schema.json) |
| `unit` | string | From registry; may carry a verification flag |
| `unit_status` | string | Verification status copied from the registry |
| `binding_key` | string | Links to the registry row and source sheet/cell |

`estimate_status` is a source qualifier or `null`; `provenance` also records workbook, sheet and cell. The [observation schema](../../data/schemas/observation.schema.json) has been checked against 500 source-backed staged samples (100 per value type). This validates structure, not the semantic correctness of those bindings.

Uniqueness is defined at the full observation grain, not at indicator or geography alone (see [json-database-design](json-database-design.md)).

## Marker policy

Tokens found in the sources: `-`, `NA`, `na`, `Not available`, `*` and blank cells (plan section 4.4).

- Preserved verbatim in `value`; provenance records the source cell.
- Never coerced to zero.
- Markers and blanks use `unresolved_marker`; no more specific missing-value interpretation is inferred.
- Genuine zero values and legitimate negatives (surplus or net teacher figures) are kept as numbers.
- GER above 100 is not rejected by a blanket rule.

## Known data risks that shape mappings

| Risk | Effect on architecture |
|---|---|
| RISK-004 | Lalitpur `Tab-15` has no "Other schools" block; the combination is recorded as absent, with no zero rows generated |
| RISK-005 | `Tab-10` contains India/state/UT rows despite its district title; never exposed as district data |
| RISK-006 | Original 96 duplicate-header bindings are resolved using source subheaders and adjacent year/estimate context; future unsupported repeats remain blocked |
| RISK-013, OQ-008 | State `Tab-45a` (14 formula cells) and `Tab-45c` (13) have formula expressions and cached values in the read-only audit; meaning and currency remain unresolved |
| RISK-003 | PARAKH assessment year 2024 differs from core 2025-26 |
| RISK-014 | Mixed families and periods must not be compared directly |
| RISK-015 | PGI grades are categorical; no numeric ranking |
| RISK-008 | Exact district sums are verified for 72 WB-UP Tab-4–6 count columns only; general additivity remains unestablished |
| OQ-007 | Semantics of Other/unspecified category rows are unresolved |
| OQ-009 | Meaning of the single Akanshi-1 PGI grade label is unresolved |

## Coverage

- The district workbook has 35 district-bearing tables and 12 without district observations.
- The 12 non-district tables must not be advertised as district indicators (plan section 11, source check 3).
- Lalitpur Tab-15 has 50 rows against 60 for Agra; the absent block is recorded, not filled.

## Precision and reconciliation

- Source precision and display precision are stored separately (plan section 7).
- Reconciliation tolerances by unit and precision are required (NFR-007) but **not yet defined**.
- Comparable UP totals across the two workbooks are checked only after matching period, management, definition and unit. Discrepancies are reported, not silently corrected (plan section 7).
- Percentages are never summed and rates are never averaged to create state figures.

## Pipeline status

| Step | Status |
|---|---|
| Workbook hash verification | Tab-1 pipeline verifies both WB-IN and WB-UP before and after processing; mismatch prevents output. |
| Read-only source loader | All 106 worksheets are streamed against the inventory with formula/cache pairs and merged-range metadata; unclassified sheets produce a failure report. |
| Registry and inventory catalogues | Done as CSV (documentation stage) |
| Coverage support flags | Generated from the coverage matrix for all 104 tables; table-level only |
| Tab-1 extraction to static JSON | Implemented and reconciled for 75 districts; partitioned into state and district school-profile 2025-26 files consumed by the current routes |
| Remaining source-table extraction to JSON | Planned |
| Unit and scale verification (293 bindings) | Planned, OQ-010 |
| Cross-workbook reconciliation implementation | Planned |

Reference: [current status and verification policy](../PRD.md#implementation-status-and-verification) sections 4.4, 7 and 11.
