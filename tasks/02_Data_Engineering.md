# 2 Data Engineering

Tasks in this sheet: 26. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 4, In Review 7, Done 15.

## Tasks

### DATA-001 - Build pipeline foundation

| Field | Value |
|---|---|
| Task_ID | DATA-001 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Build pipeline foundation |
| Description | Create the build-time Python and openpyxl pipeline foundation: source verification, read-only workbook loading and a failure-report writer. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-001.1;DATA-001.2 |
| Deliverable | scripts/data pipeline package (planned) |
| Acceptance_Criteria | Children DATA-001.1 and DATA-001.2 Done; pipeline refuses to run on hash mismatch. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-012 |
| Related_Document | memory-bank/Data/data-processing-workflow.md;memory-bank/Architecture/data-architecture.md |
| Owner | AI Agent |
| Notes | M1. Both source-integrity and read-only-loader children are Done; source hashes are guarded before and after processing. Full pipeline regressions pass. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 18.

### DATA-001.1 - Verify source paths and SHA-256 hashes

| Field | Value |
|---|---|
| Task_ID | DATA-001.1 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Verify source paths and SHA-256 hashes |
| Description | Verify both workbook paths and SHA-256 hashes before and after every pipeline run. |
| Priority | Critical |
| Status | Done |
| Dependencies | FOUND-000 |
| Deliverable | Hash verification step in pipeline |
| Acceptance_Criteria | Run stops with a clear error on any mismatch; hashes match PROJECT_DISCOVERY values before and after the run. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-012 |
| Related_Document | memory-bank/PROJECT_DISCOVERY.md;memory-bank/Data/source-files.md |
| Owner | AI Agent |
| Notes | M1. Completed 2026-12-03. Tab-1 pipeline validates both workbook hashes before and after processing and writes no output on integrity mismatch. Four focused unittest cases pass, including pre-run mismatch, missing source and source mutation during processing.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 19.

### DATA-001.2 - Read workbooks read-only with openpyxl

| Field | Value |
|---|---|
| Task_ID | DATA-001.2 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Read workbooks read-only with openpyxl |
| Description | Build a read-only openpyxl loader with formula-cache and merged-cell handling; fail fast on unclassified sheets. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-001.1 |
| Deliverable | Workbook loader module |
| Acceptance_Criteria | Loader reads all 106 worksheets; an unclassified sheet causes a failure report instead of silent skipping. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-012 |
| Related_Document | memory-bank/Data/data-processing-workflow.md;memory-bank/Architecture/data-architecture.md |
| Owner | AI Agent |
| Notes | M1. Verified: six focused tests pass; the real read-only scan classified all 106 sheets, recorded formula/cache and merge metadata, and wrote the validation report.)) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 20.

### DATA-002 - Write table-specific parsers

| Field | Value |
|---|---|
| Task_ID | DATA-002 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Write table-specific parsers |
| Description | Write table-specific parsers for all 104 data tables, including merged headers, repeated groups and supplementary blocks, with no global forward-fill. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-001.2;DATA-002.1;DATA-002.2;DATA-002.3 |
| Deliverable | Raw structural table parsers |
| Acceptance_Criteria | Children DATA-002.1 to DATA-002.3 Done; parsed row counts match table-inventory.csv. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;FR-025 |
| Related_Document | memory-bank/Data/table-inventory.csv;memory-bank/Data/data-processing-workflow.md;data/reports/core-table-parse-validation.json;data/reports/supplementary-table-parse-validation.json |
| Owner | AI Agent |
| Notes | M1. Complete for raw structural parsing of 104 tables only; semantics, units, periods, coverage and publication are not verified.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 21.

### DATA-002.1 - Parse UDISE+ core tables for both workbooks

