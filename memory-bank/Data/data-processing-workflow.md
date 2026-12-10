# Data processing workflow

The complete build-time pipeline will turn the two source workbooks into static JSON, a GeoJSON-ready registry and reconciliation reports (FR-024, DEC-008). The read-only loader validates all 106 worksheets against the inventory, pairs formula expressions with cached values, records merged ranges and writes a source validation report. Structural parsers stage raw row grids and merge-aware header paths for all 104 data tables, preserving markers and source coordinates; the combined header audit checks repeated paths without merging them. A 75-district canonical registry is generated from verified WB-UP Tab-1 labels and checked against the canonical alias rows. A source-guarded coverage index now records table-level support flags for all 104 tables. These outputs are not validated analytical observations: the separate extraction pipeline that serves the application remains limited to Tab-1.

## Principles

- Source workbooks are read-only inputs and are never written to (NFR-012).
- The pipeline runs at build time only. There is no database, server or live ingestion (DEC-008).
- Python with openpyxl does the extraction. On this Windows machine the launcher is `py -3.11`; the root `python` command resolves to a Windows Store alias and must not be used (RISK-011).
- Output is static JSON; the browser never reads the raw workbooks.
- Any failed check stops the build and writes a failure report.

## Full pipeline design

The steps below describe the target full-workbook pipeline. Source hashing, all-sheet read-only loading/classification, raw structural parsing of all 104 tables, Tab-1 extraction/reconciliation and Tab-1 state/district partitioning, table-level coverage support flags, schema validation, and a source-guarded audit of the original unit flags are implemented. Semantic observation construction, binding-level support, broader reconciliation and remaining partition publication are still planned.

| Step | Purpose | Output | Failure behaviour |
|---|---|---|---|
| 1. Source hash check | Confirm both workbooks match the recorded SHA-256 (NFR-012) | Hash record | Implemented pre/post; stop on mismatch |
| 2. Workbook open (read-only) | Open each workbook with openpyxl in read-only formula and cached-value modes | Sheet list and streamed cells | Implemented; stop if a sheet is missing or unreadable |
| 3. Sheet classification | Match every sheet against the table inventory; retain the index sheet as an explicit class (AC-003) | Table inventory check | Implemented; an unclassified/missing sheet writes a failure report and stops |
| 4. Table-specific parsing | Read each registered body range; retain source row/cell coordinates and expand only explicitly merged header cells | Parsed grids | Raw structural parsing for all 104 tables; fail on stale core/supplementary extents or missing district roster entries |
| 5. Header-path construction | Build source-contextual header paths per table with no global forward-fill (DEC-011) | Binding keys (`WB-IN!Tab-1!B` form) | Resolve explicit subheader/year context; leave any remaining duplicate path unresolved (RISK-006) |
| 6. Marker handling | Keep marker tokens raw; never coerce to zero (DEC-012) | Observations with raw marker | Count and report all markers |
| 7. Alias joins | Map district names through explicit reviewed aliases (DEC-010) | Joined district records keyed `dist-<slug>` (DEC-009) | Fail on an unapproved, duplicate or wrong-target alias, or any unmapped district row |
| 8. Coverage derivation | Mirror source-verified table-level support, periods and filter metadata (FR-025) | Coverage matrix and [coverage-support.json](../../data/generated/coverage-support.json) | Implemented for all 104 tables; dimension combinations remain unverified and unlisted combinations are rejected |
| 9. JSON generation | Validate the observation contract and write static JSON for registry, indicators, districts and observations (FR-024) | [Observation schema](../../data/schemas/observation.schema.json), Tab-1 state/district partitions | Schema check passes for 100 source-backed samples of each value type; only the verified school-profile 2025-26 pair is partitioned |
| 10. Reconciliation | Run the validation rules in [data-validation.md](data-validation.md), including the UP cross-check and tolerances (NFR-007) | Reconciliation report | Fail on any out-of-tolerance value |
| 11. Failure and summary reports | Write a single report listing failures, warnings, counts and the omissions summary (FR-021) | Build report | Build fails if any blocking check fails |
| 12. Post-run hash check | Re-hash both workbooks after the run (AC-007) | Hash record | Fail the build on change |