| Field | Value |
|---|---|
| Task_ID | DATA-002.1 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Parse UDISE+ core tables for both workbooks |
| Description | Parse the 37 WB-IN and 36 WB-UP UDISE+ core tables using table-specific header paths (DEC-011); no global forward-fill of merged headers. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-001.2 |
| Deliverable | Parsed table records for 73 UDISE+ core tables |
| Acceptance_Criteria | Parsed rows match the populated ranges in table-inventory.csv for every core table; no header path is shared across tables without a check. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;FR-025 |
| Related_Document | memory-bank/Data/table-inventory.csv;data/reports/core-table-parse-validation.json;data/staging/udise-core-tables.json |
| Owner | AI Agent |
| Notes | M1. Verified: all 73 core tables staged with merge-aware, source-contextual headers and corrected WB-IN extents; no registered extent mismatches. Latest staging has 3,623 WB-IN and 7,177 WB-UP rows; 791 repeated header-path groups were audited. Raw staging is not published analytics.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 22.

### DATA-002.2 - Extract repeated and supplementary blocks

| Field | Value |
|---|---|
| Task_ID | DATA-002.2 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Extract repeated and supplementary blocks |
| Description | Extract repeated groups and supplementary blocks: Tab-40a to 40d and 45a to 45c in WB-IN, PGI Tab-35, and PARAKH Tab-41 to 44. |
| Priority | High |
| Status | Done |
| Dependencies | DATA-002.1 |
| Deliverable | Extractor for repeated and supplementary blocks |
| Acceptance_Criteria | Each supplementary block has a parsed record set; row and column counts match the inventory. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;FR-013;FR-014 |
| Related_Document | memory-bank/Data/table-inventory.csv;memory-bank/Data/indicator-classification.md;data/reports/supplementary-table-parse-validation.json;data/staging/supplementary-table-records.json |
| Owner | AI Agent |
| Notes | M1. Verified: all remaining 31 tables are raw-staged; source extents match inventory, six PGI/PARAKH tables match 75 districts, and all 27 formula cells have cached values. Thirteen focused tests pass. Staging is not published analytics.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 23.

### DATA-002.3 - Preserve marker tokens raw

| Field | Value |
|---|---|
| Task_ID | DATA-002.3 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Preserve marker tokens raw |
| Description | Preserve source marker tokens (-, NA, na, Not available, *, blank) as raw markers; never coerce them to zero. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-002.1 |
| Deliverable | Marker handling in parsers |
| Acceptance_Criteria | Test fixtures confirm every marker token keeps its raw value and status; no marker becomes 0. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-022 |
| Related_Document | memory-bank/Data/data-validation.md;data/reports/core-table-parse-validation.json;data/reports/supplementary-table-parse-validation.json |
| Owner | AI Agent |
| Notes | M1. Verified across both raw stages: marker strings have source_marker status; blanks remain blank; numeric zeros and negatives remain numeric. Full-stage counts: 1,589 markers, 66,091 blanks, 5,523 zeros, 2,016 negatives.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 24.

### DATA-003 - Build geography and alias joins

| Field | Value |
|---|---|
| Task_ID | DATA-003 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Build geography and alias joins |
| Description | Build the geography layer: 75 canonical districts with internal dist-<slug> IDs, the six reviewed PARAKH aliases, and exclusion of UP aggregate rows from district sets. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-003.1;DATA-003.2;DATA-003.3 |
| Deliverable | Canonical district registry and coverage exception report |
| Acceptance_Criteria | Children DATA-003.1 to DATA-003.3 Done; the district set has exactly 75 members. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-004;FR-013;FR-022 |
| Related_Document | memory-bank/Data/district-aliases.csv;src/data/generated/district-registry.json;data/reports/tab15-lalitpur-coverage-validation.json |
| Owner | AI Agent |
| Notes | M1. Complete: 75 canonical IDs, six approved PARAKH aliases, and explicit Lalitpur unsupported coverage; no aggregate districts or synthetic zeros.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 25.

### DATA-003.1 - Create 75-district canonical registry

| Field | Value |
|---|---|
| Task_ID | DATA-003.1 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Create 75-district canonical registry |
| Description | Create the 75-district canonical registry from Tab-1 column B with internal dist-<slug> IDs; no LGD or UDISE codes are assigned (DEC-009). |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-002.1 |
| Deliverable | Canonical district registry |
| Acceptance_Criteria | Exactly 75 district IDs; each ID is unique; no official code field is populated. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-004 |
| Related_Document | memory-bank/Data/district-aliases.csv;memory-bank/DECISIONS.md;src/data/generated/district-registry.json |
| Owner | AI Agent |
| Notes | M1. Verified: generated from source-backed WB-UP Tab-1, all 75 canonical labels/IDs unique and consistent with canonical alias rows; UP aggregate excluded, no official codes assigned. Both workbook hashes verified before and after generation.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 26.

### DATA-003.2 - Apply six reviewed PARAKH aliases

| Field | Value |
|---|---|
| Task_ID | DATA-003.2 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Apply six reviewed PARAKH aliases |
| Description | Apply the six PARAKH spelling aliases as explicit reviewed mappings: Barabanki, Kushi Nagar, Maharajganj, Sant Kabeer Nagar, Shravasti and Siddharth Nagar (DEC-010). |
| Priority | High |
| Status | Done |
| Dependencies | DATA-003.1 |
| Deliverable | Alias mapping file with review status |
| Acceptance_Criteria | Each alias maps to exactly one canonical ID with review status recorded; no unmapped PARAKH district remains. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013 |
| Related_Document | memory-bank/Data/district-aliases.csv;data/reports/supplementary-table-parse-validation.json |
| Owner | AI Agent |
| Notes | M1. Verified: all six explicit aliases have DEC-010-approved status and map to their canonical IDs; crosswalk validation fails on unapproved, duplicate or wrong-target mappings. Real parse verified all 75 districts in PGI Tab-35 and PARAKH Tabs 41-45.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 27.

### DATA-003.3 - Handle Lalitpur absent management block

| Field | Value |
|---|---|
| Task_ID | DATA-003.3 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Handle Lalitpur absent management block |
| Description | Handle Lalitpur's absent Other schools management block in Tab-15 by recording it as unsupported; generate no zero rows. |
| Priority | High |
| Status | Done |
| Dependencies | DATA-003.1 |
| Deliverable | Lalitpur coverage exception record |
| Acceptance_Criteria | Lalitpur Other schools combination is absent from output and listed in coverage notes; zero rows count is 0. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-022 |
| Related_Document | memory-bank/DATA_COVERAGE_MATRIX.md;memory-bank/RISKS_AND_ISSUES.md;data/reports/tab15-lalitpur-coverage-validation.json;pipeline/validate_tab15_coverage.py |
| Owner | AI Agent |
| Notes | M1. Verified: header-derived parsing identifies the WB-UP Tab-15 District column C; Agra has 60 source rows and Lalitpur 50. Report records Lalitpur Other schools as unsupported with 0 source rows and 0 generated observations; source hashes verified before/after.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 28.

### DATA-004 - Build stable indicator registry

| Field | Value |
|---|---|
| Task_ID | DATA-004 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Build stable indicator registry |
| Description | Build the stable indicator registry with semantic IDs, source bindings and value types (count, percent, ratio, currency, grade) for every measure column. |
| Priority | Critical |
| Status | Blocked |
| Dependencies | DATA-004.1;DATA-004.2 |
| Deliverable | indicator-registry JSON (planned) |
| Acceptance_Criteria | Children DATA-004.1 and DATA-004.2 Done; every measure column has a binding or an explicit unresolved interpretation. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/INDICATOR_INVENTORY.md |
| Owner | AI Agent |
| Notes | M1. Blocked: unresolved source mappings, aggregate conflicts, denominators and proficiency scales; resolution owner External source publisher, coordinated by Developer; resolution action provide authoritative definitions/corrections and rerun source-guarded validation. 274 bindings are withheld and inferred units remain labelled. See data/reports/dashboard-publication.json. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 29.

### DATA-004.1 - Assign stable IDs and value types

| Field | Value |
|---|---|
| Task_ID | DATA-004.1 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Assign stable IDs and value types |
| Description | Complete semantic ID/type validation. Preserve the partial Tab-37 and percent-suffix migration; audit same-type collisions, long/truncated IDs, available/unavailable distinctions and binding-level lineage; update consumers. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-002.2 |
| Deliverable | Verified registry, binding-level ID migration and semantic identity regression evidence |
| Acceptance_Criteria | All 3,847 baseline bindings are accounted for or differences explained; distinct meanings never collapse; changed IDs have original-to-final binding lineage; fixture reruns are idempotent. Final distinct-ID count is evidence-derived, not fixed at 2,082 or 2,098. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/indicator-classification.md;memory-bank/PROJECT_STATUS.md;pipeline/validate_indicator_registry.py;data/reports/indicator-id-migration-validation.json |
| Owner | AI Agent |
| Notes | M1. Current source-guarded audit: 3,847 bindings, 2,142 IDs, 1,898 lineage rows; 108 availability pairs, distinct PTR families and idempotent migrations. Source-title/official percentage evidence corrected rate typing. DATA-004.2 retains semantic/source blocks. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 30.