## Inputs and outputs

- Inputs: the two workbooks; the catalogue CSVs ([table-inventory.csv](table-inventory.csv), [indicator-registry.csv](indicator-registry.csv), [coverage-matrix.csv](coverage-matrix.csv), [district-aliases.csv](district-aliases.csv)); the reviewed alias list.
- Outputs (Planned): static JSON for dashboard routes; a GeoJSON join report once a boundary source is approved (RISK-001, OQ-002); reconciliation and failure reports.
- Generated output stays in the build; no derived data is hand-edited.

## Limitations carried into the pipeline

- The source-guarded [unit audit](../../data/reports/indicator-unit-validation.json) verified the original unit flags and records 98 blocked bindings; source mapping and denominator omissions remain gated (RISK-007, DATA-004.2).
- District sums match the WB-UP aggregate for 72 Tab-4–6 digital-infrastructure count columns only. General additivity remains unestablished, and 24 WB-IN aggregate mismatches remain blocked (RISK-008).
- The read-only loader records formula expressions alongside their cached values for Tab-45a and Tab-45c. Cached values remain unverified and must not be presented as validated results (RISK-013, OQ-008).
- LGD and UDISE official codes are not joined; internal `dist-<slug>` IDs are used (DEC-009, OQ-003).

## Commands

The commands currently implemented are:

- `py -3.11 pipeline\source_loader.py`: read-only inventory/formula/cache/merge audit of all 106 worksheets; writes [source-load-validation.json](../../data/reports/source-load-validation.json) on success and a failure report for an unclassified sheet.
- `py -3.11 pipeline\core_table_parser.py`: raw structural parse of 73 UDISE+ core tables to [udise-core-tables.json](../../data/staging/udise-core-tables.json), with [core-table-parse-validation.json](../../data/reports/core-table-parse-validation.json). Non-UP source rows remain in local staging and are not served.
- `py -3.11 pipeline\parse_supplementary_tables.py`: raw parse of the other 31 tables to [supplementary-table-records.json](../../data/staging/supplementary-table-records.json); checks PGI/PARAKH district rosters and runs the combined repeated-header audit across all 104 tables.
- `py -3.11 pipeline\build_up_tab1.py`: generates only the Tab-1 dataset and reconciles 75 districts to the UP state row.
- `py -3.11 pipeline\build_district_registry.py`: after the Tab-1 build, generates [district-registry.json](../../src/data/generated/district-registry.json) from its verified column-B district labels; it rejects stale provenance, duplicate/colliding IDs, mismatch with the canonical alias rows, and aggregate geography. It checks both source hashes before and after.
- `py -3.11 pipeline\validate_tab15_coverage.py`: verifies the Tab-15 Lalitpur exception against source-hash-verified structural staging and records the unsupported combination without generating observations.
- `py -3.11 pipeline\build_coverage_support.py`: validates coverage-matrix parity with the table inventory, checks both workbook hashes before and after generation, and writes [coverage-support.json](../../data/generated/coverage-support.json). The flags describe table-level support only.
- `py -3.11 pipeline\validate_observation_schema.py`: checks 100 source-backed staged samples for each registry value type with Ajv and writes [observation-schema-validation.json](../../data/reports/observation-schema-validation.json). It does not publish observations.
- `py -3.11 pipeline\validate_indicator_units.py`: verifies source units, scales, denominators and scoped Tab-4–6 comparisons; writes [indicator-unit-validation.json](../../data/reports/indicator-unit-validation.json) with explicit blocked bindings.
- `py -3.11 pipeline\build_tab1_partitions.py`: splits the verified WB-UP Tab-1 result into state and 75-district partitions by domain, grain and period; it refuses stale source provenance or a non-canonical district roster.

The full table-extraction pipeline command and arguments remain undecided.

## Related documents

- [data-validation.md](data-validation.md) for the rules applied in step 10.
- [source-files.md](source-files.md) for the hashes checked in steps 1 and 12.
- [current status and verification policy](../PRD.md#implementation-status-and-verification) for how the pipeline is tested.