### DATA-004.2 - Resolve unresolved bindings and unit checks

| Field | Value |
|---|---|
| Task_ID | DATA-004.2 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Resolve unresolved bindings and unit checks |
| Description | Resolve duplicate headers and verify semantic types, units, scales and denominators across all bindings, not only the original 96 unresolved and 293 heuristic checks. |
| Priority | High |
| Status | Blocked |
| Dependencies | DATA-004.1 |
| Deliverable | Binding-level resolution and source-unit evidence log |
| Acceptance_Criteria | Each original flagged binding and newly found defect has a source-backed outcome; no unresolved UP-publishable type, unit or mapping remains. Preserve Tab-37 percent and verified Tab-38 currency; verify Tab-40a mixed units and denominator fields. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-007 |
| Related_Document | memory-bank/RISKS_AND_ISSUES.md;memory-bank/OPEN_QUESTIONS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M1. Blocked: 274 bindings remain source-withheld and 1780 unit classifications remain header-inferred; exact groups in data/reports/source-definition-status.json. No new authoritative resolution or source changes. Resolution owner External source publication owner, then Developer review; obtain mapping, aggregate, denominator, proficiency and formula evidence before publishing. Resolution action: Obtain authoritative source mappings, denominators, proficiency scales and formula meanings before clearing publication blocks. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 31.

### DATA-005 - Record source-aware period metadata

| Field | Value |
|---|---|
| Task_ID | DATA-005 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Record source-aware period metadata |
| Description | Record source-aware period metadata for PARAKH (2024), CAMS, CMS, finance, PGI and core UDISE+ periods; never relabel a period silently. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-004.1 |
| Deliverable | Source-verified period metadata in registry, inventory and coverage, plus period validation report |
| Acceptance_Criteria | All 3,847 bindings have a nonempty period matching inventory and coverage; each ID maps to one period; all 486 PARAKH bindings are Assessment 2024; Tab-37 retains its 2005-06 to 2025-26 range and RE/BE qualifiers; Tab-40a is a source-verified single 2022-23 period; no universal 2025-26 default. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-023 |
| Related_Document | memory-bank/Data/historical-data.md;memory-bank/RISKS_AND_ISSUES.md;pipeline/validate_indicator_periods.py;data/reports/indicator-period-validation.json |
| Owner | AI Agent |
| Notes | M1. Done. All 3,847 bindings match 104 inventory and coverage periods; each ID has one period; 486 PARAKH bindings are Assessment 2024; Tab-37 range and qualifiers are preserved; source-inspected Tab-40a is single-period 2022-23. OQ-012 resolved. Source-guarded validation report records the result. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 32.

### DATA-006 - Generate coverage support flags

| Field | Value |
|---|---|
| Task_ID | DATA-006 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Generate coverage support flags |
| Description | Generate machine-readable support flags for state, district, history and filters from the coverage matrix so the UI reads them rather than inferring them. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-003.1;DATA-004.1;DATA-005 |
| Deliverable | Source-guarded generator, tests and data/generated/coverage-support.json |
| Acceptance_Criteria | Support flags reproduce coverage-matrix.csv for all 104 tables; unsupported combinations are flagged. State-row presence remains a candidate pending binding verification; table metadata does not certify indicator dimensions. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv;memory-bank/DATA_COVERAGE_MATRIX.md;pipeline/build_coverage_support.py;pipeline/test_coverage_support.py;data/generated/coverage-support.json |
| Owner | AI Agent |
| Notes | M1. Done. Generated 104 table records; 35 have district observations at source grain and 69 do not. Preserves state-row presence as a candidate pending binding verification, classifies history, carries exact table filter metadata, and rejects unlisted combinations. Six focused tests and source-hash-guarded generation passed. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 33.

### DATA-007 - Generate static JSON outputs

| Field | Value |
|---|---|
| Task_ID | DATA-007 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Generate static JSON outputs |
| Description | Generate static JSON from the pipeline: observation contract, partitioned domain and period files, and the registry and binding files, with no database or live ingestion. |
| Priority | Critical |
| Status | In Review |
| Dependencies | DATA-006;DATA-007.1;DATA-007.2;DATA-007.3 |
| Deliverable | Static JSON outputs under the data folder (planned) |
| Acceptance_Criteria | Children DATA-007.1 to DATA-007.3 Done; generated JSON validates against the observation schema. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-009 |
| Related_Document | memory-bank/Architecture/json-database-design.md;memory-bank/Architecture/data-architecture.md |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 34.

### DATA-007.1 - Define observation schema

| Field | Value |
|---|---|
| Task_ID | DATA-007.1 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Define observation schema |
| Description | Define the observation contract: indicator ID, geography, source period, estimate status, dimensions, value of type number, string or null, value status, unit and binding provenance. |
| Priority | Critical |
| Status | Done |
| Dependencies | DATA-004.1 |
| Deliverable | data/schemas/observation.schema.json, source-backed validation script/report and focused tests |
| Acceptance_Criteria | Schema validates a sample of 100 observations per value type; PGI grades stay string values. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024 |
| Related_Document | memory-bank/Architecture/json-database-design.md;memory-bank/Architecture/data-architecture.md;data/schemas/observation.schema.json;pipeline/validate_observation_schema.py;pipeline/validate_observation_schema.mjs;pipeline/test_observation_schema.py;data/reports/observation-schema-validation.json |
| Owner | AI Agent |
| Notes | M1. Done. Draft-07 schema validates 100 source-backed samples each for count, percent, ratio/index, currency and categorical values. The test runner checks both source hashes and staged provenance; 500 records passed, including string-valued PGI grades. No sample observations are written as production data. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 35.

### DATA-007.2 - Partition JSON and build UP-only payloads

| Field | Value |
|---|---|
| Task_ID | DATA-007.2 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Partition JSON and build UP-only payloads |
| Description | Partition output by domain, grain and period; build UP-only client payloads and keep the India workbook out of client bundles (DEC-003, DEC-008). |
| Priority | Critical |
| Status | In Review |
| Dependencies | DATA-007.1;DATA-006 |
| Deliverable | Source-guarded Tab-1 state/district partitions and migrated consumers; remaining domain-period partitions pending verified observations |
| Acceptance_Criteria | No India-only observation appears in UP client payloads; partition files exist for every domain and period. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-009 |
| Related_Document | memory-bank/Architecture/json-database-design.md;memory-bank/Architecture/data-architecture.md;pipeline/build_tab1_partitions.py;pipeline/test_tab1_partitions.py;src/data/generated/partitions/school-profile/state/2025-26.json;src/data/generated/partitions/school-profile/district/2025-26.json;src/lib/tab1.ts |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: UTF-8 loader prerender repair retained; table partition layout and original full-data acceptance remain unchanged. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 36.

### DATA-007.3 - Measure output sizes before partition thresholds

| Field | Value |
|---|---|
| Task_ID | DATA-007.3 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Measure output sizes before partition thresholds |
| Description | Measure real output sizes for each partition before setting any partition threshold, following the NFR-009 methodology. |
| Priority | Medium |
| Status | In Review |
| Dependencies | DATA-007.2 |
| Deliverable | Output size report (planned) |
| Acceptance_Criteria | Size table lists every partition in bytes; no threshold is set without these measurements. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-009 |
| Related_Document | memory-bank/TRD.md |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 37.

### DATA-008 - Reconcile source totals

| Field | Value |
|---|---|
| Task_ID | DATA-008 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Reconcile source totals |
| Description | Reconcile totals against the workbooks: UP aggregate cross-workbook checks, district-sum additivity, and tolerances defined by unit and precision. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-008.1;DATA-008.2 |
| Deliverable | Reconciliation report (planned) |
| Acceptance_Criteria | Children DATA-008.1 and DATA-008.2 Done; every failing comparison is listed, never silently corrected. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-007 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 38.

### DATA-008.1 - Run UP aggregate cross-workbook reconciliation

| Field | Value |
|---|---|
| Task_ID | DATA-008.1 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Run UP aggregate cross-workbook reconciliation |
| Description | Compare the 11 UP aggregate sheets across both workbooks by matched path, with a 0.5 tolerance and tolerances set by unit and precision. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-007.2 |
| Deliverable | Cross-workbook reconciliation output (planned) |
| Acceptance_Criteria | Result reports 0 differences beyond tolerance, or lists each difference with a linked task. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-007 |
| Related_Document | memory-bank/Data/data-validation.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 39.

### DATA-008.2 - Check district-sum additivity

| Field | Value |
|---|---|
| Task_ID | DATA-008.2 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Check district-sum additivity |
| Description | Test district-sum additivity on comparable columns; if no column can be proven comparable, keep the result as NOT established and record the limitation. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-008.1 |
| Deliverable | Additivity check report (planned) |
| Acceptance_Criteria | Report lists each tested column and result; the limitation stays visible if no column is comparable (RISK-008). |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-007 |
| Related_Document | memory-bank/RISKS_AND_ISSUES.md;memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 40.

### DATA-009 - Run pipeline end to end with failure report

| Field | Value |
|---|---|
| Task_ID | DATA-009 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Run pipeline end to end with failure report |
| Description | Run the full pipeline from both workbooks and write the failure report; confirm the outputs reproduce on a second run and the source hashes are unchanged. |
| Priority | Critical |
| Status | In Review |
| Dependencies | DATA-008.2;DATA-007.3 |
| Deliverable | Pipeline run log and failure report (planned) |
| Acceptance_Criteria | Two consecutive runs give identical JSON; the failure report is empty or lists each failure; hashes unchanged. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-012 |
| Related_Document | memory-bank/Data/data-processing-workflow.md |
| Owner | AI Agent |
| Notes | M1. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 41.

### DATA-010 - Decide meaning of Other and unspecified category rows

| Field | Value |
|---|---|
| Task_ID | DATA-010 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Decide meaning of Other and unspecified category rows |
| Description | Decide the semantics of Other and unspecified category rows so that they are either mapped or excluded from indicators (OQ-007). |
| Priority | High |
| Status | Blocked |
| Dependencies | DISC-005 |
| Deliverable | Decision recorded in DECISIONS.md (planned) |
| Acceptance_Criteria | A written decision names each category row and whether it is shown, mapped or excluded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-022;FR-025 |
| Related_Document | memory-bank/OPEN_QUESTIONS.md;memory-bank/Data/management-classification.md |
| Owner | Developer |
| Notes | M1. Blocked: authoritative meaning of Other/unspecified source categories is unavailable; resolution owner External source publisher; resolution action provide definitions before harmonising or newly summing categories. Preview preserves source-specific labels, not guessed equivalences (OQ-007). |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 42.

### DATA-011 - Resolve PGI label and Tab-45 formula meaning

| Field | Value |
|---|---|
| Task_ID | DATA-011 |
| Phase | 2 Data Engineering |
| Module | data-processing |
| Task_Title | Resolve PGI label and Tab-45 formula meaning |
| Description | Resolve the meaning of the Akanshi-1 PGI grade label (OQ-009) and of the Tab-45a and 45c formula results and their currency (OQ-008). |
| Priority | High |
| Status | Blocked |
| Dependencies | DISC-004 |
| Deliverable | Decision recorded in DECISIONS.md (planned) |
| Acceptance_Criteria | Both open questions are closed with a documented meaning or kept open with a named owner and blocked indicators. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;FR-014 |
| Related_Document | memory-bank/OPEN_QUESTIONS.md;memory-bank/RISKS_AND_ISSUES.md |
| Owner | Developer |
| Notes | M1. Blocked: Other/unspecified and formula meanings remain unresolved; current source-definition ledger records outstanding bindings. Resolution owner External source publication owner; provide authoritative meanings, then Developer review. No guessed values published. Resolution action: Obtain source-owner definitions for Other/unspecified and formula outputs, then record Developer review. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 43.

