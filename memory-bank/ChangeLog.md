# Changelog

This changelog is append-only. Entries record verified milestones. No dates are given where none could be verified; entries are numbered instead.

---

## Entry 1: Documentation baseline and source verification (Phase One, M0)

**Status:** Completed for the documentation baseline. No application code exists.

### Source verification

- Two source workbooks were checked by SHA-256 and byte size. Both match the values recorded in the project contract:
  - `Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx` (WB-IN): SHA-256 `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F`, 1,192,717 bytes.
  - `Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx` (WB-UP): SHA-256 `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722`, 1,375,269 bytes.
- Both workbooks were opened in openpyxl read-only mode. Neither was modified.
- Sheet counts: WB-IN has 58 worksheets (57 data tables plus `Table Index`). WB-UP has 48 worksheets (47 data tables plus `Table Index`). Total: 106 worksheets, 104 data tables.
- Numeric cells: WB-IN 90,924; WB-UP 111,336.
- Formula cells: 27 in WB-IN (Tab-45a 14, Tab-45c 13); 0 in WB-UP. No error cells were found in either workbook.
- Merged ranges: WB-IN 1,401; WB-UP 1,274.

### Catalogues generated

- `memory-bank/Data/table-inventory.csv`: 104 rows, one per data table. Source families: UDISE+ core 73 (WB-IN 37, WB-UP 36); PARAKH Rashtriya Sarvekshan 13 (WB-IN 8, WB-UP 5); Education finance 7 (WB-IN 4, WB-UP 3); CMS household survey 5 (WB-IN); District PGI 2 (one per workbook); CAMS background survey 2 (one per workbook); Government education expenditure (percentage) 2 (one per workbook).
- `memory-bank/Data/indicator-registry.csv`: 3,847 source bindings and 2,082 unique indicator IDs. 3,751 bindings are resolved; 96 are unresolved because of a duplicate header path within a sheet.
- `memory-bank/Data/coverage-matrix.csv`: 104 rows, one per table, with district, history and missing-marker support.
- `memory-bank/Data/district-aliases.csv`: 81 rows. 75 are canonical districts from Tab-1 column B. Six are PARAKH spelling aliases (Tab-41 to Tab-44).

### Checks and findings

- The UP aggregate cross-workbook check covered 11 sheets (Tab-10, 25, 26, 27, 32, 33, 34, 37, 38, 39, 40). Paths were compared, with 0 differences beyond the 0.5 tolerance.
- The district-sum additivity check tested 0 comparable columns. Additivity is **not established**. It is recorded as a limitation, not a pass ([RISKS_AND_ISSUES](./PRD.md#open-gates), RISK-008).
- Lalitpur (Tab-15) has 50 rows against 60 for Agra, and no "Other schools" block. Verified by direct inspection (RISK-004).
- Akanshi-1 appears in Tab-35 in two places: a district grade cell (D15, Balrampur, 2022-23) and a label in a summary block (C84, rows 79 to 84). The contract's "single occurrence" description does not match this (OQ-009).
- Tab-37 (government education expenditure, percentage family) is classified as `currency` in the registry for all 42 bindings. The sheet is a percentage series. This classification conflict is recorded as OQ-010 and in [RISKS_AND_ISSUES](./PRD.md#open-gates).
- The alias CSV has 81 rows but only 75 unique `district_id` values. The six alias rows reuse canonical IDs, so uniqueness holds only on `district_id` plus `source_label` (see [DATA_DICTIONARY](./DATA_DICTIONARY.md)). This is a non-contract issue listed in [RISKS_AND_ISSUES](./PRD.md#open-gates).
- Tab-35 in WB-IN is titled as a PGI sheet with a "State/UT list" grain. It carries 28 `count` bindings and 481 numeric cells. The project contract does not describe this.
- Python: `py -3.11` (3.11.9, openpyxl 3.1.5) works. The root `python` command resolves to a Windows Store alias and fails (RISK-011).
- Docker is not available on PATH (RISK-009).

### Documents written in this entry

- [TRD](./TRD.md)
- [DECISIONS](./ChangeLog.md#decision-register-consolidated)
- [RISKS_AND_ISSUES](./PRD.md#open-gates)
- [OPEN_QUESTIONS](./PRD.md#open-gates)
- [DATA_DICTIONARY](./DATA_DICTIONARY.md)
- [INDICATOR_INVENTORY](./Data/INDICATOR_INVENTORY.md)
- [DATA_COVERAGE_MATRIX](./Data/DATA_COVERAGE_MATRIX.md)
- [ChangeLog](./ChangeLog.md) (this file)

## Entry 2: Remaining Phase One documentation and QA (M0)

**Status:** Completed for the documentation baseline. No application code, dependency, or workbook changes.

- Written: the core Memory Bank documents, Architecture, Designs, Data, Testing, Deployment, and Modules (19 files). Root [AGENTS.md](../AGENTS.md) and [README.md](../README.md) were also written.
- Task system at that time: [TASK_REGISTER.csv](./ChangeLog.md#entry-86-retire-task-tracking) was the canonical source, with 213 rows (30 parents, 183 leaves). [render_tasks.py](./ChangeLog.md#entry-86-retire-task-tracking) regenerated the rendered sheets. It was an extra file beyond the plan's 33-file list and was retained because [AGENTS.md](../AGENTS.md) then depended on it; the folder was later retired in Entry 86.
- QA checks run: 71 Memory Bank Markdown files, 32 task Markdown files, and 3 root Markdown files. Both workbook SHA-256 values match the contract. No relative link is broken. The task register has no duplicate IDs, no missing dependencies, no cycles, and no Done task with a non-Done dependency. No session-local paths appear in project docs.
- Open: the copyright line and developer-profile URL from the original brief are not in the plan or the project folder. README carries marked placeholders. The official portal URL is also unverified and carries a placeholder.
- Open: OQ-011 (42 Tab-37 bindings typed currency but holding percentages) and OQ-012 (Tab-40a period inconsistency) are recorded in [OPEN_QUESTIONS](./PRD.md#open-gates).

## Entry 3: Task system repair (Phase Two Workstream A1, TASK-001 and TASK-002)

**Status:** Validator and tests complete. Task statuses are unchanged and remain In Progress until M0 acceptance. No application code, dependency, or workbook changes.

- [historical render_tasks.py](./ChangeLog.md#entry-86-retire-task-tracking): removed the snapshot constraints on phase ≥2 and QA-001/QA-002 progress. Blocked is allowed for AI Agent and Developer tasks, with Notes stating the blocker, resolution owner and resolution action. External tasks must be Blocked. A Done task requires every dependency to be Done, including child rollups. Parent rollup edges no longer gate leaf readiness. Executable phase ≥2 implementation tasks must be reachable from FOUND-000. Product decisions are exempt from this gate through an explicit ID set. Added `--check`, which validates and reports stale views without writing.
- [historical test_render_tasks.py](./ChangeLog.md#entry-86-retire-task-tracking): 12 focused unit tests covering blocked internal work, External status, invalid Done dependencies and children, the authorisation gate, decision exemption, duplicate IDs, cycles, rollup readiness and stale-file detection.
- [historical TASK_REGISTER.csv](./ChangeLog.md#entry-86-retire-task-tracking): added resolution actions to four Blocked rows (MAP-001.1, DOC-009, DEPLOY-001.2, DEPLOY-002.2). FOUND-004 now depends on FOUND-000 so the ADR does not start before the authorisation gate.
- Checks: `py -3.11 tasks\render_tasks.py --check` passes (213 rows; 196 Not Started, 4 In Progress, 4 Blocked, 9 Done). The 32 rendered views were regenerated and report current. The unit tests pass.
- Limitation: validation runs on the register snapshot only. It cannot check historical status transitions.

## Entry 4: Tab-1 dashboard slice (partial Phase Two, first slice only)

**Status:** Partial. This is not the full Phase Two plan. Only the Tab-1 school-distribution slice is implemented. Task statuses are unchanged; no leaf task was marked Done.

- [build_up_tab1.py](../pipeline/build_up_tab1.py): reads Tab-1 of the UP workbook read-only, checks the source SHA-256 before and after, and reconciles district rows to the state row. Output: [up-tab1.json](../src/data/generated/up-tab1.json), 75 districts.
- Next.js app (16.5.0, React 19.3.1): overview page [page.tsx](../src/app/page.tsx) and the original districts-table page (subsequently retired). The layout carries the disclaimer and attribution. The Google-font import was removed so the build does not need network access.
- Explicitly omitted: enrolment, teacher, infrastructure and other topics; the boundary map (licence OQ-006 unresolved); PDF exports. These are not shown as zero.
- Checks: `npm run build` passes. `localhost:3000` returned 200 for `/` and `/districts`. The districts page has 75 rows.

## Entry 5: Phase Two continuation (foundation-first, interim)

**Status:** Partial. The full Phase Two plan is not complete. The user did not answer the scope or boundary questions, so the run followed [DEC-012](./ChangeLog.md#decision-register-consolidated) (foundation first).

- Recorded DEC-012 (interim scope) and DEC-013 (recommended A2 defaults, proposed, pending owner review) in [DECISIONS](./ChangeLog.md#decision-register-consolidated).
- Corrected [PROJECT_STATUS](./PRD.md#implementation-status-and-verification): the implementation table and next actions now match what exists.
- Not done: A2 catalogue corrections (indicator IDs, type/unit defects, table extents), the other 103 tables, the shell and ten topic pages, factsheets, comparisons, the district map (no verified boundary source, OQ-006) and the PDF spike and exports.
- Task statuses are unchanged. No leaf task was marked Done.

## Entry 6: Phase Two continuation requirements updated (2026-12-03)

**Task_IDs:** DOC-006, TASK-001. **Status:** Documentation update complete; Phase Two implementation remains partial.

### Documentation Changes

- Updated [current status and verification policy](PRD.md#implementation-status-and-verification) to preserve the existing Tab-1 pipeline and root application, credit the passing A1 checks, and prioritise A2 catalogue corrections before additional analytical bindings are used.
- Retained the complete local-dashboard target. Foundation-first sequencing does not remove the remaining topics, factsheets, comparisons, map or exports; deployment remains separate.
- Added requirements to reconcile duplicate DEC-012/DEC-013 headings and distinguish proposed defaults from approved decisions. No decision or licence was approved by this edit.
- Separated boundary verification, PDF feasibility and CSV delivery prerequisites so unresolved map/PDF work does not block independent data, pages or CSV work. Boundary-source research remains a resolution path; an owner-supplied file is not the only option.
- Updated the [project status](./PRD.md#implementation-status-and-verification) continuation link and export sequencing. Canonical task statuses and generated views were not changed.

### Verification

- `py -3.11 tasks\render_tasks.py --check` passed: all 32 rendered views are current.
- `py -3.11 -B -m unittest discover -s tasks -p test_render_tasks.py` passed: 12 tests.
- Documentation checks passed: relative links resolve, plan Task_IDs exist in the canonical register, and no session paths appear in the three changed documents.
- No application code, dependency manifest, generated dataset or source workbook was changed. Application builds and runtime checks were not repeated for this documentation-only update.

## Entry 7: Indicator registry ID and type corrections (Phase Two A2, partial)

**Task_IDs:** DATA-004.1 (In Progress). **Status:** Partial. The registry is not yet stable and DATA-004.1 is not Done.

- Added [pipeline/migrate_indicator_ids.py](../pipeline/migrate_indicator_ids.py). It is idempotent and does three things:
  - Retypes the 42 Tab-37 bindings from currency to percent. The source title is "Percentage of government expenditure on education" and the values are percentages (for example 15.2).
  - Gives the 424 percent bindings a `-PCT` suffix, which removes the 16-ID collision between count and percent bindings (64 bindings).
  - Merges the old-to-new mapping into [indicator-id-migration.csv](./Data/indicator-id-migration.csv) (466 rows).
- Result: 3,847 bindings, 2,098 unique IDs (was 2,082), and zero IDs that span more than one value type.
- Not done: the 578 IDs of 60+ characters (possible truncation, unverified), the Tab-10 body extent, and the DEC-003 versus plan §2 conflict on using WB-IN UP rows.
- [historical TASK_REGISTER.csv](./ChangeLog.md#entry-86-retire-task-tracking): DATA-004.1 moved from Not Started to In Progress. Views regenerated.

### Verification

- The script was run twice; the second run changed nothing (`newly migrated 0`, `collisions 0`).
- `py -3.11 tasks\render_tasks.py --check` passed. `py -3.11 tasks\test_render_tasks.py` passed: 12 tests.

## Entry 8: Same-ID header-path disambiguation (Phase Two A2, partial)

**Task_IDs:** DATA-004.1 (In Progress). **Status:** Partial. Not Done.

- Read-only audit: 594 distinct IDs of 60+ characters cover 1,257 bindings. Length alone is not treated as a defect. 27 IDs covered more than one normalised header path, for example `Available` and `Not available` under one truncated PCs ID.
- [migrate_indicator_ids.py](../pipeline/migrate_indicator_ids.py) now rebuilds only those colliding IDs from the full normalised header path (underscores and repeated spaces normalised, so `Digital_Projector` and `Digital Projector` keep one ID). It also keeps the original ID in the migration map on rerun, so lineage is preserved.
- Result: 3,847 bindings, 2,142 distinct IDs, 554 migration rows, zero cross-type collisions, zero same-ID header-path collisions. Rerun changes nothing.
- Risk: source spellings that differ (for example `astructure` against `Infrastructure` in WB-IN Tab-4) now get separate IDs and will not pair across workbooks until reviewed.
- Register note: `TASK_REGISTER.csv` was edited outside this session during the run (DATA-004.1 text, and MAP-001.1 moved from Blocked to In Progress). Those edits were left as they are. Views are current.
- Not done: the Tab-10 body extent, the DEC-003 versus plan §2 decision on verified WB-IN UP rows, unit and period audits, and all remaining tables.

## Entry 8: Explicit local execution runbook and supplied map candidate (2026-12-03)

**Task_IDs:** DOC-006, DOC-002, TASK-001, TASK-002, MAP-001.1.
**Status:** Plan/contract update and requested map acquisition complete; full Phase Two remains partial. No implementation task was marked Done.

### Owner confirmation

- The owner approved full local execution without stopping after each routine task; verified UP observations from both workbooks; PGI state distributions/district histories; ten topic routes; four-district comparison plus optional UP; and the PDF spike with the plan's pass criteria.
- Final endpoint approved: leave the verified production localhost server running, then stop the agent. No deployment.
- The owner explicitly requested fetching the UP map from the local NFHS project.

### Plan and task requirements

- Expanded [current status and verification policy](PRD.md#implementation-status-and-verification) with 13 ordered execution groups, explicit existing Task_IDs/dotted subtasks, per-group evidence gates, required command interfaces and the final production localhost/persistence/stop procedure.
- Preserved the partial A2 migration instead of reclassifying it as complete. Read-only counts confirm 3,847 bindings, 2,098 IDs, 466 migration rows and no cross-type IDs. The actual current long-ID population is 594 distinct IDs across 1,257 bindings, not the earlier reported 578; length itself is not proof of a defect.
- Repaired duplicate continuation decision identities: original DEC-012/DEC-013 retain marker/hosting meanings; the later interim/default records become DEC-019/DEC-020. DEC-021 records current owner approval. Entry 5's old references and unanswered-scope wording are historical, superseded by this correction.
- Corrected DEC-003 to allow verified UP rows from both workbooks without national/other-state UI. Updated related comparison/PDF question and requirement wording.
- Updated existing task descriptions/acceptance rather than adding unregistered IDs. Removed the old DOC-007 routine stop, recorded existing approval/defaults, expanded A2 evidence, made PDF execution AI Agent work after approval, and required the final tracked localhost handoff.
- Removed DOC-009 as a prerequisite to the local methodology route: it remains a public-redistribution gate, not permission to publish raw workbooks or skip map-licence checks.

### Map acquisition

- Copied the owner-selected NFHS `district-geometry.json` byte-for-byte to [up-districts.source.geojson](../data/boundaries/up-districts.source.geojson), outside the served application paths.
- Source and destination SHA-256 both equal `95B1A375392C7E013598DC22676CDBB3E42647F353C6CCC597CE89976D81DC33`.
- Recorded [boundary-source.md](./Data/boundary-source.md) and preserved fetched upstream [MIT licence text](../data/boundaries/LICENSE). Basic checks find 75 features (74 Polygon, 1 MultiPolygon), 79 closed rings and one exact name mismatch: Faizabad/Ayodhya.
- NFHS says copyright 2021 Datta Kumawat; the live upstream licence says copyright 2022. Rights/notice lineage, vintage, topology/CRS and the reviewed crosswalk remain open. No verified map or legal sign-off is claimed.
- MAP-001.1 is now AI Agent-owned In Progress, not Blocked solely on an absent owner-supplied file and not Done. Its remaining execution is gated on FOUND-000.

### Scope of this run

- No application code, dependency manifest, generated analytical dataset or source workbook was changed. No application server was started; the owner-facing localhost handoff is a requirement for the next implementation run.
- Regenerated all 32 task views; `py -3.11 -B tasks\render_tasks.py --check` passes. Canonical totals remain 213 rows: 195 Not Started, 6 In Progress, 3 Blocked, 9 Done.
- `py -3.11 -B -m unittest discover -s tasks -p test_render_tasks.py` passes: 12 tests.
- Documentation validation passes: relative links resolve, referenced Task_IDs are registered, all 201 local-scope task rows are covered by the runbook, 21 decision headings are unique, and no machine/session paths appear in the changed documents.
- Both source workbooks still match their contract SHA-256 values; the source and staged map hashes match exactly. Application build/runtime checks were not repeated because no application code changed.

## Entry 10: Source coverage and status documentation reconciliation (2026-12-03)

**Task_IDs:** QA-002, DATA-004.1. **Status:** Partial source-accuracy correction; QA-002 and DATA-004.1 remain In Progress.

- Reconciled the 57 WB-IN coverage rows with DEC-003 and DEC-021: these tables are state/UT grain, have no district support, and UP rows are only state-level candidates pending binding verification. Updated the coverage summary, dictionary, risks, validation notes and architecture accordingly.
- Updated current registry documentation from the verified CSV: 3,847 bindings, 2,142 IDs, 3,751 resolved, 96 unresolved; 466 percent, 231 currency and 293 remaining currency/rate scale checks. Tab-37's 42 percentage types are verified from the source title; this does not verify other units or scales.
- Verified the six PARAKH alias source labels against workbook cells and recorded their approved status in `district-aliases.csv` and DEC-010. Both source workbook hashes remained unchanged around the metadata edit.
- Updated the current architecture and TRD to distinguish the implemented Tab-1 overview/table and narrow pipeline from the unimplemented full-table extraction, topic routes, factsheets, map, comparison and exports.
- Updated canonical task notes and regenerated task views. No additional application behavior was implemented; complete source accuracy, M0 handoff and Phase Two acceptance remain outstanding.

## Entry 11: M0 source-accuracy acceptance and Phase Two handoff (2026-12-03)

**Task_IDs:** QA-002, DOC-007, FOUND-000. **Status:** M0 acceptance complete; Phase Two continues.

- Read-only source review reconciled all 106 workbook sheets to the 104-row table inventory, confirmed all 75 canonical Tab-1 district labels and six approved aliases, and verified that all 57 WB-IN tables are state/UT grain.
- Both workbook SHA-256 values matched the recorded values before and after the review. No source workbook was modified.
- Updated [PROJECT_STATUS](./PRD.md#implementation-status-and-verification) with the M0 evidence, current unresolved-source limits, task totals, and next gate. DEC-021's existing owner approval is linked; no retrospective feature acceptance is claimed.
- QA-002 and DOC-007 are Done; FOUND-000 is In Progress. The task renderer reports 213 rows: 16 Done, 3 In Progress, 3 Blocked, 191 Not Started; all 32 generated task views are current.
- M0 acceptance does not complete Phase Two. Additional analytics remain blocked until their bindings, periods, units and meanings are verified; the final local dashboard and production localhost handoff are still outstanding.

## Entry 12: DEC-021 authorization handoff completed (2026-12-03)

**Task_IDs:** FOUND-000. **Status:** Done; implementation work is authorized and continues.

- M0 prerequisites passed and the existing owner approval in DEC-021 is linked from the status, task register and Phase Two runbook.
- FOUND-000 is Done. Current task totals are 213 registered: 17 Done, 2 In Progress, 3 Blocked and 191 Not Started. All 32 generated task views pass the renderer check.
- This gate records authorization only; it does not certify unresolved mappings or indicate that the dashboard is complete.

## Entry 13: Enforce both source hashes in the Tab-1 pipeline (2026-12-03)

**Task_ID:** DATA-001.1. **Status:** Done for the current pipeline entry point; the complete loader/pipeline remains incomplete.

- Updated [build_up_tab1.py](../pipeline/build_up_tab1.py) to verify WB-IN and WB-UP against their recorded SHA-256 values before processing and in a `finally` check after processing, including failed processing. Output is written only after the post-check succeeds.
- Added four focused standard-library tests covering matching hashes, mismatches, missing files and a source changed during processing.
- Verification passed: `py -3.11 -m unittest pipeline.test_source_integrity` and `py -3.11 pipeline\build_up_tab1.py`. The pipeline wrote 75 districts, reconciled counts and percentages, and reported both workbooks unchanged.
- Updated the data-processing workflow, validation rules and project status. This secures only the existing Tab-1 slice; extracting and validating the other source tables remains outstanding.

## Entry 9: Phase Two status and runtime baseline reconciliation (2026-12-03)

**Task_IDs:** DOC-006, QA-001, QA-002. **Status:** Baseline checks and directly related status corrections recorded; M0 acceptance and Phase Two remain incomplete.

- Corrected [README.md](../README.md), [PRD.md#implementation-status-and-verification](./PRD.md#implementation-status-and-verification), and the PRD attribution paragraph so they describe the existing Tab-1 app, distinguish the staged map candidate from a working map, provide the current local run commands, and use the recorded copyright/profile attribution. Historical discovery notes remain dated snapshots.
- Current inventory check found 72 Memory Bank Markdown files, including 19 module documents, 11 design documents, 6 testing documents, and 4 deployment documents. DOC-004, TASK-001/002, DOC-006 and DOC-007/QA acceptance remain in their existing evidence-based statuses.
- Re-ran the Tab-1 pipeline. It completed with 75 districts and passed its district-to-state count/total and percentage checks. Both source workbook hashes matched the recorded values before and after the run.
- `py -3.11 tasks\render_tasks.py --check` passed: all 32 generated task views are current. `py -3.11 -B -m unittest discover -s tasks -p test_render_tasks.py` passed: 12 tests.
- `npm run lint` and `npm run build` passed. The build currently exposes only `/`, `/_not-found`, and `/districts`.
- No task was marked Done from file existence or these limited checks. Full source extraction, catalogue verification, application routes, map, comparison, exports and complete local acceptance remain outstanding.

## Entry 14: Complete read-only source loader (Phase Two M1)

**Task_ID:** DATA-001.2. **Status:** Done; full analytical extraction remains outstanding.

- Implemented the inventory-backed read-only loader for both workbooks. It opens formula and cached-value views, records merged-range metadata from XLSX XML, and writes a failure report rather than silently accepting unclassified sheets.
- Verification passed: `py -3.11 -m unittest pipeline.test_source_integrity pipeline.test_source_loader` (6 tests); `py -3.11 pipeline\source_loader.py` (106 worksheets). The report records 27 WB-IN formula cells with cached values, 0 WB-UP formulas, and 1,401/1,274 merged ranges across WB-IN/WB-UP data sheets.
- Re-ran `py -3.11 pipeline\build_up_tab1.py`; the existing 75-district output reconciled successfully and both source workbook hashes remained unchanged.
- Updated the pipeline, validation, testing and status documentation. The loader audits source structure; it does not parse the remaining 103 tables or verify their semantics, units or periods.

## Entry 15: Parse UDISE+ core table grids (Phase Two M1)

**Task_ID:** DATA-002.1. **Status:** Done for raw structural parsing; analytical validation and publication remain outstanding.

- Added a streaming, read-only structural parser for the 37 WB-IN and 36 WB-UP UDISE+ core tables. It captures source row/cell coordinates, raw values, explicit blank/marker status, formula expressions and cached values, and header paths expanded only across XLSX-declared merged cells.
- Source review found omitted final geographic rows in every WB-IN core table and WB-UP Tab-10. Corrected only the affected `data_end_row` descriptors in [table-inventory.csv](./Data/table-inventory.csv), based on the last source geography row; all other inventory fields were preserved.
- Verification passed: `py -3.11 -m unittest pipeline.test_core_table_parser pipeline.test_source_integrity pipeline.test_source_loader` (10 tests); `py -3.11 pipeline\core_table_parser.py` parsed all 73 tables, matched every registered end row, and audited 783 repeated header-path groups. Staging includes 3,625 WB-IN rows and 7,179 WB-UP rows; it is not served as analytics.
- Both source hashes were checked by the pipeline integrity guard. No source workbook was modified.
- Remaining: parse 31 other tables, verify indicator semantics/units/periods, build validated observations and reconcile them before publication.

## Entry 16: Parse supplementary and repeated table grids (Phase Two M1)

**Task_ID:** DATA-002.2. **Status:** Done for raw structural parsing; analytical validation and publication remain outstanding.

- Added raw structural staging for the remaining 31 source tables, including repeated/supplementary finance, CMS/CAMS, PGI and PARAKH layouts. The output retains source row/column coordinates, merged header paths, raw markers, formula expressions and cached values.
- Corrected the 20 remaining WB-IN `data_end_row` descriptors from the final source geography rows. Together with DATA-002.1, all 57 WB-IN table ends and WB-UP Tab-10 are source-verified; the parser reports no extent mismatches across all 104 tables.
- Validated six WB-UP PGI/PARAKH district tables against the reviewed crosswalk: each covers exactly 75 unique internal district IDs. All 27 WB-IN formula cells have cached values; this does not verify their meaning.
- Verification passed: `py -3.11 -m unittest pipeline.test_core_table_parser pipeline.test_source_integrity pipeline.test_source_loader pipeline.test_supplementary_table_parser` (13 tests), `py -3.11 pipeline\core_table_parser.py`, and `py -3.11 pipeline\parse_supplementary_tables.py`. The combined header audit records 1,093 repeated groups across all tables.
- Staged data remains local and unpublished. Indicator semantics, units, periods, state/district precedence, valid dimensions and reconciliation remain open.

## Entry 17: Preserve raw values across all table stages (Phase Two M1)

**Task_ID:** DATA-002.3 and DATA-002. **Status:** Done for marker preservation and raw structural parsing; analytical validation remains outstanding.

- Verified the shared cell serializer across both staging files. The five source tokens (`-`, `NA`, `na`, `Not available`, `*`) retain their original text and `source_marker` status; blank cells remain distinct; zero and negative numbers remain numeric.
- Rebuilt both stages and checked all 104 unique table IDs, 12,746 rows, and each row's registered grid width. Full-stage scan found 1,589 marker cells, 66,091 blanks, 5,523 zeros and 2,016 negative numeric values.
- Verification passed: all 13 source/parser unit tests; both raw table parsers; full-stage marker and grid assertions. Source-integrity checks run as part of both parsers.
- DATA-002 is complete as a raw structural extraction parent. This does not verify semantics, units, periods, coverage, reconciliation or suitability for application publication.

## Entry 18: Generate canonical district registry (Phase Two M1)

**Task_ID:** DATA-003.1. **Status:** Done.

- Added a deterministic generator for the 75 canonical district IDs and labels from the source-backed WB-UP Tab-1 district records. It verifies workbook provenance, checks IDs against the canonical alias rows, excludes the UP aggregate, and fails on duplicate labels or slug collisions.
- Generated [district-registry.json](../src/data/generated/district-registry.json) with internal `dist-<slug>` IDs and source provenance; no LGD or UDISE code fields are assigned.
- Verification passed: three focused registry tests; Tab-1 extraction/reconciliation; both source hashes before and after registry generation; exactly 75 unique labels/IDs matching the canonical alias entries.
- This registry does not establish semantic validity of other indicators or provide external official-code joins.

## Entry 19: Validate reviewed PARAKH district aliases (Phase Two M1)

**Task_ID:** DATA-003.2. **Status:** Done.

- Hardened crosswalk construction to require exactly 75 unique canonical IDs, six PARAKH spelling aliases with the approved DEC-010 review status, and alias targets that match the canonical district catalogue.
- Duplicate source labels, unapproved review status, wrong canonical targets, unknown table labels, duplicate district rows and missing districts fail validation rather than being silently accepted.
- Tests verify the six explicit mappings and reject altered review/target data. The real supplementary parser passed and verified 75 unique district IDs for PGI Tab-35 and PARAKH Tabs 41-45.

## Entry 20: Record the Lalitpur Tab-15 coverage exception (Phase Two M1)

**Task_ID:** DATA-003.3 and DATA-003. **Status:** Done.

- Corrected the structural parser to derive district geography columns from each table's registered header path. This identifies WB-UP Tab-15 district names in column C rather than treating its repeated state column B as district geography; all district tables now require one exact district header within their dimension columns.
- Added a source-hash-guarded coverage validator and tests. The real Tab-15 stage confirms Agra has 60 source rows and Lalitpur has 50; Lalitpur has no "Other schools" source rows.
- Generated [tab15-lalitpur-coverage-validation.json](../data/reports/tab15-lalitpur-coverage-validation.json), recording `unsupported_source_absent`, zero source rows and zero generated observations. Updated the coverage matrix without inventing a zero-valued observation.
- Verification passed: all 20 pipeline tests, both structural parsers and the real exception validator; both source workbook hashes remained unchanged.

## Entry 21: Audit the applied indicator ID migration (Phase Two M1)

**Task_ID:** DATA-004.1. **Status:** Partial; remains In Progress.

- Added [validate_indicator_registry.py](../pipeline/validate_indicator_registry.py), a read-only, source-hash-guarded audit of registry binding uniqueness, full header-path IDs, path/type collisions, lineage targets and live migration idempotence. It writes [indicator-id-migration-validation.json](../data/reports/indicator-id-migration-validation.json).
- The audit passed for 3,847 bindings, 2,142 distinct IDs and 596 migration rows. It found no ID spanning multiple normalized header paths or value types, no full-slug mismatches, no stale lineage rows, and no change on a live migration rerun. The map contains 22 original IDs with multiple final binding targets.
- The verified long-ID snapshot is 638 distinct IDs of at least 60 characters across 1,257 bindings; length alone is not treated as a defect. No indicator references were found in the checked TypeScript/JavaScript source tree.
- Verification passed: `py -3.11 -m unittest pipeline.test_indicator_id_migration pipeline.test_indicator_registry_audit` (10 tests) and `py -3.11 pipeline\validate_indicator_registry.py`. Both immutable workbook hashes matched before and after.
- This establishes ID structure and lineage, not source-level semantic correctness. Available/unavailable, PTR/count/share, definitions, periods, units and remaining bindings still need review before DATA-004.1 can be marked Done.

## Entry 22: Complete DATA-004.1 indicator identity validation (Phase Two M1)

**Task_ID:** DATA-004.1. **Status:** Done for registered ID/type identity and migration lineage; broader binding/unit verification remains open.

- Extended the read-only registry audit to check availability pairs, repeated IDs within one workbook, same-header type variants and separation of the Tab-13/Tab-14 PTR ID families.
- The live catalogue has 108 paired `Available` / `Not available` groups with no unpaired labels, no same-workbook repeated IDs, no same-header multi-type variants and no Tab-13/Tab-14 shared IDs. The source inventory records the PTR coverage distinction.
- Confirmed 3,847 unique bindings, 2,142 IDs, 596 binding-level lineage rows, 22 original IDs split into distinct targets, no path/type collision, no full-slug mismatch, no stale lineage and idempotent fixture/live reruns. No literal indicator-ID strings were found in the checked TypeScript/JavaScript tree.
- Verification passed: all 32 pipeline tests, all 12 task-renderer tests, the live [registry validation report](../data/reports/indicator-id-migration-validation.json), and regenerated task views. Both workbook hashes remained unchanged.
- DATA-004.1 is Done. DATA-004.2 and related tasks still must verify unresolved bindings, definitions, units, scales, denominators and periods before further data is published.

## Entry 23: Reconcile source-aware period metadata (Phase Two M1)

**Task_ID:** DATA-005. **Status:** Done for period metadata; source definitions and unit/scale checks remain open.

- Added [validate_indicator_periods.py](../pipeline/validate_indicator_periods.py) and a machine-readable [period validation report](../data/reports/indicator-period-validation.json). The source-hash-guarded audit checks all 3,847 registry bindings against all 104 inventory and coverage rows, and verifies that each indicator ID has one period.
- Read-only inspection of WB-IN Tab-40a confirmed its title and year-bearing table headers describe 2022-23 only. Its source note cites an analysis covering 2020-21 to 2022-23, but that does not make the table a multi-year series. Both workbook hashes matched before and after inspection.
- Corrected the 11 Tab-40a registry periods, the inventory and the coverage matrix to `2022-23`; history support is now single-period. Budget Estimate remains in the relevant header paths. Resolved OQ-012 and updated the historical-period, PRD and acceptance documents.
- Verified 486 PARAKH bindings remain labelled Assessment 2024; Tab-37 retains its 2005-06 to 2025-26 range and RE/BE qualifiers; all 7 reference-period labels reconcile. Coverage history counts are now 73 core single-period tables, 1 Tab-40a single-period table, 20 single-reference-period tables, 8 multi-year finance tables and 2 categorical PGI tables.
- DATA-005 is Done. Unit scale, denominator and remaining source-semantic checks continue under DATA-004.2 and related tasks.

## Entry 24: Generate table-level coverage support flags (Phase Two M1)

**Task_ID:** DATA-006. **Status:** Done for table-level coverage metadata; binding eligibility and indicator dimensions remain unverified.

- Added [build_coverage_support.py](../pipeline/build_coverage_support.py), focused tests in [test_coverage_support.py](../pipeline/test_coverage_support.py), and the generated [coverage-support.json](../data/generated/coverage-support.json).
- The source-hash-guarded build confirms the coverage matrix and table inventory contain the same 104 workbook/sheet keys and matching source-family, period and geography metadata. It carries source hashes and the coverage catalogue hash in the output.
- Generated 104 records: 35 tables support district observations at source grain and 69 do not. UP state-row presence remains a candidate pending binding verification; no row is declared UI-eligible from table metadata alone. History classes are explicit, filter metadata retains the exact source-family/period/grain tuple, and unlisted combinations must be rejected.
- Six focused tests and the live generator passed; both source workbook hashes matched before and after generation. Updated the coverage matrix, dictionary, architecture, workflow, testing and project-status documentation.
- DATA-006 is Done. Indicator-level dimensions, semantic eligibility and analytical observations remain gated on the later Phase Two binding/extraction tasks.

## Entry 25: Define and validate the observation schema (Phase Two M1)

**Task_ID:** DATA-007.1. **Status:** Done for the data contract; full observation extraction remains planned.

- Added the Draft-07 [observation schema](../data/schemas/observation.schema.json) and direct Ajv development dependency. The contract requires indicator ID, state/district geography, source period, nullable estimate qualifier, dimensions, value/status, unit/unit status and cell-level binding provenance.
- The evidence-safe `value_status` values are `observed` (numeric), `unresolved_marker` (raw marker string or blank/null) and `categorical_grade` (string). No unsupported missingness meaning is inferred; PGI grades remain categorical strings.
- Added a source-backed [validator](../pipeline/validate_observation_schema.py), Ajv ES-module runner, and focused tests. The live audit validates 100 observations of each registry value type (500 total) from hash-verified staging, and writes [observation-schema-validation.json](../data/reports/observation-schema-validation.json). Samples are validation-only and are not written as production observations.
- Both workbook hashes matched before and after the audit. Two focused schema tests passed; the report records the schema and source hashes.
- DATA-007.1 is Done. Semantic correctness, binding eligibility, unit scales and complete analytical extraction remain open under their owning tasks.

## Entry 26: Partition the verified Tab-1 payload (Phase Two M1)

**Task_ID:** DATA-007.2. **Status:** In Progress; the current verified school-profile 2025-26 pair is implemented, but the all-domain/all-period acceptance criterion remains open.

- Added [build_tab1_partitions.py](../pipeline/build_tab1_partitions.py) to split the reconciled WB-UP Tab-1 data by domain (`school-profile`), grain (`state` and `district`) and source period (`2025-26`). The source guard verifies both immutable workbook hashes, and the builder confirms the district set against the canonical 75-district registry.
- Generated [state](../src/data/generated/partitions/school-profile/state/2025-26.json) and [district](../src/data/generated/partitions/school-profile/district/2025-26.json) payloads. Only the verified Uttar Pradesh state row and 75 canonical UP district rows are included; no India or other-state observations are copied.
- Migrated [tab1.ts](../src/lib/tab1.ts), used by both current routes, to consume the two partitions. Five regression tests verify source provenance, state/district separation, canonical roster matching and exact value preservation.
- DATA-007.2 remains In Progress: only one domain-period pair has verified analytical output. Other domains and periods are not represented by invented zero/empty partitions; finish them only after their source data is verified.

## Entry 27: Verify source units and record binding omissions (Phase Two M1)

**Task_ID:** DATA-004.2. **Status:** In Progress; the original unit-scale audit is complete, but 194 bindings remain blocked or unresolved.

- Added [validate_indicator_units.py](../pipeline/validate_indicator_units.py) and a source-backed integration test. The audit checks source hashes, unit scales, percentage denominators, Tab-4–6 digital infrastructure values, cross-workbook aggregates and district count sums; it writes [indicator-unit-validation.json](../data/reports/indicator-unit-validation.json).
- The 293 original unit flags now have outcomes: 27 were corrected to counts, 38 percentage units were verified and 228 currency bindings were verified. The unit/scale question OQ-010 is resolved.
- Source checks verified 111 Tab-40a per-child denominator calculations, 456 Tab-33 rate values, 4,068 Tab-4–6 proportion cells and 678 digital-infrastructure rate cells. WB-UP district sums match the UP aggregate for 72 count columns.
- Explicit omissions remain: 96 duplicate-header bindings, 72 Tab-4–6 proportion header/value conflicts, 24 WB-IN/WB-UP aggregate conflicts and two Tab-40a percentage denominators. These 194 bindings remain blocked or unresolved; no values were relabelled, substituted or coerced.
- Updated the registry, data-validation and indicator-classification documents, risk/open-question registers, processing documentation, integration-test plan and project status. DATA-004.2 remains In Progress; no task was marked Done.
- Verification passed: `py -3.11 -m unittest pipeline.test_indicator_unit_validation pipeline.test_indicator_id_migration pipeline.test_indicator_registry_audit` (17 tests), `py -3.11 pipeline\migrate_indicator_ids.py`, and `py -3.11 pipeline\validate_indicator_units.py`. Both immutable workbook hashes match the recorded values.

## Entry 28: Resolve duplicate header paths and reconcile audit records (Phase Two M1)

**Task_ID:** DATA-004.2. **Status:** In Progress; all duplicate header paths are resolved, while 98 source mapping and denominator blocks remain.

- Used workbook header structure to resolve all 96 duplicate paths: Tab-46/47 category subheaders and Tab-39/40 year/estimate context. Corrected Tab-46/47 inventory header and body extents; no source values were relabelled or substituted.
- The source-guarded registry now has 3,847 bindings, 2,142 IDs and 630 lineage rows with no duplicate header paths. The unit audit retains explicit blocks for 72 header/value conflicts, 24 cross-workbook aggregate conflicts and two unresolved Tab-40a denominators.
- Reconciled current counts in the architecture, validation, status, deployment and task records; regenerated all 32 rendered task views. Updated the unit-scale question to distinguish the resolved unit audit from the remaining mapping and denominator blocks.
- Verification passed: 27 focused parser/migration/registry/unit tests; core and supplementary parsing of 73 and 31 tables; registry audit (including unchanged source workbooks); unit validation (293 original flags audited, 98 explicit blocks); and `py -3.11 tasks\render_tasks.py --check`.
- DATA-004.2 remains In Progress. Do not publish the 98 blocked bindings; broader Phase Two extraction, pages, maps, comparisons and exports remain incomplete.

## Entry 29: Verify the Next.js foundation (Phase Two M2)

**Task_ID:** FOUND-001.1. **Status:** Done.

- Verified the strict TypeScript Next.js foundation: `npx tsc --noEmit`, `npm run lint` and `npm run build` passed.
- Started the development server and confirmed `/` returned HTTP 200. Started the production server and confirmed `/` and `/districts` returned HTTP 200; both temporary servers were stopped.
- Updated the frontend architecture and TRD to distinguish the implemented Next.js/React/TypeScript/Tailwind slice from unconfigured shadcn/ui, Lucide, Recharts and unfinished routes.

## Entry 30: Configure Tailwind and shadcn base UI (Phase Two M2)

**Task_ID:** FOUND-001.2. **Status:** Done.

- Initialized the shadcn base-nova configuration, CSS theme variables and generated Button component using the project’s existing Tailwind CSS v4/Turbopack setup.
- Rendered the generated Button as the `/districts` navigation link on the overview. Kept the shadcn CLI out of runtime dependencies; the component’s required runtime packages remain declared.
- Verified `npm run build`, `npm run lint`, `npx tsc --noEmit`, and the generated link in production HTML (HTTP 200). The unrelated shadcn CSS import was omitted because it could not be resolved by the project’s Turbopack build; the generated component works without it.

## Entry 31: Add the pinned charting foundation (Phase Two M2)

**Task_ID:** FOUND-001.3. **Status:** Done.

- Pinned `lucide-react` 1.87.0 and `recharts` 3.11.3 in the manifest and lockfile.
- Added a Recharts school-level bar chart using the verified Tab-1 state counts. The page labels its source/period and keeps the exact counts and shares in the adjacent table; chart animation is disabled.
- Wrapped the chart in a stable Suspense fallback because Next.js 16 rejects Recharts' unstable render-time values during prerender. The production build, lint and strict type-check pass.

## Entry 32: Implement and verify light-theme color tokens (Phase Two M2)

**Task_ID:** UI-001.1. **Status:** Done.

- Added semantic light-theme color tokens and applied them across the current shell, overview, districts table, button and chart. Kept chart values available through the adjacent table and retained non-color labels for supported content.
- Added an automated contrast validator and focused tests. The generated report checks 36 configured text, action, focus, control, status and chart pairs; all pass. Updated the focus color to `#D26900` after the proposed value failed the 3:1 navy-background check.
- Updated the palette/design-system documentation, project status and task notes. Map-ramp contrast and components not yet implemented remain unverified.
- Verified `npm run build`, `npm run lint`, `npx tsc --noEmit`, three focused contrast tests and `py -3.11 pipeline\validate_color_contrast.py` (36 pairs, zero failures). Regenerated all 32 task views.

## Entry 33: Implement typography, spacing, surfaces and focus tokens (Phase Two M2)

**Task_ID:** UI-001.2. **Status:** Done.

- Added Tailwind theme tokens for the documented type scale, page gutter/section spacing, panel/control radii and a restrained level-1 clay surface. Applied semantic typography and spacing on current routes, tabular numerals in data tables, and tokenized the generated Button radius.
- Styled only the overview coverage callout as a blue-tinted, bordered panel; added a forced-colors fallback that removes its shadow and tint. Broader layout, reduced-motion and browser visual checks remain open.
- Expanded contrast verification to include focus-ring contrast against both surface tints. All 38 configured pairs pass, including the 3:1 focus threshold on canvas, white, blue tint, teal tint and navy.
- Verified `npm run build`, `npm run lint`, `npx tsc --noEmit`, three focused contrast tests and `py -3.11 pipeline\validate_color_contrast.py` (38 pairs, zero failures).

## Entry 34: Add reduced-motion overrides (Phase Two M2)

**Task_ID:** UI-001.3. **Status:** In Review.

- Added reduced-motion duration tokens and a `prefers-reduced-motion` override that disables CSS animations, transition timing and smooth scrolling. Removed the generated Button's active-state translate so it cannot produce a movement effect.
- Updated the design/component guidance and project status. The code builds, but acceptance requires a browser check with reduced motion enabled; no browser automation dependency or connected browser tool is available in this workspace, so the task remains In Review.

## Entry 35: Trace the staged map candidate provenance (Phase Two M3)

**Task_ID:** MAP-001.1. **Status:** In Progress.

- Verified the staged candidate's SHA-256 matches the geometry in the owner-selected NFHS repository commit `1c3eaf96acfdf02da6e1c5e9215953ddf2b96d0a`; that commit includes its third-party notice.
- GitHub history traces the upstream GeoJSON and MIT licence to commit `7b003e3e8c35491fadf71ced7f168f18a7423bf3` (2022-02-21). The upstream licence at that revision says 2022; the NFHS derivative notice says 2021. The upstream README gives only a general 2019-vintage caveat, not a file-specific vintage.
- Updated boundary, map architecture, risk, question, source catalogue and project-status documents. Kept the geometry unserved: the notice discrepancy, exact boundary vintage, CRS/topology and Faizabad/Ayodhya crosswalk remain unresolved.

## Entry 36: Reconcile the approved comparison limit (Phase Two M6)

**Task_ID:** COMP-001. **Status:** Done.

- Reconciled the owner-approved maximum of four selected districts plus optional UP reference (DEC-021) across the PRD, Phase Two plan, acceptance criteria, comparison module and the dependent picker task.
- Marked the decision task Done only; the comparison picker, responsive retention, engine and tests remain unimplemented.

## Entry 37: Expanded source-safe local dashboard and acceptance evidence

**Task_IDs:** DATA-004.1, DATA-004.2, DATA-007.2, DATA-007.3, DATA-008.1, DATA-008.2, DATA-009; FOUND-002, FOUND-003, FOUND-004; UI-001.3, UI-002, UI-003, UI-004; LAYOUT-001, LAYOUT-002; HOME-001 to HOME-004; STATE-001 to STATE-003; DIST-001 to DIST-006; SCHOOL-001, INFRA-001, DIGITAL-001, TEACH-001, ENROL-001, INCL-001, PROG-001, PGI-001, PARAKH-001, FIN-001; FILTER-001, FILTER-002; COMP-002, COMP-003; EXPORT-001 to EXPORT-006; DOC-008, DOC-010; TEST-001 to TEST-009; TASK-002.

**Status:** Implemented and tested local preview; full Phase Two acceptance remains open. See individual canonical statuses and [current status and verification policy](PRD.md#implementation-status-and-verification).

- Corrected source-title percentage typing and population unit metadata with migration lineage; registry now has 3,847 bindings, 2,142 IDs and 1,898 lineage rows. Related module references follow only unambiguous original-to-final mappings. Official NCERT report evidence certifies average performance percentages, not proficiency thresholds.
- Added a source-guarded publisher: 124,755 UP-only observations, full observation-schema/coverage/provenance checks, 104 hashed table partitions, dictionary/highlights, exact comparable cross-workbook checks, ten Tab-1 additive checks and 28 PGI distribution checks. Two extractions must be byte-identical before manifest promotion. Both workbook hashes remain unchanged.
- Withheld 274 bindings: original 98 source conflicts/denominators, 72 Tab-45 proficiency-distribution bindings and 104 Tab-45a/45c formula-table bindings. Inferred units, source blanks and original Excel numeric precision remain explicit.
- Implemented responsive navigation, ten source-series analytics routes, state and 75 district factsheets, matching UP references, categorical PGI history/distributions, four-district comparison plus optional UP, reports and methodology. Unknown entities show not-found; invalid filters are explained and canonical URLs replace invalid state.
- Added keyboard-operated tabs/dialog/tooltips, sortable semantic observation tables, source precision help, no-data/omission states and browser-side PDF/CSV/dictionary downloads. PDF errors are logged and announced; no print-dialog fallback exists. CSV formula-like text is neutralised without changing numeric negatives.
- Added unit/browser tooling and actual PDF inspection. The data suite has 70 tests, Vitest has 16 tests, and scoped browser acceptance covers all district/topic routes, interactions, real downloads, six widths, axe and keyboard behavior. Exact outcomes and PDF measurements are recorded in the linked report.
- Fixed responsive grid min-width overflow, source-help accessible naming/tooltip semantics and fixed PDF page numbering found by the browser tests. Made the contrast regression independent of CSS hex-letter casing.
- Reconciled README/status, modules, architecture, questions/risks, testing records and the canonical task views. DEC-022 records implementation choices and retained acceptance gates.
- The candidate map is still withheld: notice/vintage approval, topology/CRS and the Faizabad/Ayodhya crosswalk are unresolved. Full data semantics, bespoke visualization/content depth, exhaustive component/manual/cross-browser acceptance and public deployment are not falsely marked complete.

## Entry 38: Indicator-first interface and fuller source-backed factsheets

**Task_IDs:** FOUND-004, UI-002, UI-003.2, FILTER-001.3, FILTER-001.4, FILTER-002, STATE-003, DIST-002, DIST-003, DIST-004, DIST-006, MAP-001.1 to MAP-001.6, DATA-004.2, DATA-011, TEST-005 to TEST-008, DOC-008, DOC-010, TASK-002.

**Status:** Implemented local changes; owner manual UI review and external source/map approvals remain open. No automated test suite or deployment was run.

- Replaced visible table codes and header `>` paths with plain-language indicator and breakdown labels. Added separate observed-category controls, concise actions, relevant Lucide navigation/filter/chart icons and expandable provenance.
- Replaced magnitude-only collapsed bars with signed-axis Recharts views; added matching single-location historical line charts with missing-value gaps and table equivalents. PGI grades remain text.
- Factsheets now show school-level counts, categorical PGI history strips, matching UP references and expandable topic tables containing every published observation for that area. Exports include that same full published set, preserving source-specific categories/periods and unavailable values.
- Removed the browser suite, Playwright configuration/runner and Playwright/axe/pdfjs dev dependencies at the owner's request. Existing data and selector/export-safety suites remain for later use.
- Added immutable boundary diagnostics: 75 valid geometries, 79 structurally valid rings, no positive-area overlaps, no missing/duplicate canonical IDs after a proposed Faizabad/Ayodhya name crosswalk. Both workbook and candidate hashes remain unchanged.
- Implemented native SVG map paths/search/legend/focus/district links/list fallback behind explicit false approval flags. No geometry is served until notice/vintage/CRS/crosswalk/renderer decisions are recorded. No production map bundle measurement or manual map acceptance is claimed.
- Retained all 274 withheld bindings and 1,780 header-inferred unit classifications rather than fabricating source definitions. [Source-definition status](../data/reports/source-definition-status.json) records the exact outstanding groups.
- `npm run typecheck` passed and the existing `npm run dev` endpoint responded HTTP 200. No UI test run, production build or deployment was performed for this redesign. Updated directly related documentation, DEC-023 and canonical task notes; no pending acceptance task was falsely marked Done.

## Entry 39: Phase Three UI discussion setup (2026-12-04)

**Task_ID:** DOC-006.

**Status:** Discussion workflow and baseline recorded; UI decisions and final implementation plan remain pending.

- Created [current status and verification policy](PRD.md#implementation-status-and-verification) at the owner's request to retain UI issues, three-option recommendations, explicit owner decisions and exact implementation-file references.
- Recorded canonical leaf counts and the discrepancy between DEC-024/local map approval flags and older map status records, without changing acceptance statuses.
- The eventual plan will contain explicit tasks/subtasks for a non-thinking model and exclude UI testing tasks. Owner manual review remains separate.
- No application code, dependency manifests, source workbooks or task-register statuses were changed.

## Entry 40: Record Home consolidation and page-removal requirements (2026-12-04)

**Task_ID:** DOC-006.

**Status:** Requirements captured; Home layout selection and implementation remain pending.

- Added the owner's requested Home consolidation, standalone About the data/Methodology removal and Downloads-page removal to [current status and verification policy](PRD.md#implementation-status-and-verification).
- Recorded three Home layout options, verified affected source files, shared-export preservation and dependent source/attribution-link migration.
- No UI code or task statuses changed; no UI testing tasks were added.

## Entry 41: Record indicator entry points, source disclosure and cleanup scope (2026-12-04)

**Task_ID:** DOC-006.

**Status:** Requirements and three presentation options recorded; implementation and option selection remain pending.

- Added first-section Home indicator buttons, removal of indicator menu links, button/page-heading icons and Home data-source disclosure to [current status and verification policy](PRD.md#implementation-status-and-verification).
- Specified dependency-aware code cleanup, current memory-bank reconciliation, explicit file deletion lists and targeted removal of unnecessary empty folders. Shared exports, immutable sources, source evidence and historical records remain protected.
- Linked the discussion notes from the memory-bank index. No application code, workbook, dependency or task-status changes were made, and no UI tests were added or run.

## Entry 42: Record source labels and shared card/control presentation (2026-12-04)

**Task_ID:** DOC-006.

**Status:** Requirements captured; colour selection and implementation remain pending.

- Added human-readable UI Source columns, top-right source-period pills, button-styled action links and coloured fills for all cards to [current status and verification policy](PRD.md#implementation-status-and-verification).
- Recorded three fill options and exact source references, with preservation of export provenance, truthful source-specific/multiple periods, semantic navigation links and readable status-independent colours.
- No application files, source data or task statuses changed. No UI testing tasks were added.

## Entry 43: Repair development prerender diagnostics and verify engineering gates (2026-12-04)

**Task_IDs:** TEST-002, DATA-007.2, DIST-001, DOC-006.

**Status:** Scoped repair implemented and verified; complete UI/project acceptance remains open.

- Traced the reported `Date.now()` violation to `graceful-fs` queue timing invoked through binary file-close hooks, rather than a dashboard timestamp. Explicit UTF-8 reads in dashboard/map loaders avoid the hook and preserve hash validation, data contracts and static rendering.
- Moved the district route's params-dependent content below Suspense after development diagnostics exposed the related partial-prefetch URL-data issue. Preserved all static district params and unknown-ID validation.
- Added nine non-UI loader regressions for clock-free reads and tamper rejection; all pass. Final lint, TypeScript, changed-file formatting and the production build pass with 97 generated entries.
- An earlier concurrent build timed out during district prerendering; the final isolated build passed. Its existing prebuild verified 124,755 observations, 104 partitions, two byte-identical extractions and 274 explicit omissions.
- Restarted the loopback preview and requested all seven affected route families; every request returned HTTP 200 and fresh development logs contained zero ERROR entries. This is engineering diagnostics, not UI acceptance.
- [current status and verification policy](PRD.md#implementation-status-and-verification) records the scope and current preview. Reconciled directly related current status/README map wording with DEC-024; no public rights, source definitions or manual acceptance are inferred.

## Entry 44: Publish the owner-review Phase Three implementation plan (2026-12-04)

**Task_ID:** DOC-006.

**Status:** Planning deliverable complete; UI execution remains pending.

- Created [current status and verification policy](PRD.md#implementation-status-and-verification) with ordered packages/subtasks, exact file/symbol references, existing Task_ID mappings, dependencies, completion conditions and explicit keep/move/delete instructions.
- Included the latest direction to move navigation from the sidebar to the top bar, alongside unified Home, first-section indicator buttons, source labels, period pills, icon/button treatments, card fills and memory-bank/empty-folder cleanup.
- Unselected layout/colour alternatives are identified as working defaults for owner review, not falsely recorded as selected options.
- Included the latest direction to move navigation from the sidebar to the top bar, alongside unified Home, first-section indicator buttons, source labels, period pills, icon/button treatments, card fills and memory-bank/empty-folder cleanup.
- Unselected layout/colour alternatives are identified as working defaults for owner review, not falsely recorded as selected options.
- The plan excludes UI testing tasks, browser automation and deployment. Shared exporters, data provenance, source files and historical evidence are protected. No canonical task status was changed.

## Entry 45: Execute Phase Three changes and reconcile current-state documentation (2026-12-04)

**Task_IDs:** TEST-002, DATA-007.2, DIST-001, UI-001.1, UI-002.1, UI-003.1, LAYOUT-001.1, LAYOUT-001.2, LAYOUT-002, HOME-001, HOME-002, HOME-003, STATE-001.1, STATE-001.2, DOC-008, DOC-010, DOC-006, UI-002.3, DIST-002, STATE-002, UI-003.2, DIST-004, TASK-001, TASK-002.

**Status:** Implementation complete locally; owner manual review pending. No UI testing was run, per the plan.

- Merged Overview, District and State factsheet into one tabbed Home at `/` (`?view=overview|districts|state`, invalid values show a notice). Methodology content moved to contextual data notes on Home.
- Moved navigation from the sidebar to the top bar (Home, Comparison), with a mobile dialog.
- Removed the `/methodology`, `/districts`, `/state-factsheet`, `/state-overview` and `/reports` pages and their empty folders. Added temporary (307) redirects in `next.config.ts`. Removed the unused starter SVGs.
- Added a shared topic icon map, icons on headings and the first-section indicator buttons, period pills, soft tone fills, and public source labels (`sourceLabel()` in `src/lib/catalogue.ts`; raw family string is kept for unmapped values).
- Fixed the development prerender `Date.now()` diagnostic by reading generated JSON/GeoJSON as explicit UTF-8, and by reading district params below Suspense.
- Gates: Prettier on edited files, `npm run lint`, `npm run typecheck`, `npx vitest run tests\dashboard-data.test.ts` (9/9), `npm run build` (prebuild validated 124,755 observations, 104 partitions, 274 omissions; 92 static pages), and a stale-link grep in `src` (no references remain).
- Documentation reconciled: routing architecture, TRD route table, navigation design, PROJECT_STATUS and README now describe the Phase Three structure. Historical entries above are unchanged.
- Layout defaults (tabs, icon grid, tone fills, pill position) are working defaults for owner review, not owner-selected options.

## Entry 46: Simplify the static dashboard and consolidate phase records (2026-12-04)

**Task_IDs:** HOME-001, HOME-002, HOME-003, STATE-001.2, STATE-002, DIST-002, DIST-004, UI-002.1, UI-003.1, DOC-005, DOC-006, DOC-008, DOC-010, TASK-001, TASK-002, FOUND-002.2, TEST-002.

**Status:** Requested implementation and engineering checks complete; owner manual UI review and inherited data/map/export acceptance remain open. DEC-026 supersedes the earlier disclosure layout.

- Audited the Phase Three plan against the application and consolidated completed/pending work in [PROJECT_STATUS](./PRD.md#implementation-status-and-verification). Removed all three phase plans and supplementary discussion notes after retaining their decisions and remaining gates.
- Added a separate Data Sources card above Explore indicators with seven source-family/year pills derived from existing dictionary metadata. Replaced the overview chart/table with two graph cards using the verified all-management and state-government Tab-1 counts. They stack below 768 px; no values or years were invented.
- Removed the duplicate district-search panel, Home technical source/boundary/dataset-identity/indicator-definition sections, availability/omission/source-coverage disclosures, card Source/definition actions and duplicate disclaimer section. Removed the unused components/helper/styles and obsolete anchors. District map dropdowns/value links, 75 factsheets, analytics, comparison and shared exports remain.
- Moved factsheet/analytics/comparison downloads and factsheet explore actions inline with headings, with wrapping. Styled the footer with a navy theme fill and centered disclaimer/attribution.
- Preserved dictionary/registry metadata, withheld-binding rules, raw markers, inferred-unit labels, source periods and export omission reasons. Map limitations, provenance and the conflicting licence notices are recorded in the [boundary source record](./Data/boundary-source.md).
- Removed the application test suite, Vitest dependency/configuration, browser test-results directory, historical UI/preparation reports and Memory Bank Testing folder. Updated the lockfile and format command; pipeline/task integrity checks and their regressions remain. Retired the corresponding app-test deliverable in the existing task ID rather than inventing completion of manual UI acceptance.
- Reconciled documentation links, requirements/design overrides and the canonical task register, then regenerated all 32 task views. Existing source/manual acceptance statuses were not promoted.
- Verification passed: `npm run lint` (no warnings/errors), `npm run typecheck`, `npm run format:check`, `npm run build` (92 generated entries), and `py -3.11 tasks\render_tasks.py --check`. Prebuild verified 124,755 observations across 104 partitions, two byte-identical extractions and 274 explicit omissions; the dataset remains partial.
- Read-only checks of production HTML verified source-card ordering, seven source/year pills, both management chart cards, no overview table, requested section removals and no obsolete anchors. Filesystem/lockfile checks verified retired files and Vitest removal; both public licence notices match their originals. These are structural checks, not browser/manual UI acceptance.
- No browser automation, dependency upgrades, deployment or source-workbook edits were performed. Lockfile synchronization emitted existing ESLint-plugin peer-range warnings; lint and the build nevertheless passed.

## Entry 47: Apply the owner's compact UI review changes

**Task_IDs:** HOME-001, HOME-002, HOME-003, STATE-001.2, STATE-002, UI-002.1, UI-003.1, UI-003.2, LAYOUT-002, DOC-006.

**Status:** Requested presentation changes implemented locally under DEC-027; owner manual UI acceptance and inherited source/map/export/release gates remain open.

- Removed the preview badge, Home introduction and Home breadcrumbs. Non-Home pages now show a Back-to-Home action and pill navigation. Source/year pills are compact, colourful and placed beneath the hero heading, retaining dictionary-derived periods.
- Filled controls with the theme colour and white text, retaining distinct selected-tab styling. Explore indicators includes "click to open". Removed repeated card source/inferred-unit notes and separate Number labels; non-count KPI units, including `%`, sit beside values. Canonical statuses, raw markers, source periods and complete exports are unchanged.
- Removed graph gridlines and repeated subtitles. School and analytics bars use the shared six-colour palette and numeric labels; signed analytics axes, missing-value explanations and history gaps remain.
- Expanded the district SVG to fill its card without the old width/height cap. Removed map indicator/district selectors, legend, value list, district count and explanatory paragraph. All 75 canonical map links, accessible labels and focus/hover values remain. Unchanged licence notices are linked in the footer; canonical boundary documentation/approval records retain limitations.
- Embedded state highlights use six columns from 1200 px, three from 768 px, two from 480 px and one below, with responsive text and in-flow wrapping period pills. Removed only the embedded standalone school-level and PGI summary panels; district school/PGI content, published topic tables and full exports remain.
- Updated current status, requirements/acceptance overlays, related design/map documentation and four existing task descriptions/criteria; regenerated all 32 task views. No task acceptance statuses were promoted.
- Engineering gates passed: lint, type checking, formatting, production build (92 generated entries), task renderer consistency and all 12 task-renderer regressions. Build precheck verified 124,755 observations across 104 partitions and two byte-identical extractions, with 274 explicit omissions.
- Read-only production HTML checks verified seven hero source pills, requested removals, ten topic links, two graph containers, all 75 canonical map destinations, compact state cards with inline percentages, retained district school/PGI content and footer licence notices. These structural checks are not rendered-chart, responsive, keyboard or manual UI acceptance.
- The final build automatically retried several district prerenders after the 60-second threshold, then successfully generated all 92 entries. No timeout settings or unrelated rendering/data behavior were changed.
- No dependencies, workbook/generated-data edits, browser automation, deployment or unrelated processes were involved.

## Entry 48: Apply the additional card, indicator-dialog and analytics UI review

**Task_IDs:** HOME-001, UI-002.2, UI-002.3, UI-003.1, UI-003.2, STATE-002, DIST-002, FILTER-001.3, FILTER-001.4, FILTER-002, EXPORT-005, EXPORT-006, LAYOUT-002, DOC-006.

**Status:** Requested implementation and engineering validation complete under DEC-028. Owner manual UI/keyboard/responsive review and inherited source/map/export/release acceptance remain open.

- Kept UDISE+ 2025-26 first in the hero source pills and added State/District/both availability from integrity-checked dictionary bindings and published table counts. No availability or period was inferred from source names.
- Aligned card headings/icons and period pills in wrapping rows across overview, map, factsheets, analytics charts, history and comparison. Factsheet highlights now use one/two/four columns at base/480/1200 px. Numeric chart Y-axis labels are hidden; category labels and bar values are bold. Existing colourful bars, signed analytics axes and history gaps remain.
- Replaced expandable topic sections with one/two/three-column topic cards at base/768/1200 px. Used-source pills accompany Explore Indicators buttons opening installed Base UI modal dialogs with full topic/source tables, labelled close controls and viewport-constrained scrolling. Dialog keyboard/focus behavior still requires owner review.
- Combined non-Home breadcrumb context into one Uttar Pradesh-to-current-page arrow pill beside Back-to-Home. Home breadcrumbs remain absent.
- Replaced analytics Indicator/Breakdown/category-tuple controls with Category, geographic State/District Report Type, source-specific Report Year and District-only Select District. Dependent options use actual published observations. Category keeps workbook provenance distinct; WB-IN data is never offered as district data. Existing valid indicator/dimension links show all breakdowns; linked indicator periods are retained unless a year is explicitly selected.
- Tables and three-column desktop chart grids now include all published breakdowns and observed dimension tuples for the selected table/year/geography. Counts omit Number labels; percentage values carry `%`, other non-count units remain, and missing markers are explicit. Location cells are plain text; compact sorting remains. Only District reports have a final Actions column with Open Factsheet links. The analytics map retains an explicitly titled single source breakdown rather than overwriting district values with multiple measures.
- Removed the analytics heading/export panel, retaining only standalone Download PDF and Download CSV controls. Removed dictionary download actions and the dictionary CSV helper globally. The internal dictionary, registry, raw values/markers, source hashes, inferred-unit metadata, withholding rules, disclaimer and export omission reasons remain. Analytics exports match all filtered observations; factsheet and comparison data scope is unchanged.
- Updated current status, requirement/acceptance overlays, related design/module/export documentation and six existing task records; regenerated all 32 task views. No task acceptance statuses were promoted.
- Passed lint, type checking, source formatting, production build (92 generated entries), task-renderer consistency and all 12 renderer regressions. Build precheck verified 124,755 observations across 104 partitions and two byte-identical extractions, with 274 explicit omissions.
- Read-only result-shape/static-markup assertions verified 18 State school-profile observations, 1,350 all-district observations across 18 charts, 18 single-district observations, matching export row counts, all published Lalitpur enrolment categories without inventing its absent block, legacy 2022-23 PGI links, invalid URL feedback, PARAKH/finance periods, inline units/raw markers, plain locations, District-only actions and source-pill order/availability.
- Production HTTP checks returned 200 for Home, Lucknow, State/all-district analytics, historical PGI and invalid-filter routes. Structural checks verified dialog triggers, revised grid classes/filters, conditional district selection, retained district school content, all 75 Home map links and removed dictionary controls. These checks do not certify rendered charts, modal keyboard operation or responsive/manual UI acceptance.
- The build retried district prerenders after the existing 60-second threshold, then successfully generated all 92 entries. No timeout settings were changed.
- Stopped only the temporary production-verification server; the existing localhost service was left untouched. No dependencies, source workbooks, generated data, browser automation or deployment were changed.

## Entry 49: Group analytics breakdowns into columns and simplify indicator controls

**Tasks:** UI-003.1, UI-003.2, STATE-002, DIST-002, FILTER-001.3, FILTER-001.4, FILTER-002, EXPORT-005, EXPORT-006, DOC-006.

**Status:** Requested implementation and engineering validation complete under DEC-029. Existing task acceptance statuses remain unchanged; owner manual UI/keyboard/responsive review and inherited source/map/export/release gates remain open.

- Removed Explore indicator links from every state/district highlight card. Topic-card Explore Indicators dialogs and their navigation remain.
- Analytics now opens Table by default. Table/Chart and PDF/CSV share a wrapping toolbar. The active view is theme-filled and bold; inactive tabs are outlined. Comparison retains its Chart default.
- Renamed Category to Indicators and removed duplicate sheet choices and workbook suffixes. State prefers an eligible WB-IN source and District WB-UP; explicit valid source-table links retain their source. Report-type changes prefer the corresponding source for the same indicator. Dependent year/district options, legacy indicator periods and invalid-URL feedback remain.
- Pivoted published breakdowns into source-ordered columns with hierarchical shared headers. Rows preserve distinct location, period, observed dimension tuple and estimate qualifier. Removed the Categories column, rounding caption and source checkbox. Every value shows source/status/workbook/sheet/cell/unit metadata by default; missing intersections explicitly say not reported. Location sorting and District-only factsheet actions remain.
- Shared layout helpers group sibling breakdown charts only within the same source, parent header, unit, value type, period and observed dimensions. Category labels distinguish breakdowns and locations, with additional height for long labels. Signed numeric axes, categorical labels, same-definition histories and explicit missing markers remain.
- Analytics PDF charts use the same compatible groups rather than passing mixed-unit rows to a single chart. Multi-breakdown PDF labels identify both geography and breakdown where needed. CSV remains long-form at original precision; source values, omitted bindings, disclaimer and provenance are unchanged.
- Updated current status, decision, requirements/acceptance overlays, component guidelines, filter/export docs and the Memory Bank index. No canonical task-register statuses were promoted; all 32 generated task views remain current.
- Final validation passed: lint, type checking, source formatting, production build with 92 generated entries, and task-renderer consistency. The source-guarded build verified 124,755 observations across 104 partitions and two byte-identical extractions, retaining 274 explicit omissions.
- Read-only data/result-shape checks verified unique pivot cells and homogeneous chart groups for all 124,755 observations. Static markup checks verified Tab-8's 27 values in one row with grouped headers and six charts; deduplicated indicator choices; default Table/inline actions; removed caption/checkbox/Categories; visible source details; 1,350 all-district Tab-1 values across four charts and 75 factsheet action rows; legacy PGI periods, invalid filters, raw markers and highlight cleanup.
- Generated real PDFs for WB-IN-T8 (27 export rows, six chart groups, 21,702 bytes) and Lucknow WB-UP-T1 (18 rows, four chart groups, 15,663 bytes). CSV outputs retained indicator IDs and the disclaimer. These checks do not certify rendered chart layout, responsive behavior, keyboard operation or exhaustive PDF fidelity.
- No dependencies, source workbooks, generated datasets, services or deployment settings were changed. No browser automation was run.

## Entry 50: Apply final chart, map, factsheet and table cleanup

**Task_IDs:** HOME-002, HOME-003, STATE-002, DIST-002, UI-003.1, UI-003.2, EXPORT-005, EXPORT-006, DOC-006.

**Status:** Requested implementation and engineering validation complete under DEC-030. The tasks remain In Review for owner manual UI, clipboard, keyboard and responsive acceptance; inherited source/map/export/release gates remain open.

- Removed the Home district-map heading and period pill, while retaining the full illustrative map and 75 keyboard-focusable district links.
- Removed factsheet summary cards and the “All available indicators” heading. Removed indicator value counts and repeated table observation/source/cell/unit annotations while retaining inline units, estimate qualifiers and raw missing markers.
- Added icon-only PNG-copy controls after chart-card year pills, for overview, analytics, history and comparison chart cards. Copy rendering uses an off-screen full-card clone, removes copy controls, adds the exact disclaimer/attribution and reports clipboard success or browser/rendering failure.
- Used light-blue All schools surfaces/bars and light-green State Government Schools surfaces/bars; chart-grid titles omit Uttar Pradesh, hide X-axis labels and use the exact State Government Schools heading. Unrelated chart series retain existing palette grouping.
- Replaced standalone Data notes panels with a conditional information-dialog control immediately before Download PDF. Topics with no notes show no icon.
- Updated DEC-030 and directly related project status, PRD, acceptance, component/export documentation and README text.
- Engineering validation passed: lint, strict TypeScript, Prettier, task-renderer consistency and production build. The build regenerated all 92 entries and passed the prebuild source-integrity check for 124,755 observations, 104 partitions and 274 explicit omissions.
- Targeted static assertions passed for 180 topic chart groups, default Table behavior, cleaned tables, factsheets, overview cards, 75 map links and conditional notes. Targeted clipboard assertions passed for PNG clipboard write, complete-card clone, legal footer, cleanup and explicit unsupported-access failure.

## Entry 51: Relocate Excel sources and compact indicator/dialog tables

**Task_IDs:** DATA-001.1, DATA-001.2, UI-003.1, UI-003.2, HOME-001, STATE-002, DIST-002, DOC-006.

**Status:** Requested implementation and engineering validation complete under DEC-031. Existing owner manual UI and inherited source/map/export/release acceptance gates remain open; task statuses are unchanged.

- Moved both root Excel sources directly into `memory-bank`. Verified both original SHA-256 values before and after the move; neither filename nor workbook bytes changed. The central source-integrity paths now feed the loader and Tab-1 extraction entry point. Updated workbook links, source-location documentation and the historical discovery path note. No Excel files remain at the root.
- Indicator pages and every state/district category dialog reuse the same hierarchical management-split tables. All Schools and State Government Schools are separate where reported, with redundant management headers removed. Other management records remain available; absent splits are explicitly named. Dialogs have no Categories column; source dimensions remain beside location labels.
- Source-matching count/percentage bindings share a cell as `count (percentage%)`, without deriving values. Unmatched percentage-only measures remain visible in parentheses. Matching preserves workbook, sheet, source reference period, location, observation period, estimate and dimensions; ambiguous matches remain separate. Raw markers and all PDF/CSV observations remain intact.
- Added black outlines to source/year pills, Explore indicators buttons, topic-card actions and breadcrumb pills. All indicator pages link the existing UDISE+ portal below the heading, identifying the supplied workbooks and supplementary tables. Replaced the Home heading with the exact requested text and removed its former eyebrow.
- Passed lint, strict TypeScript, Prettier, the task-renderer consistency check and six source-integrity/loader regressions. Production build generated all 92 entries. Prebuild verified immutable sources and two byte-identical extraction runs for 124,755 observations across 104 partitions, with the same 274 explicit omissions.
- Targeted static checks verified all 104 tables and 157 management/source sections retain every observation and binding, with 190 source-backed count/percentage column pairs. Rendered checks verified two Tab-1 tables with five value cells each, exact `12 (34%)` same-cell output, missing markers, percentage-only values, ambiguous matches and the built Home heading/eyebrow. No application test tooling or browser automation was added; owner manual UI review remains pending.

## Entry 52: Align overview, dialogs, district factsheets and Comparison

**Task_IDs:** HOME-002, UI-003.1, UI-003.2, STATE-002, DIST-002, COMP-002.2, COMP-002.3, COMP-003, EXPORT-006, DATA-007.2, DOC-006.

**Status:** Requested implementation and engineering validation complete under DEC-032. Existing In Review tasks and owner manual UI/source/map/export acceptance remain open.

- Removed Indicator topics and aligned the three remaining overview cards with responsive headings/counts. Renamed the first chart All Schools in Uttar Pradesh; copy icons are black without fill/border, and every dialog close control is white on red.
- Removed standalone district school-level, PGI-history and district/UP-reference panels. Published observations remain in topic dialogs/CSV; Comparison retains matching UP references.
- Shared management tables now use blue All Schools and green State Government Schools fills. Comparison reuses these hierarchical tables and source-matched count/percentage cells, defaults to Table, shows all breakdowns for the selected source year, groups charts compatibly and aligns downloads with the tabs.
- Disabled every PDF download button with an explicit design-pending explanation and no generation handler; CSV remains available. PDF templates and export provenance are retained.
- Passed lint, strict TypeScript, Prettier, task-renderer consistency and production build (92 entries). Prebuild verified immutable source hashes and two byte-identical extraction runs for 124,755 observations across 104 partitions, with 274 explicit omissions.
- Targeted production HTTP/server-rendered checks passed for Home's exact title/three-card count, absent district panels, Lalitpur's omission notice, management tables/source percentages/CSV enablement, categorical PGI/source-year selection and blocking duplicate/excess/invalid-period comparisons. All sampled Home/district/analytics/comparison PDF buttons were disabled. No browser automation or application test tooling was added.
- Initialized Git for the owner's requested main-branch publication; source workbooks, raw staging, dependencies, build outputs and machine-local handoff records are excluded. Git attributes prevent line-ending conversion of byte-verified generated data and boundary GeoJSON. No deployment or source-workbook publication is included.

## Entry 53: Repair Vercel's Windows-only prebuild failure

**Task_IDs:** DEPLOY-002.1, FOUND-003, DOC-006.

**Status:** Build repair and local engineering validation complete under DEC-033.
Hosted deployment, prerequisite acceptance and public-release rights remain
unverified; DEPLOY-002.1 remains In Review.

- Added Vercel configuration for `npm ci` and `npm run build:vercel`. The hosted
  build verifies committed publication files with Node before Next.js compilation,
  rather than invoking Windows `py` or requiring excluded workbooks/raw staging.
- The deployment gate checks all 104 unique table entries, content-addressed
  filenames, SHA-256 hashes, byte sizes, partition identities/counts and the
  factsheet/dictionary hashes. Missing or corrupt data stops the build.
- Kept the original local Python prebuild source-hash and two-run reproducibility
  gate unchanged. No source workbook, observation, marker, boundary or generated
  analytical payload was changed.
- Aligned ESLint to 9.39.5 and regenerated the npm lockfile. `npm ls eslint`
  reports a valid deduplicated peer tree without the ESLint 10 conflicts.
  npm still reports ESLint 9's upstream support/deprecation notice; no peer checks
  are bypassed. The supplied `cache-dir` warning is environment-injected, not a
  repository npm setting.
- Passed lint, TypeScript, application formatting, four deployment-integrity
  regressions, six source-integrity/loader regressions and 12 task-renderer tests.
  Regenerated task views and passed their consistency check.
- Passed a clean `npm ci` and `npm run build:vercel` using only tracked files,
  without source workbooks or raw staging: 124,755 observations verified and all
  92 route entries generated. The unchanged local `npm run build` also passed,
  including original source hashes and two byte-identical extraction runs with
  274 explicit omissions.
- Updated deployment settings, architecture, technical requirements, current
  status and README. No hosting credentials or private inputs were added.

## Entry 54: Official-inspired UP dashboard adaptation

**Task_IDs:** DOC-003, UI-001.1, LAYOUT-002, HOME-001, HOME-003, STATE-002, DIST-002, COMP-002.3, TEST-002, DOC-006.

**Status:** Local implementation and engineering validation complete under DEC-034; owner manual UI review and inherited data/map/PDF gates remain open.

- Updated theme tokens in `src/app/globals.css` (`#113689` navy summary band, `#082C7C` inner stat cards, `#FCF7EF` indicator cards, `#C2410C` featured card, `#D26900` focus ring) and verified all 44 WCAG 2.2 AA contrast pairs via `py -3.11 pipeline\validate_color_contrast.py`.
- Replaced the dark top header with a white masthead and pill navigation (`Home`, `Indicators`, `Compare districts`) in `src/app/layout.tsx` and `src/components/app-navigation.tsx`.
- Redesigned Home (`src/app/page.tsx`, `src/components/home-sections.tsx`, `src/components/summary-band.tsx`, `src/components/district-jump.tsx`) with the full-width district map and canonical district selector stacked above the navy summary band and 6 key indicator cards, preserved school-count charts, and bottom source/year pills.
- Kept Indicators (`/analytics/[topic]`) and Compare districts (`/comparison`) as separate routes with topic pill tabs and full filter/export controls.
- Redesigned District pages (`src/app/districts/[district_id]/page.tsx`, `src/components/factsheet.tsx`) with a district switcher, verified district summary band, explicit state-only GER notice, inline district-locked topic tabs (`src/components/inline-indicators.tsx`), and complete CSV export; removed unused `src/components/indicator-dialog.tsx`.
- Passed `npm run lint`, `npm run typecheck`, `npm run format:check`, `py -3.11 pipeline\validate_color_contrast.py`, `npm run build`, and `py -3.11 tasks\render_tasks.py --check`.

## Entry 55: Equity planning source-link verification

**Task_IDs:** DISC-001, DOC-006 (documentation follow-up only).

- Verified public downloads and their coverage for the equity planning draft. Recorded rural survey, historical-boundary and state-only limits, and kept unverified district gaps explicit.
- No data was imported, and no application code, source workbook or task status changed. Redistribution and implementation remain separate gates.

## Entry 56: Equity planning page

**Task_IDs:** LAYOUT-002, DIST-005, DOC-006.

- Added [Equity planning](./Modules/equity-planning.md) as a separate route with 12 published indicator lenses, the existing illustrative district map, state context, and a bottom availability table. Missing values are not ranked or zero-filled.
- `npm run lint` and the source-verified `npm run build` passed. No new data, dependencies, or task-status changes; manual UI review remains with the owner.

## Entry 57: Home-style cards for Equity Planning

**Task_IDs:** LAYOUT-002, INCL-001.3, FIN-001.3, DOC-006.

- Added eight cards using Home's shared indicator design. Moved the Inclusion and Finance reports out of Indicators and into [Equity Planning](./Modules/equity-planning.md), preserving report filters, downloads and legacy links.
- Lint and the source-verified production build passed. No UI tests or dataset changes.


## Entry 58: Branching cards and chart-only reports on Equity Planning

**Task_IDs:** LAYOUT-002, INCL-001.3, FIN-001.3, DOC-006.

- Replaced the eight state cards with branching cards using official indicator names, filled icon sub-cards (levels, age groups, years, rural and urban households) and no `Tab-XX` labels. Inclusion and Finance reports now show charts only, with no table view or CSV/PDF download (see [DEC-037](./ChangeLog.md#dec-037-branching-cards-chart-only-reports-and-plain-language-equity-planning)).
- Removed the intro and link paragraphs, moved the source pill beside the indicator heading, reduced the status line size, simplified the map hint and rebuilt the availability section with plain-language status chips.
- Lint and the source-verified production build passed. No dataset changes; manual UI review remains with the owner.

## Entry 59: Source-index titles, complete CMS reports and section XLSX downloads

**Task_IDs:** INCL-001.3, FIN-001.3, EXPORT-004, EXPORT-006, LAYOUT-002, DOC-006.

- Updated [Equity Planning](./Modules/equity-planning.md) to 12 full-width branching report cards, one per row, with exact report names from each source workbook's index. Removed "only" from the card scope label.
- Included all five CMS reports and all 222 published UP metrics, with source-defined residence, level, gender, school-type and expense headings. Restored repeated Total headers collapsed by the canonical parser. All CMS bindings, values and periods were checked against the read-only workbook; all 12 displayed index titles match exactly. Both source SHA-256 values remain unchanged.
- Removed Open Inclusion/Finance links and their expandable chart/filter interface. Legacy analytics redirects now target the corresponding static section. Added section Download XLSX controls using lazy, pinned `write-excel-file` 4.1.1, preserving original numeric precision/units, markers, source provenance, omissions, disclaimer and attribution (see [DEC-038](./ChangeLog.md#dec-038-source-index-report-names-complete-cms-cards-and-section-excel-downloads)).
- Lint, typecheck, formatting and source-verified production build pass. Independent openpyxl round-trips verified the actual Inclusion (77 rows) and Finance (279 rows) XLSX outputs, plus formula-like text, negative numbers, blank/marker preservation and explicit non-finite-value failure. Production HTML checks confirmed all five CMS reports, source-ordered metric headings, 12 report cards, two XLSX actions and removed report links/interface. Dependency installation reports zero vulnerabilities.
- Source data, generated datasets and task statuses are unchanged. Owner manual UI/download review and inherited source/map/export acceptance gates remain open.

## Entry 60: Attachment-based AWP&B equity planning evidence

**Task_IDs:** LAYOUT-002, DIST-005, DOC-006.

- Added the attached analysis' top-15 district frequency list, explicitly described as a count across 120 indicators rather than an index, plus nine condensed AWP&B 2027–28 recommendation themes and selected PAB allocation/utilisation signals.
- Linked named districts to their existing factsheets where the supplied spelling matches the canonical district registry. The existing published-indicator explorer, report cards, generated observations and section exports are unchanged.
- Recorded attachment hashes and source limitations in the equity plan and decision register. PAB figures are identified as secondary-source reporting; redistribution rights and owner manual review remain open.

## Entry 61: Equity card and explorer presentation

**Task_IDs:** LAYOUT-002, INCL-001.3, FIN-001.3, DIST-005, DOC-006.

- Kept district names and map interactions in the indicator explorer on the page, styled male and female metrics blue and pink, placed the five parity levels in a desktop row, and labelled source-reported CMS expenditure averages. Removed the indicator-unavailability section while retaining individual no-data values and export omissions.
- Replaced the separate boundary-notice page and footer link with copyright and licence notices in a collapsible footer section, as agreed with the owner (DEC-040).
- Lint, typecheck, formatting, task-render verification and the source-verified production build passed. Production HTML checks covered the non-link map, five parity cards, average labels, retained notices and removed section. No source or generated data changed; owner manual UI review remains pending.

## Entry 62: Align equity explorer cards

**Task_IDs:** LAYOUT-002, DOC-006.

- Align the map and district-values cards in the same responsive grid row; keep the map hint below the cards and retain the scrollable district table.
- Lint, typecheck, formatting, task-render verification and the source-verified production build passed. Owner manual UI review remains pending.

## Entry 63: Equity report tables and explorer refinements

**Task_IDs:** LAYOUT-002, INCL-001.3, FIN-001.3, UI-002.3, DOC-006.

- Moved the map hint inside its card, limited the explorer to two responsive cards, and improved SVG district-label typography. Converted all Inclusion and Finance report cards to scrollable semantic tables with reported totals last and retained source values, periods and missing-value handling.
- Simplified the requested evidence copy while preserving the frequency count's exclusion and non-index caveat; source rights and PAB verification remain open in the project records (DEC-041).
- Lint, typecheck, formatting, task-register checks and the source-verified build passed; production HTML checks covered the report tables, total-column ordering, explorer structure and requested text removals. Owner manual UI review remains pending.

## Entry 64: Analytics controls and instant-navigation repair

**Task_IDs:** LAYOUT-001.2, LAYOUT-002, FILTER-001.3, FILTER-001.4, EXPORT-003, DOC-006.

- Removed shared breadcrumbs and Back from every page. Replaced the analytics topic-tab row with a Category dropdown immediately before Indicators, using the existing eight-topic catalogue and default topic destinations. District inline tabs are unchanged.
- Removed the analytics data-source header paragraph and shared disabled PDF button/design-pending notice. No PDF handler is enabled; CSV, Data notes, XLSX and export provenance are unchanged.
- Moved the analytics route's `params` read inside Suspense with a labelled loading fallback; `searchParams` remains suspended. Kept static topic generation and not-found handling without disabling instant-navigation validation (DEC-042).
- Lint, typecheck, source formatting, task-register validation and the production build passed. The prebuild verified immutable sources and 124,755 observations across 104 byte-reproducible partitions. Localhost HTML checks passed on School profile, Teachers, Comparison, Agra and Home for breadcrumb/Back/PDF removal; both analytics pages also passed Category-before-Indicators, selected-topic, removed-tabs/source-paragraph and retained-CSV assertions.
- No source/generated data or task statuses changed. Owner manual UI and client-navigation review remains pending.

## Entry 65: Homepage map size and clear district labels

**Task_IDs:** HOME-003, LAYOUT-002, DOC-006.

- Increased the Home map height cap from 620px to 700px and switched its bold district labels to Verdana without white strokes or text shadows (DEC-043). White text on the two darkest purple fills and navy elsewhere preserves contrast without a halo. Other maps retain their existing typography and sizing.
- Lint, typecheck, source formatting, task-register checks and the source-verified production build passed. All five label/fill combinations exceed 4.5:1 contrast (minimum 5.17:1). Production HTML/CSS checks verified all 75 district links, contrast-aware label colours, the 700px cap and the scoped halo-free font rules.
- Source observations, geometry, fills, exports and task statuses are unchanged. Owner manual visual/responsive/keyboard acceptance remains pending.

## Entry 66: Page-focused navigation and source availability

**Task_IDs:** DOC-006.

- Added page-focused investigation guidance and simplified the Memory Bank index.
- Recorded that the owner removed the source workbooks; source-verified local
  builds and data generation require the original hash-matching files.
- No application, source data, pipeline or task status changed.

## Entry 67: Retire supplementary task sheets

**Task_IDs:** TASK-002, DOC-006, DOC-007.

- Removed the supplementary generated task Markdown sheets and retained the
  canonical register and generated master view. The renderer now validates the
  register and writes only the master view; task statuses are unchanged.
- The production data, source-integrity checks and application are unchanged.

## Entry 68: Simplify the documentation entry points

**Task_IDs:** DOC-002, DOC-003, DOC-006, DIST-005.

- Consolidated the technical and deployment summary in TRD, added a concise
  design overview and indexed the main product, technical, design and module
  documents. Removed duplicated historical presentation overlays from the PRD.
- Retired the separate equity plan after preserving current page behavior,
  attachment hashes and evidence limitations in the equity module.
- Retained the source catalogues and supporting acceptance, decision, risk,
  design and deployment records. No application or data behavior changed.

## Entry 69: Organize data documentation

**Task_IDs:** DISC-001, DISC-004, DISC-005, DOC-006.

- Moved the discovery, indicator inventory and coverage summaries into Data;
  updated their links and the task register. Source catalogues and app data
  are unchanged.

## Entry 70: Reorder School Profile filters

**Task_IDs:** FILTER-001.3, FILTER-001.4, DOC-006.

- On School Profile, Report Type is first; District reports show Select District
  second, followed by Category, Indicators and Report Year. State reports omit
  the district selector. Other analytics topics retain their existing order
  (DEC-046).
- Selection behavior and report data are unchanged. Engineering checks and
  rendered State/District ordering were verified; owner manual UI review remains
  pending.

## Entry 71: Theme dropdowns and scrollbars

**Task_IDs:** FILTER-001.4, UI-002.1, DOC-006.

- Styled native select controls and supported picker popovers with the
  dashboard palette, rounded surfaces, selected/hover states and themed
  scrollbars; browsers without customizable native selects retain their
  platform control (DEC-047).
- Filter choices, keyboard semantics and report data are unchanged. Owner
  manual visual, responsive and keyboard review remains open.

## Entry 72: Align dropdown indicators

**Task_IDs:** FILTER-001.4, UI-002.1, DOC-006.

- Kept the customizable native select arrow inline and at the right edge of its
  control instead of wrapping it onto a second line. Non-customizable native
  select fallbacks are unchanged.
- Verified the filter panel in the browser; filter choices and report behavior
  are unchanged.

## Entry 73: Remove eyebrow paragraphs

**Task_IDs:** LAYOUT-002, UI-002.1, DOC-006.

- Removed `p.eyebrow` from analytics, Comparison, Equity Planning and factsheet
  headers, including the analytics loading fallback. Removed the now-unused
  eyebrow styles; page titles and substantive header content remain.
- No routes or report behavior changed. Owner visual and responsive review
  remains pending.

## Entry 74: Simplify Comparison result header

**Task_IDs:** COMP-002.3, UI-002.1, DOC-006.

- Removed the Comparison page's portal-source and source-explanation
  paragraphs, centered the empty/blocked notice, and moved CSV export controls
  beside the period pill (DEC-049).
- Source provenance remains in exports; comparison filters, rows and
  compatibility behavior are unchanged. Owner visual review remains pending.

## Entry 75: Keep the UP reference in Comparison

**Task_IDs:** COMP-002.1, COMP-002.3, UI-002.1, DOC-006.

- Made the UP reference unconditional and removed its checkbox. Comparison
  still waits for at least one selected district; the district form preserves
  the UP reference. Moved Report Year immediately after Indicators (DEC-050).
- The themed native dropdown remains in use. Comparison data, compatibility
  checks and export provenance are unchanged.

## Entry 76: Reflow Inclusion cards and remove XLSX action

**Task_IDs:** INCL-001.3, LAYOUT-002, DOC-006.

- Inclusion cards now use two columns on wider screens and one column on
  narrow screens. Removed the Inclusion Download XLSX button (DEC-051).
- Finance cards and their XLSX download, along with report data and provenance,
  are unchanged. Owner visual review remains pending.

## Entry 77: Arrange Finance cards in three columns

**Task_IDs:** FIN-001.3, LAYOUT-002, DOC-006.

- Finance cards now use three columns on wide screens, two columns at medium
  widths, and one column on narrow screens (DEC-052).
- Finance card content and the XLSX download are unchanged.

## Entry 78: Remove Finance XLSX action

**Task_IDs:** FIN-001.3, LAYOUT-002, DOC-006.

- Removed the Finance Download XLSX action. Together with DEC-051, neither
  Inclusion nor Finance exposes an XLSX download. The Finance grid and report
  data remain unchanged (DEC-053).

## Entry 79: Remove two Finance CMS cards

**Task_IDs:** FIN-001.3, LAYOUT-002, DOC-006.

- Removed the Finance cards for CMS Tables 10a and 10b from Equity Planning.
  The remaining Finance cards and published observations are unchanged
  (DEC-054).

## Entry 80: Increase district-values table height

**Task_IDs:** DIST-005, LAYOUT-002, UI-002.1, DOC-006.

- Increased the district-values table viewport to a responsive maximum of
  `min(40rem, 75vh)`. Scrolling, the sticky header, and district values remain
  unchanged (DEC-055).

## Entry 81: Remove Inclusion gender-parity card

**Task_IDs:** INCL-001.3, LAYOUT-002, DOC-006.

- Removed the Table 27 gender parity in enrolment card from Equity Planning's
  Inclusion section. Published observations and other routes remain unchanged
  (DEC-056).

## Entry 82: Horizontally scroll additional Finance cards

**Task_IDs:** FIN-001.3, LAYOUT-002, UI-002.1, DOC-006.

- Kept the Finance first-row grid intact and moved the additional CMS cards to
  a horizontal-scroll region that displays one card at a time (DEC-057).

## Entry 83: Place PAB evidence cards in one row

**Task_IDs:** LAYOUT-002, UI-002.1, DOC-006.

- Moved the eight PAB allocation and execution signals directly after the
  evidence introduction and made them a keyboard-scrollable horizontal row.
  Their labels and values remain unchanged (DEC-058).

## Entry 84: Wrap PAB evidence cards into a grid

**Task_IDs:** LAYOUT-002, UI-002.1, DOC-006.

- Removed horizontal scrolling from the PAB signal cards. Six cards appear per
  row on wide screens, with the remaining cards wrapping to the next row
  (DEC-059).

## Entry 85: Show source-ranked parameter evidence from the district map (2026-12-21)

- Removed the parameter-map-specific filters; the map defaults to the first
  published indicator. Map districts are clickable and keyboard-operable.
- Selecting a district displays only the parameter groups where the district
  is named in source Bottom 10 lists, with each indicator's source-list rank,
  cached value and period below the map legend. This is not a composite
  vulnerability score; inferred units and secondary-source limitations remain
  explicit.
- Updated the Equity Planning design, technical, module, data-coverage and
  current-status documentation. No source observations or generated data
  changed.
- Verified with 10 focused Node tests, lint, typecheck, formatting, the
  publication-verified production build, and browser checks for removed map
  filters plus click and keyboard district selection.

## Map legends and compact district evidence (2026-12-21)

- Placed each Home map's stretching legend alongside its red italic selection
  notice, with wrapping and reduced-motion support. Removed the parameter-map
  heading and pills while retaining the indicator, source, direction and
  inferred-unit caveats in a plain note.
- Compacted the selected district's parameter evidence into themed groups using
  the existing parameter accents. Source-listed ranks, values and periods are
  unchanged.
- Lint, typecheck, formatting, 20 focused Node tests and the
  publication-verified production build passed. Browser checks verified
  inline legends at 1440px, wrapping and reduced motion at 320px, and
  keyboard selection with parameter accents. Owner manual UI and source
  regeneration remain open.

## Refine Equity Planning evidence presentation (2026-12-22)

- Added red styling to the priority summary and thicker borders to the two
  Home cards. Removed the parameter-map prompt and empty-state prompt.
- The selected district is bold beside a pulsing factsheet link; the subtitle
  and membership count share a row. The evidence panel has a thicker red
  border, a slightly wider table and inline values. Each distinct source is
  listed once per parameter group, without numbered per-indicator references.
- Lint, typecheck, formatting, 10 focused map/equity tests, and the
  publication-verified production build passed. Browser checks at 1440px and
  320px verified the red styling, link, inline values, removed prompts,
  responsive layout and reduced-motion behavior.
- A broader focused run had one unrelated stale assertion expecting source
  ranks from `getDistrictBottomTenParameters`; its current return type does
  not include ranks. The other 19 tests passed. Owner manual UI review remains
  open.

## Rename Dropout Retention display label (2026-12-22)

- Changed the user-facing label to "Dropout & Retention" across the Home theme
  pill, map evidence and parameter selector, and district factsheet navigation
  and card heading.
- Preserved "Dropout Retention" as the source parameter key used by data and
  filtering. Updated the display-label mapping test.
- The label mapping test, lint, typecheck, formatting and
  publication-verified production build passed. Browser checks confirmed the
  new text in Home and district factsheets, with no old label visible in those
  UI elements.

## Present district evidence as indicator cards (2026-12-22)

- Replaced the selected-district evidence list rows with matching-height cards
  in three columns. Centered each heading, bold district value and UP/direction
  pills; removed the "Value:" prefix and added an up/down arrow to the
  "Worse when" pill.
- Kept the cards within the existing evidence-height cap. Indicator values,
  UP references, source directions and selection behavior are unchanged.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Browser checks at 1440px and 320px confirmed three columns, matching
  132px heights, centered values, both arrow directions and no card overflow.
  Owner manual UI review remains open.

## Keep equity indicator details complete and compact (2026-12-22)

- Removed title clamping from selected-district evidence; full indicator
  titles now wrap without ellipses. Placed the UP pill beside the bold
  indicator value, tightened the direction-pill spacing and retained matching
  card heights.
- Applied the value/UP-pill and arrow-direction presentation to the View all
  120 indicators dialog and district factsheets. The dialog shows five cards
  per row on wide screens and adapts to narrower screens.
- Browser checks verified 49 selected-district cards at 1440px and 320px,
  all 120 dialog cards with five columns at 1440px, and all 120 district
  factsheet cards at desktop and phone widths. Full titles, inline UP values,
  direction arrows and compact card spacing were confirmed. Lint, typecheck,
  formatting, whitespace checks and the publication-verified production build
  passed. Owner manual UI review remains open.

## Collapse and align district parameter groups (2026-12-22)

- Collapsed selected-district indicator card cells by default and added
  keyboard-operable parameter toggles with `aria-expanded` and `aria-controls`.
  Parameter names align left; counts and source pills align right, followed
  by a downward chevron in a red-bordered circle that rotates when expanded.
- Lint, typecheck, formatting, whitespace checks and the publication-verified
  production build passed. Browser checks verified all parameter groups start
  collapsed, keyboard activation expands and collapses cards, header metadata
  aligns consistently, the chevron rotates, and the 320px layout has no
  horizontal overflow. Owner manual UI review remains open.

## Decision register (consolidated)

This historical register preserves the decision IDs, approval states, alternatives and consequences recorded in the former standalone decisions document. The entries are historical records; current implementation and acceptance status are maintained in the PRD.

### DEC-001: Phase One scope is documentation (milestone M0) only

- **Decision:** Phase One is the initial documentation stage (milestone M0). It produces discovery, the Memory Bank, and the task register. It contains no application code.
- **Alternatives considered:** Starting dashboard code in parallel with documentation. Rejected: the plan's approval boundary gates implementation on documentation acceptance.
- **Consequences:** At the time of this Phase One decision, no `package.json` or application source existed. DEC-021 later authorized the full local Phase Two implementation run; task statuses change only when their evidence is verified.
- **Status:** Accepted for Phase One.

### DEC-002: English first; Hindi deferred

- **Decision:** The interface and documents are in English. Hindi is deferred.
- **Alternatives considered:** Bilingual interface from the start. Deferred to keep the first milestone scoped (plan §2, NFR-014).
- **Consequences:** Text is written in English. Non-ASCII district and source text must still render correctly in exports (see [TRD](./TRD.md)).
- **Status:** Accepted for Phase One.

### DEC-003: UP-only UI scope; verified UP observations eligible from both workbooks

- **Decision:** The dashboard covers Uttar Pradesh and its districts only. Inventory both workbooks; verified UP observations from either workbook are eligible. No national or other-state dashboard, filter entity or comparison is in scope.
- **Alternatives considered:** A national dashboard using the state workbook. Rejected by the confirmed scope (plan §2). The presence of India and other-state rows does not authorise national comparisons.
- **Consequences:** The earlier blanket exclusion of all 57 WB-IN tables is corrected. Verify grain, period, unit, definition and source precedence before using their UP rows; do not relabel state values as district data.
- **Status:** Accepted direction; explicitly confirmed for the next Phase Two run on 2026-12-03 (DEC-021). Catalogue/mapping corrections remain to implement.

### DEC-004: One-click PDF via browser-side lazily loaded `@react-pdf/renderer`, pending a spike

- **Decision:** One-click PDF downloads use a browser-side, lazily loaded `@react-pdf/renderer` with dedicated A4-landscape templates and a direct Blob download. A print dialog is not acceptable. The approach must be validated in a focused spike before production work (OQ-005).
- **Alternatives considered:** Print / "Save as PDF" (rejected: the confirmed requirement excludes it). A screenshot of the dashboard (rejected: the plan prefers vector text, tables and pagination). A server-side renderer (deferred by DEC-005).
- **Consequences:** Pagination, chart fidelity, font embedding and bundle size are unverified (RISK-002). Chart DOM output from Recharts cannot be assumed to render inside a PDF document, so chart series must be prepared as semantic data.
- **Status:** Pending spike. Pass criteria are owned by OQ-005.

### DEC-005: Client-only exports initially (no runtime browser or server service)

- **Decision:** CSV and PDF exports run in the browser at first. There is no runtime browser-automation or export server.
- **Alternatives considered:** A server-side PDF service or headless-browser rendering. Deferred because it would diverge the Vercel and Docker runtimes and adds a service.
- **Consequences:** Export size and performance limits must be measured in the spike. If the spike fails, an alternative must be recorded as an approved ADR, not a print-dialog fallback (plan §7).
- **Status:** Proposed.

### DEC-006: Unsupported sections hidden with an availability summary; never silently removed

- **Decision:** Sections that the data cannot support are hidden, and an availability summary explains each omission. Context is never removed without a visible explanation.
- **Alternatives considered:** Showing empty charts for unsupported sections (rejected: misleading). Removing sections silently (rejected: confirmed requirement).
- **Consequences:** Every factsheet needs an omissions summary (FR-021). The coverage matrix must drive these decisions (FR-025).
- **Status:** Accepted for Phase One.

### DEC-007: Stack direction

- **Decision:** Next.js App Router, React, TypeScript, Tailwind, shadcn/ui, Lucide, Recharts, Python/openpyxl for build-time extraction, static JSON, GeoJSON, Vercel and Docker.
- **Alternatives considered:** Other frameworks were not analysed in the Phase One record. The direction was confirmed by the user (plan §2).
- **Consequences:** The Next.js/React application and Python/openpyxl Tab-1 pipeline are implemented in a limited scope. Other stack components and the map/PDF library choices remain open as tracked separately (OQ-004, DEC-004).
- **Status:** Accepted direction; current partial implementation is recorded in [PROJECT_STATUS](./PRD.md#implementation-status-and-verification).

### DEC-008: Static JSON from a build-time pipeline; no database, auth or live ingestion

- **Decision:** A build-time Python/openpyxl pipeline writes static JSON. There is no database server, authentication service, live ingestion, or external API.
- **Alternatives considered:** A database-backed API. Rejected by the current scope (plan §7). Static JSON with partitioning (see [TRD](./TRD.md)).
- **Consequences:** The pipeline must be rerun when sources change. The JSON partition threshold is not set and must be measured in Phase 2 (plan §7).
- **Status:** Proposed.

### DEC-009: Internal stable district IDs (`dist-<slug>`); no LGD or UDISE code joins claimed

- **Decision:** Each of the 75 canonical districts has an internal ID `dist-<slug>`. No official LGD or UDISE code is assigned or joined.
- **Alternatives considered:** Using official LGD codes. Not available in the verified baseline (OQ-003).
- **Consequences:** Map joins and external data joins must use the internal IDs and a reviewed crosswalk (see [OPEN_QUESTIONS](./PRD.md#open-gates)). Note: the alias CSV reuses these IDs for six alias rows, so uniqueness holds on the composite key (see [DATA_DICTIONARY](./DATA_DICTIONARY.md)).
- **Status:** Accepted for Phase One.

### DEC-010: Six PARAKH spelling aliases are explicit reviewed mappings

- **Decision:** Six PARAKH spelling variants (Tab-41 to Tab-44) are explicit mappings to canonical districts: Barabanki to Bara Banki; Kushi Nagar to Kushinagar; Maharajganj to Mahrajganj; Sant Kabeer Nagar to Sant Kabir Nagar; Shravasti to Shrawasti; Siddharth Nagar to Siddharthnagar.
- **Alternatives considered:** Fuzzy matching. Rejected: mappings must be explicit and reviewed.
- **Consequences:** These are variant spellings, not six missing districts. The six source labels have been checked against workbook cells and the mappings are approved; the alias CSV records this status. Canonical district rows have a separate human-review status.
- **Status:** Accepted for Phase One.

### DEC-011: Table-specific header paths; no global forward-fill of merged headers

- **Decision:** Header paths are built per table. Merged header cells are not forward-filled across the sheet.
- **Alternatives considered:** A global forward-fill rule. Rejected: merged headers differ by table, and a global rule can merge distinct indicators.
- **Consequences:** Duplicate header paths require explicit source context and are never silently resolved (RISK-006). The original 96 same-sheet duplicates now have source-backed subheader or year/estimate context; future unsupported duplicates remain blocked.
- **Status:** Accepted for Phase One.

### DEC-019: Earlier foundation-first implementation sequence (historical)

- **Decision:** The earlier run implemented task tooling, the UP Tab-1 pipeline and a minimal Next.js slice. Map and PDF were not implemented. This records the actual sequence, not an owner-approved reduction of the full scope.
- **Alternatives considered:** Building all pages and the map in one run. Rejected: no licensed boundary source was supplied, the PDF spike has not run, and the plan requires every topic to be backed by verified data.
- **Consequences:** Phase Two is incomplete. Only the Tab-1 slice is implemented. The plan's Section 15 completion rules still apply.
- **Status:** Historical interim sequence; superseded as execution guidance by DEC-021.
- **Reference correction (2026-12-03):** This continuation entry previously reused DEC-012, which belongs to raw-marker preservation. The claim that scope was unanswered is corrected: the full local dashboard had been requested. Preserve older changelog entries as historical records.

### DEC-020: A2 product-contract defaults for Phase Two

- **Decision:** Follow the [current status and verification policy](PRD.md#implementation-status-and-verification): PGI state distributions remain separate from district categorical histories; verified WB-IN UP observations are eligible; ten topic routes are required.
- **Alternatives considered:** Treating the interim implementation sequence as a permanent scope cut, or excluding all WB-IN rows. Rejected by the owner-confirmed full local scope.
- **Consequences:** These defaults are not verified against the catalogues. The known catalogue defects (indicator IDs, type/unit errors, table extents) remain open, and no binding may be labelled verified until corrected.
- **Status:** Direction approved by the owner on 2026-12-03 (DEC-021); not a verification claim for any source binding.
- **Reference correction:** This entry previously reused DEC-013, which retains its original hosting meaning below.


### DEC-012: Marker tokens preserved raw; never coerced to zero

- **Decision:** Source markers (`-`, `NA`, `na`, `Not available`, `*`, blank) are kept as raw tokens. They are never coerced to zero.
- **Alternatives considered:** Converting markers to zero or null without record. Rejected: it would create false observations.
- **Consequences:** Value fields are `number | string | null`, with a value-status reason (see [TRD](./TRD.md)). Only numeric cells are measures (see [DATA_DICTIONARY](./DATA_DICTIONARY.md)).
- **Status:** Accepted for Phase One.

### DEC-013: Vercel primary hosting; standalone Next.js output in Docker

- **Decision:** Vercel is the primary host. Docker uses a standalone Next.js output in a multi-stage, non-root image.
- **Alternatives considered:** `output: export` static hosting. The plan states this does not follow from static data.
- **Consequences:** Hosting access is unverified (RISK-012). Docker is unavailable in the current environment (RISK-009). Deployment is documented as planned.
- **Status:** Proposed.

### DEC-014: Comparison scope limited to district vs district and district vs UP

- **Decision:** Comparison is limited to district against district, and district against UP. Incompatible units, definitions and periods are blocked. State-level and national comparisons are excluded.
- **Alternatives considered:** Open-ended multi-geography comparison. Excluded by scope (DEC-003).
- **Consequences:** The multi-district selection limit is an open decision (OQ-001). No limit is invented.
- **Status:** Accepted for Phase One.

**Phase Two update (2026-12-03):** OQ-001 is resolved by the owner's approval of four selected districts plus optional UP reference (DEC-021). Comparison implementation and tests remain outstanding.

### DEC-015: Claymorphism is a surface treatment; WCAG 2.2 AA governs readability and focus

- **Decision:** Claymorphism is applied only as a surface style. Readability, contrast, focus indicators and semantic controls follow WCAG 2.2 AA (NFR-001 to NFR-004).
- **Alternatives considered:** Style-first design with accessibility as a later check. Rejected by the plan (§7).
- **Consequences:** Visual treatments that conflict with contrast or focus requirements are not allowed. See the design documents under [Designs](./DESIGN.md).
- **Status:** Accepted for Phase One.

### DEC-016: Task register CSV is canonical; Markdown task sheets are rendered views

- **Decision:** The task register CSV, in the exact plan §8 schema, is the canonical record. Markdown task sheets and progress summaries are generated views.
- **Alternatives considered:** Maintaining Markdown task sheets as the primary record. Rejected: it creates two ledgers that can disagree.
- **Consequences:** No tooling exists yet that renders Markdown views from the CSV or checks them for consistency. Until it does, the rule is a documented convention, not an enforced control.
- **Status:** Accepted for Phase One.
- **Cleanup update:** The owner retired supplementary rendered sheets; the
  register and generated master view remain. Earlier sheet lists are historical.

### DEC-017: `Estimated_Effort` is "Not estimated - capacity not established" for all tasks

- **Decision:** Every task's `Estimated_Effort` value is `Not estimated - capacity not established`. No effort, dates, schedules or delivery commitments are invented.
- **Alternatives considered:** Numeric estimates. Rejected: capacity has not been established (plan §8).
- **Consequences:** No schedule or percentage completion estimate is claimed.
- **Status:** Accepted for Phase One.

### DEC-018: Source-aware period selection (no universal 2025-26 filter)

- **Decision:** Each indicator carries its own reference period. A universal 2025-26 filter is not applied. PARAKH (assessment year 2024), CAMS, CMS (survey 2025, state-level), finance (2014-15 to 2022-23 and percentage series 2005-06 to 2025-26) and PGI (grades 2022-23 to 2025-26) are kept under their own periods.
- **Alternatives considered:** A single global year filter. Rejected: it would silently relabel periods (FR-023).
- **Consequences:** Period selectors must be constrained to registry-supported combinations. Cross-period comparison is blocked (RISK-014).
- **Status:** Accepted for Phase One.

### DEC-021: Full local Phase Two execution and localhost handoff

- **Date / owner:** 2026-12-03; project owner.
- **Related tasks:** FOUND-000, COMP-001, EXPORT-001.1, MAP-001.1, DOC-006, TEST-002, RELEASE-005.
- **Context:** The owner is using another agent to implement the plan and wants explicit tasks/subtasks, no routine one-task stopping, and a final localhost endpoint without deployment.
- **Approval evidence:** The owner selected "Complete the full local Phase Two scope without pausing after each task; approve the PDF spike, verified UP rows from both workbooks, PGI distributions, ten topic routes and four-district comparison plus optional UP" and "Leave the verified production localhost server running for me, then stop the agent; no deployment".
- **Boundary input:** The owner then explicitly requested fetching the UP map from the local NFHS project. The staged candidate and remaining evidence checks are in [boundary-source.md](./Data/boundary-source.md). The owner has not granted third-party rights or certified boundary vintage by pointing to a folder.
- **Decision:** On the next implementation instruction, execute the entire local runbook, update task evidence/status after verified subtasks, continue to the next ready task without routine approval prompts, and pass all local acceptance gates. Use four districts maximum plus optional UP reference. The PDF spike execution and pass criteria in plan section 11 are approved; feasibility must still be demonstrated.
- **Final action:** Start and verify the production localhost app on a free loopback port, run the final route/interaction/download checks, leave that tracked server running, report URL/process/stop instructions, then stop the agent. Persistent execution uses the tool's supported mechanism and required permission.
- **Exclusions:** No Docker/Vercel/deployment, Git operations, raw-workbook publication, credentials collection or unrelated features. A genuine unresolved external blocker requires an honest specific request after independent work; it does not permit a false full-completion claim.
- **Alternatives considered:** Stop after each small task; show only the Tab-1 demo; shut down the final server; continue into deployment. Rejected by the owner-confirmed endpoint.
- **Consequences:** FOUND-000 references this approval after documentation prerequisites pass; do not ask the owner the same scope/pace/default questions again. This documentation/acquisition run does not implement the approved application work.
- **Status:** Approved execution direction for the next implementation run; all implementation tasks retain their evidence-based statuses.

### DEC-022: Source-series local preview, measured exports and retained acceptance gates

- **Related tasks:** FOUND-004, DATA-004.1/004.2, DATA-007.2/007.3, DATA-008, EXPORT-001 to EXPORT-006, FILTER-001.3, TEST-002.
- **Decision:** Implement the authorised local application using manifest-approved UP observations only. Keep WB-IN/WB-UP source bindings separate, preserve raw precision and markers, and publish an explicit omission ledger rather than guessing conflicting values. Header-inferred units remain labelled inferred; full semantic acceptance stays open.
- **Data layout:** Content-addressed source-table partitions are loaded and integrity-checked on the server; only selected observations enter client components. The manifest is promoted last after schema/coverage/reconciliation checks and two identical extraction runs. This differs from the original full domain/grain/period hierarchy; DATA-007.2 remains In Review, not silently waived.
- **PDF shortlist:** Browser-side React PDF was authorised for the spike by DEC-021. Alternatives are DOM/canvas capture (fidelity/accessibility and pagination trade-offs), a server renderer (outside DEC-005), and browser print (rejected by DEC-004). The implemented lazy React PDF path produces real multi-page A4 landscape table reports with repeated context, page numbers and direct downloads. Chart-image fidelity and complete spike acceptance are not implied. Measurements are in [current status and verification policy](PRD.md#implementation-status-and-verification).
- **Map shortlist:** Native SVG for a small fixed dataset, Leaflet for a general interactive map, or MapLibre for a vector-tile map remain candidates. Bundle/licence assessment and final Developer-approved choice depend on the accepted boundary asset. No map dependency is added and no staged geometry is served.
- **Filtering:** Invalid URL state is visibly explained and replaced with canonical source filters through the installed Next.js native History API. Invalid comparison district selections are cleared rather than silently truncated into an output.
- **Consequences:** CSV and dictionaries remain independent of PDF readiness. Summaries and reports disclose omitted data, unsupported district content and source-specific periods. A working partial localhost preview is useful but is not full Phase Two or public-release acceptance.
- **Status:** Engineering implementation record under DEC-021. No new boundary/vintage approval, source definition, public rights or final Developer acceptance is asserted.

### DEC-023: Indicator-first language, owner-led UI review and gated SVG map

- **Related tasks:** FOUND-004, UI-002, UI-003.2, FILTER-001.3/001.4, FILTER-002, STATE-003, DIST-002 to DIST-006, MAP-001.1 to MAP-001.6, DATA-004.2, TEST-005 to TEST-008.
- **Owner direction:** Use indicator language instead of table codes, simplify upfront text and filters, use relevant icons, remove extra UI automation, leave UI testing to the owner, and defer deployment and test runs.
- **Interface decision:** Indicator names come from a presentation-only table-name catalogue; the observed registry still determines actual options and values. Codes remain in URLs, source details and exports. Separate category controls select only observed tuples and update dependent categories. UP and national report series retain their identities and source-specific periods.
- **Charts and factsheets:** Use the installed Recharts and Lucide packages. Charts have signed axes and table equivalents; source-supported matching histories have explicit missing gaps. PGI district histories use grade text, not scores. Factsheets/export include all currently published observations for the area, not withheld measures or invented state substitutions.
- **Map engineering proposal:** Native SVG instead of Leaflet/MapLibre: a fixed 75-feature local map needs neither tiles nor a new browser runtime dependency. Preserve polygon holes with even-odd paths and provide links, focus values, search, numeric bins, missing-data hatching and a list equivalent. This is an engineering choice awaiting Developer renderer approval, not a silently approved MAP-001.3 deliverable. Candidate raw size is 607,655 bytes; production bundle/payload measurement is deferred.
- **Map gate:** Shapely diagnostics verify 75 valid geometries, 79 structurally valid rings and no positive-area overlaps. Joins are 74 exact names plus one proposed Faizabad/Ayodhya crosswalk. Approval flags for notices, vintage limitation, source CRS, crosswalk and renderer remain false in [approval.json](../data/boundaries/approval.json). Geometry is not read/served while any gate remains false. A documented decision and clean hash-bound diagnostics are also required before enabling.
- **Verification direction:** Remove browser test files/configuration and Playwright/axe/pdfjs dev dependencies. Keep pipeline/Vitest coverage for a later pass. Run no automated tests or deployment for this request; compilation and a single dev-server readiness request are permitted engineering checks, not owner UI acceptance.
- **Consequences:** No claim that all 274 withheld bindings or 1,780 header-inferred units are resolved. Named source owners must provide missing definitions or conflict decisions. No third-party rights, vintage or source CRS approval is inferred.
- **Status:** Owner-approved UX/testing direction implemented; manual UI, full source semantics and map approvals remain open.

### DEC-024: Local illustrative NFHS map and completion verification

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** MAP-001.1 to MAP-001.6, STATE-002, DIST-002, DIST-003, EXPORT-002, TEST-002, TEST-010, DOC-006.
- **Approval evidence:** After requesting completion of the pending work, the owner explicitly answered "Approve local illustrative use with these limitations" to a boundary decision describing unknown administrative vintage/original CRS provenance, upstream 2022 versus derivative 2021 notices, the proposed name-only Faizabad/Ayodhya crosswalk and native SVG renderer.
- **Decision:** Enable the unchanged NFHS-source candidate for the local illustrative application, retain both notices and show limitations with a methodology link. Approval means acceptance of the stated limitations for local use, not verification of CRS provenance, current administrative boundaries, file-specific vintage or legal rights for public deployment.
- **Presentation:** Match NFHS framing, sequential purple colours, district labels, indicator selection and floating values. Keep UDISE+ source units, periods, categorical grades, raw markers and no-data patterns; never import NFHS analytical values.
- **Verification:** The current completion request authorizes retained data/unit checks, lint, compilation, formatting and production-build verification. Do not reinstall the removed browser automation stack. Owner-led UI/assistive-technology review and public deployment remain separate.
- **Status:** Local illustrative use approved; source-definition and public-release gates are not waived.

### DEC-025: Continuous Home, top navigation and Phase Three cleanup

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** HOME-001, HOME-002, HOME-003, STATE-001.1, STATE-001.2, LAYOUT-001.1, LAYOUT-001.2, LAYOUT-002, UI-001.1, UI-002.1, UI-003.1, DOC-006, DOC-008, DOC-010, TASK-001, TASK-002, TEST-002.
- **Authorization:** "start Phase 3 plan changes", followed by "proceed" and the explicit direction to remove district switching buttons, show dropdown filters/map below Overview charts/table and then State factsheet content.
- **Decision:** One scrolling Home, no Overview/Districts/State selector. Top navigation contains Home and Comparison only; ten icon-labelled analytics buttons stay in the first Home section. District and State landing content move into Home; individual district factsheets and shared downloads remain.
- **Migration:** Standalone district/state landing, Methodology and Downloads page implementations are removed. Exact legacy paths use temporary 307 redirects to Home/section anchors. Do not redirect individual district paths. Contextual data notes and stable definition/boundary anchors remain on Home.
- **Presentation:** Use human-readable source labels, top-right source-period pills, icons, button-styled actions and deterministic soft card fills. Unknown nonempty source-family labels are preserved; blank labels fail explicitly. Colour choices remain working defaults for owner review.
- **Verification:** Existing non-UI checks only: types, lint, formatting, focused source/helper regressions, task/document consistency and production build. No UI tests, browser automation, dependency installs/upgrades or deployment. Owner manual acceptance and inherited source/map/export gates are not marked complete.
- **Status:** Owner-approved composition implemented locally; engineering results are recorded in the changelog. Manual review pending.

### DEC-026: Owner-requested static dashboard simplification

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** HOME-001, HOME-002, HOME-003, STATE-001.2, STATE-002, DIST-002, DIST-004, UI-002.1, UI-003.1, DOC-006, DOC-008, DOC-010, TASK-001, TASK-002, FOUND-002.2, TEST-002.
- **Authorization:** The owner requested the attached section removals, separate Data Sources/year pills above Explore indicators, two school-count graph cards, inline heading actions, no Source buttons, theme-filled centered footer, phase-plan and test/document cleanup, and lint/build checks. Manual UI testing belongs to the owner.
- **Decision:** Remove Home's technical sources/boundaries/identity/definitions/omissions/duplicate disclaimer sections, the duplicate district-list panel, factsheet availability/source-coverage disclosures, and Source/definition actions. Keep published observations, missing-value explanations, inferred units, source-specific periods and all exports. The two overview charts use verified all-management and state-government Tab-1 counts, without an overview table.
- **Provenance and legal context:** The dictionary, canonical registries, withheld-binding ledger and export omissions remain intact. Concise illustrative-map limitations stay beside the map; both unchanged licence notices are served in a public text asset. The exact disclaimer and attribution stay in the footer and exports.
- **Documentation and checks:** Retire the three phase plans and supplementary discussion notes after consolidating their outcome/pending gates in PROJECT_STATUS. Remove application test files, Vitest dependency/configuration, historical UI/preparation outputs and Memory Bank Testing documents. Keep pipeline/task integrity validators and their regressions. Use lint, types, formatting, task-register checks and the production build; do not introduce automated UI testing.
- **Supersedes:** DEC-006's mandatory on-screen availability ledger and DEC-025's Home technical/definition anchors, and the overview-only table-equivalent requirement. Export omissions and no-fabricated-data rules are unchanged. Historical decisions/acceptance criteria are not claims of current UI acceptance.
- **Status:** Owner-authorized follow-up. Manual UI acceptance and inherited source/map/export/release gates remain open.

### DEC-027: Compact cards, labelled charts and map-only district discovery

- **Owner direction:** The owner's attached UI review requests remove the preview badge, Home introduction/breadcrumbs, repeated card source notes and chart subtitles; move source/year pills beneath the hero heading; fill buttons with theme colour and white text; label Explore indicators "click to open"; enlarge the map and remove its selectors, legend, value list and explanatory paragraph; show six responsive state highlight cards per desktop row; remove the embedded school-level and PGI summary panels.
- **Related tasks:** HOME-001, HOME-002, HOME-003, STATE-001.2, STATE-002, UI-002.1, UI-003.1, UI-003.2, LAYOUT-002, DOC-006.
- **Decision:** Home has no breadcrumb. Other pages have a Back-to-Home action and pill navigation. Source pills retain dictionary-derived periods. Charts have no gridlines or repeated subtitles; bars have palette colours and numeric labels. KPI units appear inline (including `%`), without redundant Number labels. State highlights use one/two/three/six columns at base/480/768/1200 CSS px, with wrapping text and in-flow period pills.
- **District interaction:** All 75 keyboard-focusable map links remain. Home retains verified all-management school counts for fills and focus/hover values, without indicator/district selectors, legend or duplicate links. The SVG fills the card width without the previous width/height cap. Analytics maps retain their selected series.
- **Provenance:** This is a presentation override, not source verification. Inferred-unit statuses, periods, raw markers, withholding rules and complete exports stay unchanged. Boundary limitations remain in the canonical boundary documentation and approval record, not map-card copy; unchanged licence notices remain linked in the global footer. Disclaimer and attribution remain.
- **Supersedes:** DEC-024/026's map-card disclosure/selector/legend/list presentation and repeated on-card source/unit-status notes, plus the embedded state summary panels. Dedicated district school/PGI content and all published topic tables/exports remain.
- **Verification:** Engineering gates only; owner manual UI/keyboard/responsive acceptance and inherited data/map/export/public-release gates remain open.

### DEC-028: Dialog indicators, geographic reports and inline card headers

- **Owner direction:** Show source-level availability with UDISE+ 2025-26 first; bold chart categories/value labels and remove numeric Y-axis labels; align card headings/icons and periods; use four desktop factsheet highlights and three topic cards per row; open all-indicator tables in dialogs with used-source pills; combine breadcrumb context into an arrow pill; remove dictionary download and the analytics heading/export panel.
- **Related tasks:** HOME-001, UI-002.2, UI-002.3, UI-003.1, UI-003.2, STATE-002, DIST-002, FILTER-001.3, FILTER-001.4, FILTER-002, EXPORT-005, EXPORT-006, LAYOUT-002, DOC-006.
- **Filters:** Category identifies a published source table. Report Type selects State or District geography, never relabels a national/workbook series as district observations, and offers only supported grains. Workbook provenance remains visible in Category options and separate in exports. Source-specific Report Year precedes the conditional Select District control. All published breakdowns and dimension tuples are shown; old indicator/dimension links remain entry points rather than hidden filters. An old indicator link retains its source period when no explicit year is supplied.
- **Results:** Charts use one/two/three columns at base/768/1200 px. Tables include breakdown/category context and inline units, with no Number label; raw markers remain explicit. Locations are plain text; compact sorting remains. Only District reports have a final Actions column with Open Factsheet links. The analytics map retains one explicitly titled source breakdown, never mixes multiple values per district.
- **Factsheets and navigation:** Highlights use one/two/four columns at base/480/1200 px. Period pills sit in the heading/icon row with natural wrapping. Topic cards use the chart-grid breakpoints; Explore Indicators opens an installed Base UI modal with labelled close, Escape/focus management, scrolling tables and used-source pills. Home breadcrumbs remain absent; other pages retain Back-to-Home beside a combined Uttar Pradesh arrow current-page pill.
- **Exports and integrity:** Only PDF and CSV actions remain. Dictionary download code is retired, not the integrity-checked internal dictionary or registry. All observations, withheld-binding rules, marker tokens, source periods, provenance, inferred-unit metadata, disclaimers and export omission reasons remain. No workbook or generated data is edited.
- **Supersedes:** DEC-027's six-column highlights and earlier separate breadcrumb pills, expandable topic sections, single-breakdown analytics filters and dictionary download presentation. Original source/map/export/manual acceptance gates remain open; engineering checks are not owner UI acceptance.

### DEC-029: Indicator-first controls and grouped breakdown columns

- **Owner direction:** Remove Explore indicator actions from all highlight cards; default analytics to Table; simplify Indicators choices without workbook suffixes; align downloads with Table/Chart; fill only the active view; remove the rounding caption, Categories column and source-details checkbox; show source details by default and turn breakdowns into columns with common headings. Update charts accordingly.
- **Related tasks:** UI-003.1, UI-003.2, STATE-002, DIST-002, FILTER-001.3, FILTER-001.4, FILTER-002, EXPORT-005, EXPORT-006, DOC-006.
- **Selection:** List each supported sheet once. Prefer WB-IN for State and WB-UP for District, falling back only to a published eligible source. Explicit valid source-table links retain their source. A report-type change selects an eligible source for the same sheet when possible. Provenance is not removed from observations or exports, and source variants are never merged.
- **Presentation:** Analytics defaults to Table; comparison retains its existing default. View tabs and PDF/CSV share a wrapping toolbar. Active tabs have a theme fill and bold text; inactive tabs are outlined. Source-table header paths become multi-level column headings in source-column order. Location, period, observed dimension tuple and estimate qualifier remain distinct row identities; missing intersections explicitly say not reported. Source/status/cell/unit details accompany each value by default. Sorting and District-only factsheet actions remain.
- **Charts and exports:** Sibling breakdowns share charts only within the same workbook, sheet, parent header, unit, value type, period and observed dimension tuple. Labels identify each breakdown and location; long labels receive additional vertical spacing. Signed axes, categorical labels, raw markers and same-definition history gaps remain. Analytics PDFs use those same homogeneous groups, avoiding mixed-unit chart errors; CSV remains long-form at original precision.
- **Boundary:** Highlight actions are removed, not topic-card dialogs or their navigation. No source workbook, generated dataset, withholding rule, source period, inferred-unit status or disclaimer changes. Existing source/map/export/manual acceptance gates remain open.

### DEC-030: Chart image copy and compact map, factsheet and table presentation

- **Owner direction:** Remove the map heading/year, factsheet summary cards, indicator-card value counts and All available indicators heading. Remove repeated table observation/source/cell/inferred-unit notes. Use All schools in light blue and State Government Schools in light green; omit UP from chart-grid titles and X-axis labels. Add icon-only card image copy after each chart year. Replace the standalone Data notes panel with an information icon before PDF only when notes exist.
- **Related tasks:** HOME-002, HOME-003, STATE-002, DIST-002, UI-003.1, UI-003.2, EXPORT-005, EXPORT-006, DOC-006.
- **Implementation:** Both overview chart surfaces and bars distinguish management. Analytics bar colours use actual management labels/dimensions; unrelated series keep their palette. Grouping, signed domains, numeric/category labels, history gaps and raw missing markers remain. Comparison retains its numeric axis. Map accessible labels and per-observation periods remain despite removing its visible heading/year.
- **Copy contract:** Lazily loaded browser-side `html-to-image` captures the complete chart card, expanding scrollable charts in an off-screen clone, excluding copy controls/feedback and appending the exact disclaimer/attribution. Clipboard PNG uses the browser image-write API; unsupported access, permission and rendering failures are logged and visibly announced, with no text-only success fallback. No export server or external image service is used.
- **Notes and provenance:** Existing topic notes open in an accessible Base UI dialog from the conditional information icon immediately before PDF. Inline non-count units and estimate qualifiers remain in tables; provenance and inferred-unit statuses remain in canonical metadata, PDF/CSV and source integrity checks. Topic dialogs, district reference tables and complete downloads remain despite removing summary cards.
- **Boundary:** Supersedes earlier highlight grids, visible per-cell provenance and palette-by-category rules for the two specified managements. No workbook/generated-data edits or source/map/export/manual acceptance promotion.

### DEC-031: Relocate source workbooks and share compact management tables

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** DATA-001.1, DATA-001.2, UI-003.1, UI-003.2, HOME-001, STATE-002, DIST-002, DOC-006.
- **Decision:** Perform the explicitly requested one-time move of both root Excel files directly into `memory-bank`, retaining original filenames/bytes and verifying reference hashes before and after. All extraction entry points reuse the central source paths. Filename-only catalogue/provenance identities remain unchanged; no workbook is published.
- **Tables:** Reuse one management-split hierarchical table implementation on indicator routes and all category dialogs. Separate source-reported All Schools and State Government Schools; retain other management records and tables without a management dimension, explicitly identifying absent splits rather than inventing observations. Remove dialog Categories columns while preserving dimension tuples beside location labels.
- **Values:** Pair count/percentage bindings only within the same workbook, sheet, reference period and unambiguous corresponding source header; row matching retains location, observation period, estimate and dimensions. Known header variants (Number/Percent, percent distribution, facility availability and female/single-teacher shares) are normalized for presentation only. Never calculate percentages, fill missing values or merge unrelated rates; standalone percentages remain visible in parentheses. Exports retain raw observations.
- **Presentation:** Black borders on source/year/topic-action pills; each indicator page links the existing UDISE+ portal below its heading and labels the supplied workbooks' supplementary content. Home heading is "A Closer view of Uttar Pradesh School Education"; remove the "Uttar Pradesh Education" eyebrow.
- **Boundary:** Supersedes earlier combined-management/dialog layouts only. Source/map/export/release gates and owner manual UI review remain open; no new dependencies or application test tooling.

### DEC-032: Align factsheets and comparison, pause PDF downloads

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** HOME-002, UI-003.1, UI-003.2, STATE-002, DIST-002, COMP-002.2, COMP-002.3, COMP-003, EXPORT-006, DOC-006.
- **Decision:** Remove Indicator topics from Home's statistics; align three remaining cards with responsive headings and bottom-aligned counts. Rename the All schools overview chart to All Schools in Uttar Pradesh. Chart-copy actions have black icons and no fill/border. Every dialog close control uses white text and red fill.
- **Factsheets/tables:** Remove the standalone district school-level, PGI-history and district/UP-reference panels. Preserve all published observations in topic dialogs and CSV exports, and matching UP references in Comparison. Shared tables use blue All Schools and green State Government Schools fills without changing management identities or fabricating missing splits.
- **Comparison:** Reuse the factsheet/analytics management tables and source-matched count/percentage cells, default to Table, and align exports with the Table/Chart toolbar. Show all source-table breakdowns for a source-specific Report Year. Legacy indicator links retain their source year; valid old dimension links no longer hide other published categories, matching analytics. Charts group only matching source, unit, value type, period and observed dimensions. Preserve four-district limits, optional same-source UP references, categorical grades, raw markers and visible invalid-selection blocking.
- **PDF pause:** Disable every Download PDF button and remove its generation handler from shared controls until the owner finalises the PDF UI. Show the reason beside the controls; keep CSV enabled for nonempty valid data and preserve PDF templates for later work.
- **Publication:** The owner explicitly requested committing and pushing to main at the supplied GitHub repository. Initialize the previously unversioned workspace, keep source workbooks/raw staging/machine-local handoff records excluded, and preserve byte-verified generated data/GeoJSON through Git attributes (no line-ending conversion). Do not imply deployment, source redistribution rights or closure of inherited acceptance gates.
- **Verification:** Lint, types, formatting, source-verified build, task-register checks and targeted server-rendered assertions; no new application test tooling or browser automation. Owner manual UI/keyboard/responsive acceptance remains open.

### DEC-033: Verify committed publication on Vercel without Python inputs

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** DEPLOY-002.1, FOUND-003, DOC-006.
- **Approval:** The owner supplied Vercel's failed build log and requested fixing deployment issues, then committing and pushing to main.
- **Decision:** Configure Vercel to install with `npm ci` and run `npm run build:vercel`. A Node-only check verifies all 104 committed content-addressed partitions, factsheets and dictionary before Next.js compilation. The normal local build keeps its full Python source-hash and two-run reproducibility checks.
- **Alternatives:** Replacing `py` with `python3` alone cannot work because the source workbooks and raw staging are excluded from Git. Uploading private inputs, installing Python on Vercel, or silently skipping all validation is unnecessary and rejected.
- **Dependencies:** Use ESLint 9.x, the common supported peer range of the installed Next.js plugins, rather than suppressing ESLint 10 conflicts with install flags. Its upstream support notice is a separate tooling lifecycle limitation.
- **Boundary:** Commit regenerated outputs only after local source validation. Hosted payload integrity is not full source/semantic acceptance. No source inputs are published and no redistribution rights, account access or successful hosted deployment are implied.

### DEC-034: Official-inspired UP dashboard adaptation

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** DOC-003, UI-001.1, LAYOUT-002, HOME-001, HOME-003, STATE-002, DIST-002, COMP-002.3, TEST-002, DOC-006.
- **Decision:** Adapt the official UDISE+ Uttar Pradesh dashboard hierarchy with independent branding and verified data across Home (`/`), 75 canonical district pages (`/districts/[district_id]`), separate analytics topic routes (`/analytics/[topic]`), and the separate district comparison route (`/comparison`).
- **Home & District composition:** On Home, stack the enlarged SVG district map and canonical district selector full-width above the deep-navy summary band (Schools, Teachers, Students) and six cream/featured key education indicator cards using only verified bindings. Preserve the two school-count charts, shift the source/year pills to the bottom of Home, and link Indicators (`/analytics/school-profile`) and Compare districts (`/comparison`) from the white masthead pill navigation. District pages lock geography to their route, provide a district switcher, show explicit state-only notices for non-district indicators (such as GER), embed inline 10-topic tabs, and retain complete district CSV exports.
- **Boundary:** Retains all source-integrity, raw-marker, disabled-PDF, and owner manual UI review gates.

### DEC-035: Equity planning page

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** LAYOUT-002, DIST-005, DOC-006.
- **Decision:** Add a separate `/equity-planning` page and masthead entry using the existing publication and canonical district map. Show one indicator at a time without constructing an equity index, and keep state-only context separate.
- **Availability:** List unavailable indicators and concrete reasons at the bottom of this page. This is a page-specific exception to DEC-026; existing routes keep their presentation. Preserve raw missing-value markers and do not load newly verified external files while source-use and redistribution questions remain open.
- **Verification:** Lint and the source-verified production build only; the owner handles manual UI review.

### DEC-036: Inclusion and Finance move to Equity Planning

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, DOC-006.
- **Decision:** Share Home's indicator cards with Equity Planning, add state-only Inclusion and Finance cards, and move both complete reports from Indicators to the Equity Planning page. Old report links redirect with their filters, and district factsheets and comparison retain their existing topics and coverage.
- **Data:** Keep budget estimates, survey periods, source units and state grain explicit. No new sources, revisions to source values or changes to the bottom district availability section.
- **Verification:** Lint and source-verified production build only; owner manual UI review remains pending.

### DEC-037: Branching cards, chart-only reports and plain-language Equity Planning

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, DOC-006.
- **Decision:** Replace the eight Home-style cards with branching cards: one parent card per indicator, using the official indicator names already used in the Indicators selector, with filled sub-cards and icons by level, age group, year or rural/urban households (separate Rural, Urban and All households cards for household spending). Remove source sheet labels (`Tab-XX`) from visible text. The Inclusion and Finance reports on this page show charts only, with no table view and no CSV/PDF download; data notes remain. Remove the page intro and anchor-link paragraphs, put the source pill beside the indicator heading, shrink the status line, simplify map hint wording, and redesign the availability section with plain-language statuses.
- **Data:** Only published state-level columns are shown, with their own periods (estimate and actual labels spelled out). Budget amounts reported in ₹ thousand are shown in ₹ crore (÷ 10,000, exact, labelled on the card). No new sources, no source-value changes. Other routes keep their table views and downloads.
- **Verification:** Lint and source-verified production build only; owner manual UI review remains pending.

### DEC-038: Source-index report names, complete CMS cards and section Excel downloads

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** INCL-001.3, FIN-001.3, EXPORT-004, EXPORT-006, LAYOUT-002, DOC-006.
- **Approval:** The owner confirmed all five CMS reports as branching cards, one full-width report per row, removal of the Open Inclusion/Finance links and expandable report interface, and modern `.xlsx` downloads.
- **Decision:** Show the exact report title from the index of the workbook actually used for each card. Remove the word "only" from the card's Uttar Pradesh metadata. Preserve source-defined CMS residence, education-level, gender, management and expense-item headings; restore repeated Total labels collapsed by the canonical parser in the three-level CMS hierarchy. Legacy analytics URLs target the matching static section.
- **Exports:** Inclusion and Finance each download all published UP observations for their displayed source tables, with original units/precision, source periods, raw markers, provenance, explicit omissions and the exact disclaimer/attribution. Do not download or alter the source workbook. Use lazy browser-side `write-excel-file` pinned to audit-clean 4.1.1; expose download failures.
- **Supersedes:** DEC-037's expandable chart-only report interface and its prohibition on downloads in these two sections. Other analytics, district factsheet and comparison behavior is unchanged.
- **Verification:** Source/index/header checks, actual XLSX round-trip, lint, types, formatting, task integrity and source-verified production build. Owner manual UI review and inherited acceptance gates remain open.

### DEC-039: Owner-supplied 2027–28 equity-planning evidence

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, DIST-005, DOC-006.
- **Context:** The owner supplied a December 2026 district-equity/PAB workbook and an AWP&B 2027–28 recommendation note, and requested that the Equity Planning page be updated from them.
- **Decision:** Add the workbook's top-15 district frequency count and the note's nine equity recommendation themes and reported PAB allocation/execution context to Equity Planning. Label the frequency as a count, not a score or composite index; retain the existing published-indicator explorer, Inclusion/Finance sections and availability disclosures unchanged.
- **Data and rights:** This is a page-level summary of the owner-supplied attachments, not a new dashboard observation feed or a source-workbook download. Attribute the source and disclose that the reported PAB figures should be checked against primary minutes before operational use. The owner authorization covers this local page update only; public redistribution rights remain unverified under OQ-006.
- **Verification:** Engineering checks and a production build; owner manual UI review remains pending.

### DEC-040: Equity card and district explorer presentation

- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, DIST-005, DOC-006.
- **Decision:** Keep the district indicator table and map on Equity Planning without district-factsheet navigation. Show gender-specific metrics in blue and pink, arrange the five parity levels in one desktop row, and label source-reported CMS expenditure averages. Remove the indicator-unavailability section; preserve individual missing values and export omissions.
- **Boundary notices:** At the owner's direction, remove the separate notice page and its footer link. Retain the copyright and permission notices in a collapsible footer section.
- **Boundary:** This changes presentation only, not source observations, exports or the existing public-rights and owner manual-review gates.

### DEC-041: Equity report tables and explorer layout

- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, UI-002.3, DOC-006.
- **Decision:** Place the map explanation inside the map card, keep two responsive explorer cards, and present Inclusion and Finance card breakdowns as tables with reported totals last. Generalise the priority-count explanation and remove the requested explanatory copy.
- **Boundary:** Report values, periods, markers and exports are unchanged. The recommendation note remains a secondary source; primary PAB verification, redistribution rights and owner manual UI review remain open.

### DEC-042: Analytics Category dropdown and navigation cleanup

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-001.2, LAYOUT-002, FILTER-001.3, FILTER-001.4, EXPORT-003, DOC-006.
- **Decision:** Remove shared breadcrumbs and Back on every page. Replace analytics topic tabs with a Category dropdown immediately before Indicators; changing it navigates to that topic's defaults, matching the old links. Remove the analytics data-source header paragraph and the shared disabled PDF button/design-pending notice. CSV and nonempty Data notes remain; no PDF download handler is enabled.
- **Routing:** Read analytics `params` and `searchParams` beneath Suspense rather than opting out of instant navigations. Keep static topic generation and unknown-topic not-found behavior.
- **Boundary:** District inline topic tabs, observations, source metadata, footer attribution, CSV contents and XLSX exports are unchanged. Existing PDF/source/map gates and owner manual UI review remain open.

### DEC-043: Homepage map size and label readability

- **Related tasks:** HOME-003, LAYOUT-002, DOC-006.
- **Decision:** Increase the Home map height cap from 620px to 700px. Use bold Verdana labels without a white stroke or text shadow, choosing white text on the two darkest purple fills and navy elsewhere.
- **Boundary:** Scope sizing and typography to Home. Preserve district geometry, fills, data, factsheet links, keyboard/tooltip behavior and other map layouts. Owner manual UI review and inherited map/source/public-rights gates remain open.

### DEC-044: Simplify documentation entry points

- **Related tasks:** DOC-002, DOC-003, DOC-006, DIST-005.
- **Decision:** Use the index to navigate to the PRD, concise TRD including
  deployment, design overview and feature modules. Retire the separate equity
  plan after preserving page behavior and attachment provenance in its module.
- **Boundary:** Keep supporting acceptance, decisions, risks, source
  catalogues and required design/deployment records. No application or data
  acceptance is implied by documentation cleanup.

### DEC-045: Group source documentation

- **Related tasks:** DISC-001, DISC-004, DISC-005, DOC-006.
- **Decision:** Place the discovery, indicator inventory and coverage summaries
  under Data while retaining their historical evidence and task references.
- **Boundary:** No source catalogues, source workbooks or generated data change.

### DEC-046: Reorder School Profile filters

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FILTER-001.3, FILTER-001.4, DOC-006.
- **Decision:** On `/analytics/school-profile`, place Report Type first. For
  District reports, place Select District second, followed by Category,
  Indicators and Report Year. State reports omit the district selector.
- **Boundary:** Other analytics topics retain the DEC-028 filter order.
  Selection support, URL values, observations and exports are unchanged;
  owner manual UI review remains pending.

### DEC-047: Theme dropdowns and scrollbars

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FILTER-001.4, UI-002.1, DOC-006.
- **Decision:** Style select controls and customizable native select popovers
  with the dashboard palette, rounded surfaces, clear hover/selected states and
  themed scrollbars. Keep native select semantics and keyboard behavior, with
  native appearance as the fallback where customizable selects are unsupported.
- **Boundary:** Selection options, filter behavior and report data are
  unchanged. Owner manual visual, responsive and keyboard review remains open.

### DEC-048: Remove eyebrow paragraphs from pages

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Remove all `p.eyebrow` elements from page and factsheet headers,
  including loading fallbacks, while retaining page titles and substantive
  header content.
- **Boundary:** No page content beyond eyebrow paragraphs or page behavior
  changes. Owner visual and responsive review remains pending.

### DEC-049: Simplify Comparison result header

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** COMP-002.3, UI-002.1, DOC-006.
- **Decision:** Remove the Comparison header's portal-source and
  source-explanation paragraphs. Place CSV export controls beside the period
  pill, and center-align the no-selection/blocked notice.
- **Boundary:** Comparison rows, filter controls, source provenance in exports
  and matching behavior remain unchanged. Owner visual review remains open.

### DEC-050: Default Comparison to the UP reference

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** COMP-002.1, COMP-002.3, UI-002.1, DOC-006.
- **Decision:** Always include Uttar Pradesh as the Comparison reference and
  remove the Include Uttar Pradesh checkbox. Place Report Year immediately
  after Indicators; retain the selected year and UP reference when submitting
  district selections.
- **Boundary:** Users still select at least one and at most four districts
  before comparison results appear. Source compatibility and export provenance
  remain unchanged; owner visual review remains open.

### DEC-051: Two-column Inclusion cards without XLSX action

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** INCL-001.3, LAYOUT-002, DOC-006.
- **Decision:** Show Inclusion report cards in two columns at widths of 57rem
  and above, retaining one column on narrower screens. Remove the Inclusion
  section's Download XLSX action.
- **Boundary:** Finance layout and its XLSX action, report data, periods,
  markers and provenance remain unchanged. Owner visual review remains open.

### DEC-052: Three-column Finance card grid

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, DOC-006.
- **Decision:** Show Finance cards in three columns at widths of 80rem and
  above, two columns from 57rem, and one column on narrower screens. Retain the
  Finance XLSX action.
- **Supersedes:** DEC-051's statement that the Finance layout remained
  unchanged. Finance data, periods, markers and provenance remain unchanged;
  owner visual review remains open.

### DEC-053: Remove Finance XLSX action

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, DOC-006.
- **Decision:** Remove the Finance Download XLSX action from Equity Planning.
  Together with DEC-051, neither Inclusion nor Finance exposes a section XLSX
  action. Keep the Finance grid layout from DEC-052.
- **Supersedes:** DEC-038 and DEC-052 on user-visible XLSX availability only.
  Report cards, source data, periods, markers and provenance are unchanged;
  owner visual review remains open.

### DEC-054: Remove two Finance CMS cards

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, DOC-006.
- **Decision:** Remove the Finance cards for CMS Tables 10a and 10b from Equity
  Planning. Keep the remaining Finance and CMS report cards.
- **Boundary:** This changes only which cards appear on Equity Planning.
  Published observations and other routes remain unchanged; owner visual
  review remains open.

### DEC-055: Increase the district-values table height

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** DIST-005, LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Increase the district-values table's scroll viewport to a
  maximum of `min(40rem, 75vh)`, retaining its internal scrolling and sticky
  header.
- **Boundary:** District values, ordering and map behavior remain unchanged;
  owner visual review remains open.

### DEC-056: Remove the Inclusion gender-parity card

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** INCL-001.3, LAYOUT-002, DOC-006.
- **Decision:** Omit the Table 27 gender parity in enrolment card from the
  Equity Planning Inclusion section.
- **Boundary:** Published observations and other routes remain unchanged;
  owner visual review remains open.

### DEC-057: Horizontally scroll additional Finance cards

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Preserve the existing responsive Finance first-row grid and
  show the additional CMS cards one at a time in a horizontal-scroll region.
- **Boundary:** Finance card content and published observations remain
  unchanged; owner visual review remains open.

### DEC-058: Place PAB signals in a horizontal row

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Place the eight PAB allocation and execution signal cards
  directly after the evidence introduction in one horizontally scrollable row.
- **Boundary:** Signal labels and values remain unchanged; owner visual review
  remains open.

### DEC-059: Wrap PAB signal cards into a grid

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Replace the PAB signals' horizontal scroller with a responsive
  grid showing six cards per row on wide screens; remaining cards wrap.
- **Supersedes:** DEC-058's horizontal presentation only.
- **Boundary:** Signal labels and values remain unchanged; owner visual review
  remains open.

## Entry 85: Consolidate Memory Bank records (DOC-011)

**Status:** Completed. This documentation change does not modify application code, source workbooks or generated observations.

- Consolidated implementation status, acceptance criteria, risks, issues and open questions into the PRD.
- Merged all eleven design documents into the single [design reference](./DESIGN.md).
- Preserved the full historical decision register above and updated the index, operating instructions, README and task references.
- Removed the redundant standalone records and design directory after preserving their content; task sheets were regenerated from the canonical register.

## Entry 86: Retire task tracking

**Status:** Completed at the owner's request.

- Removed the complete `tasks/` directory, including the canonical task register, rendered master view, renderer, tests and local cache.
- Updated the operating instructions, README, Memory Bank index, PRD, TRD and module references. Historical task-file links now point to this retirement record.
- Retired the task-register portions of AC-005, AC-006 and NFR-015. Task IDs and task-area labels in earlier records remain historical only.
- No application code, source workbooks or dashboard observations were changed.

## Entry 87: Remove standalone Indicators pages

**Status:** Implemented locally; owner manual UI review remains open.

- Removed all standalone Indicators category routes, their main navigation
  link and the former Inclusion/Finance redirects from those routes.
- Retained inline district factsheet topic reports, Comparison and Equity
  Planning. Published observations and source provenance are unchanged.
- Updated the current product, routing, navigation and design documentation.

## Entry 88: Stack additional Finance reports

**Status:** Implemented locally; owner manual UI review remains open.

- Replaced the horizontally scrollable Finance CMS continuation with a
  single-column list so Household spending per student, School expenditure by
  school type, and Household spending by expense each appear on their own row.
- Kept the Finance first-row responsive grid and the individual table scroll
  regions unchanged. Published observations and source provenance are
  unchanged (DEC-060).

### DEC-060: Stack additional Finance reports

- **Date / owner:** 2026-12-10; project owner.
- **Decision:** Preserve the Finance first-row responsive grid and display each
  additional CMS report on its own row rather than in a horizontal carousel.
- **Supersedes:** DEC-057's horizontal presentation only.
- **Boundary:** Report content, table-level scrolling and published
  observations remain unchanged; owner manual UI review remains open.

## Entry 89: Move Equity reports to Home

**Status:** Implemented locally; owner manual UI review remains open.

- Moved the Inclusion and Finance reports to Home above Data Sources; Equity
  Planning retains its district map, explorer and evidence sections.
- Placed the Home district selector beside the map heading and removed the
  school-count overview's CSV action. Other export controls are unchanged.
- Reused the existing report rendering and data-selection logic without
  changing observation values or source provenance (DEC-061).

### DEC-061: Place Inclusion and Finance reports on Home

- **Date / owner:** 2026-12-10; project owner.
- **Decision:** Display the Inclusion and Finance report sections on Home above
  Data Sources instead of on the Equity Planning page. Keep the district
  selector in the map heading row and remove the school-count overview CSV
  action.
- **Boundary:** Report content, source bindings, published observations and
  factsheet exports remain unchanged; owner manual UI review remains open.

## Entry 90: Expand Equity Planning evidence

**Status:** Implemented locally; owner manual UI review remains open.

- Added reported Class 8-to-9 transition comparisons, five indicative planning
  targets, and six cross-cutting implementation actions to the existing
  district-frequency, PAB-signal and nine-theme evidence.
- Clarified the indicator-count methodology, year differences, proxy measures,
  source data gaps and the need to verify PAB figures against primary minutes.
- Kept attachment-derived material as a planning summary, separate from the
  generated observation feed. No source workbook or published observation was
  changed.
- Updated the Equity Planning module and current implementation status.
- Verification: lint, TypeScript, formatting and the publication-verified
  production build passed. The rendered Equity Planning page showed the new
  transition, targets and cross-cutting sections. Owner manual visual,
  responsive, keyboard and accessibility review remains open.

### DEC-062: Expand attachment-based Equity Planning evidence

- **Date / owner:** 2026-12-10; owner request.
- **Decision:** Present transition-group comparisons, indicative targets and
  cross-cutting actions alongside the existing district priorities, PAB
  context and nine recommendation themes.
- **Boundary:** Label targets as indicative, distinguish source periods, retain
  proxy/data-gap and primary-verification caveats, and do not treat attachment
  summaries as generated dashboard observations. Public redistribution rights
  and owner manual UI review remain open.

## Entry 91: Make Equity Planning easier to explore

**Status:** Implemented locally; owner manual UI review remains open.

- Added in-page navigation and icon-led tinted cards for planning signals,
  transition rates, targets and actions; made expandable focus districts more
  discoverable and the priority table keyboard-scrollable.
- Kept source figures, caveats, district links, the map and explorer unchanged.
- Verification: lint, typecheck, formatting, publication-verified production
  build and production HTTP content checks passed. Card icon, body and value
  colour pairs measured at least 5.47:1. Owner manual visual, responsive,
  keyboard and accessibility review remains open.

## Entry 92: Make Equity Planning the landing page

**Status:** Implemented locally; owner manual UI review remains open.

- Moved the former Home dashboard to `/udise-plus`, made Equity Planning the
  landing page and redirected its former route to Home.
- Added district selection and nine theme maps based on the existing named
  focus groups. Selection shows matching theme-level actions and the relevant
  group labels; unnamed districts have an explicit omission message.
- Reused the approved illustrative boundaries and existing recommendation
  summaries, retaining source, proxy and verification limitations. No source
  observations were changed.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks covered all nine maps, 75 selectable districts,
  keyboard selection, an unnamed district, a theme-map click and mobile page
  width. The legacy redirect and UDISE+ route returned the expected responses.
  Source-verified regeneration and owner manual UI review remain open.

## Entry 93: Refine recommendation theme maps

**Status:** Implemented locally; owner manual UI review remains open.

- Set the theme-map grid to three cards on wide screens, added shared theme
  icons and district-count pills, and displayed named districts as small pills.
- Removed per-card legends and the section subtitle; the main map legend and
  source limitations remain. District lists and map highlighting are unchanged.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks verified three, two and one columns at desktop,
  intermediate and mobile widths, respectively; district counts matched
  visible pills on all nine cards, the main legend remained and map selection
  worked. Source-verified regeneration and owner manual UI review remain open.

## Entry 94: Simplify district planning presentation

**Status:** Implemented locally; owner manual UI review remains open.

- Set five planning target cards per row on wide screens and filled the
  quick links with distinct theme colours.
- Removed the requested hero and district-map hints and map legend. Map
  district labels still identify named districts, and the source note retains
  the illustrative-boundary caveat.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks verified five, two and one target columns at wide,
  intermediate and mobile widths, filled quick links, map selection and the
  retained boundary caveat. Source regeneration and owner UI review remain open.

## Entry 95: Fix district map hydration

**Status:** Implemented locally; owner manual UI review remains open.

- Rendered each map district title as a single string so the server and client
  produce matching SVG title content, retaining the named-district description.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. A clean development-browser load reported no console or runtime
  errors; named and unnamed district titles and map selection were verified.
  Source regeneration and owner manual UI review remain open.

## Entry 98: Match theme map card colours

**Status:** Implemented locally; owner manual UI review remains open.

- Matched each theme card heading and outlined district pills to its map
  highlight, with a lightly tinted card background.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks confirmed matching colours across all nine cards,
  heading and pill text contrast of at least 4.5:1, and no desktop or mobile
  page overflow. Owner manual UI review remains open.

## Entry 97: Refine selected district recommendations

**Status:** Implemented locally; owner manual UI review remains open.

- Aligned the district selector with its section heading and added a count pill
  beside the selected district name.
- Displayed district actions in responsive two-column cards with their existing
  theme icons and matching map colours. Retained the proposal caveat in the
  theme-map source note.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks covered the aligned selector, count and theme icons,
  two desktop columns, one mobile column and the unnamed-district state.
  Source regeneration and owner manual UI review remain open.

## Entry 96: Consolidate equity theme recommendations

**Status:** Implemented locally; owner manual UI review remains open.

- Removed the duplicate actions-by-theme section and placed each theme's action
  on its existing map card. District selection retains matching group labels.
- Assigned each theme map a distinct highlight colour; district lists and
  underlying focus groups remain unchanged.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks confirmed nine distinct map colours, matching district
  counts and lists, actions and district selection at desktop and mobile widths.
  Source regeneration and owner manual UI review remain open.

## Entry 99: Simplify equity planning evidence

**Status:** Implemented locally; owner manual UI review remains open.

- Replaced the Gender equity heart with a two-person male-and-female icon and
  changed its coordinated theme colour to warm yellow.
- Removed the Class 8-to-9 transition comparison, indicative planning targets
  and evidence-intro paragraph, while retaining the other planning content.
- Verification: lint, typecheck, formatting and the publication-verified
  production build passed. Browser checks confirmed the warm-yellow gender card,
  two-person icon, 5.72:1 heading contrast, removal of the requested content
  and retention of the cross-cutting actions. Owner manual UI review remains
  open.

## Entry 100: Focus district selection on equity gaps

**Status:** Implemented locally; owner manual UI review remains open.

- Removed the four home-page quick links and the visible planning-indicator
  label while retaining an accessible name for the selector.
- Reframed selected-district cards around the existing named focus groups as
  equity gaps, replacing the recommendation count with a theme count and
  removing action text from that panel. Theme-map recommendations remain.
- Verification: lint, typecheck, formatting and the publication-verified
  production build passed. Browser checks covered a named and an unnamed
  district, retained theme-map actions, and the accessible indicator selector.
  Source regeneration and owner manual UI review remain open.

## Entry 101: Refine equity maps and district priorities

**Status:** Implemented locally; owner manual UI review remains open.

- Removed theme-map recommendation text and the map-section note; retained
  source, omission and boundary caveats with the evidence attribution.
- Added an indicator-map legend distinguishing numeric values, categorical
  grades and missing data, and changed the priority district table to
  non-link pills retaining counts and aspirational status.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks covered numeric and categorical legends, all 15
  district counts and statuses, district selection and the nine theme cards.
  Source regeneration and owner manual UI review remain open.

## Entry 102: Refine equity evidence layout

**Status:** Implemented locally; owner manual UI review remains open.

- Removed the indicator legend's boundary label while retaining the page's
  illustrative-boundary caveat. Shortened the priority-district heading hint;
  methodological details remain in the equity module.

## Entry 103: Start the approved implementation plan

**Date:** 2026-12-16. **Status:** Work package 1 complete; engineering work not yet implemented.

- Recorded the approved Equity Planning journey, the local About the data disclosure, and the narrowly scoped same-measure UP-versus-India benchmark exception in the [PRD](./PRD.md). The exception does not permit an India dashboard, map, general comparison or district-value fallback.
- Completed the display inventory in [IMPLEMENTATION_PLAN.md](../IMPLEMENTATION_PLAN.md): analytics histories are the change target; PGI remains categorical; finance/CMS and the existing explorer are snapshots; Comparison remains same-period; factsheet CSV, navigation and disabled/unavailable PDF behavior are preserved.
- Baseline `npm run build:vercel` passed: 124,755 observations across 104 partitions; 84 routes generated. Six production route requests returned 200. Browser spot checks verified the mobile navigation dialog and district Table/Chart tabs.
- The two equity attachments and both original UDISE+ workbooks are absent. A prior audit recorded that the workbook hash matched but the Word fingerprint did not. Added OQ-013; attachment-derived changes remain gated on an authoritative revision, primary-source checks and release clearance. This entry does not claim data, UI or public-release acceptance.
- No dependencies or source/generated data were changed.

### DEC-063: Approved Equity Planning implementation scope

- **Date / owner:** 2026-12-16; user-approved implementation plan.
- **Decision:** Organize Equity Planning into District overview, Equity gaps and Funding & actions; use a local About the data disclosure rather than a new route. Permit only a same-measure, same-period UP-versus-India benchmark after binding, definition, unit, source precedence, reconciliation and release rights are verified.
- **Boundary:** No India dashboard/map/general comparison, no India-to-district substitution, and no new attachment-derived claim before OQ-013 clears. Preserve district Comparison rules, exports, source observations, menu and legacy redirect. Return transition comparisons and indicative targets only within relevant details, not as summary-card rows.
- **Status:** Scope decision recorded; implementation and data acceptance remain pending.
- Added light-orange bordered priority pills and aspirational flags only for
  districts identified as such. Set the eight PAB signals in one row on wide
  screens and slightly reduced shared desktop content padding.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks at 320, 768, 1280 and 1440 pixels covered responsive
  layout, district flags and the retained caveat. The source-verified build
  and three data tests remain blocked by the missing original workbooks.

## Entry 103: Extend indicator maps and school management choices

**Status:** Implemented locally; owner manual UI review remains open.

- Enabled the numeric, categorical and no-data legend on shared district
  indicator maps, and corrected the two-person gender theme icon.
- Added five state-government-school explorer choices using registered source
  columns or published management rows. Removed the requested evidence footer
  paragraph while keeping source and limitations beside the relevant content.
- Replaced the footer credits disclosure with a compact link to a licence page
  retaining both boundary notices, as agreed with the owner.
- Verification: lint, typecheck, formatting and the publication-verified
  build passed. Browser checks covered the five new Agra values, numeric and
  categorical legends, responsive UDISE+ map layout and both licence notices.
  The source-verified build and three data tests remain blocked by missing
  original workbooks; no source regeneration is claimed.

## Entry 104: Implement source-aware history views

**Status:** Implemented locally; final publication build and owner manual UI review pending.

- Added a typed history-series model that groups verified definitions, preserves period and estimate metadata, inserts only documented annual slots, represents gaps and explicit statuses, and rejects duplicate or incompatible series. Nine focused Node tests cover the model and its edge cases.
- Reworked analytics history charts with visible period axes, units, separate estimate/incomplete markers, null-aware tooltips, gap spans and keyboard-accessible status/value tables.
- Added categorical district PGI history to factsheets and expandable state finance histories for the existing Tab-37, Tab-39 and Tab-40 cards. Current finance cards, CMS snapshots, comparison behavior and raw CSV observations remain unchanged.
- Updated the implementation plan, PRD, historical-data, finance and PGI documentation. Attachment-derived content remains blocked by OQ-013; no source or generated observation data was changed.
- Initial validation: focused history tests, lint and typecheck passed. Formatting was applied; the publication build and final checks remain pending.

## Entry 105: Verify source-aware history implementation

**Status:** Automated verification passed; owner manual UI acceptance remains open.

- The nine focused history-series tests, lint, typecheck and Prettier check passed.
- `npm run build:vercel` passed its publication check for 124,755 committed observations across 104 partitions and built all 84 routes.
- Production browser checks returned HTTP 200 for `/udise-plus` and a district factsheet. Finance showed five separate eligible histories (T37; T39/T40 amounts and inferred shares), with visible axes and unit status. At 320 px each chart remained within its card width. Bahraich showed four categorical PGI periods as text.
- No source workbooks, generated observations or dependencies were changed. Manual visual, responsive, keyboard and accessibility acceptance remains with the owner.

## Entry 106: Refocus on Equity Gaps & Planning

- Equity Planning is the primary product. Keep UDISE+ and district factsheets
  as supporting references. Prioritize a district-to-gap-to-action workflow;
  include history only where it answers a specific planning question.
- Archived and rolled back the uncommitted history additions in Entries 104
  and 105, restoring the affected application files to the committed baseline.
  The earlier checks describe that archived implementation, not current
  features. The baseline audit and attachment coverage plan remain useful.
- Rechecked both supplied attachments outside the workspace. The workbook
  matches the recorded fingerprint; the Word file still does not. Primary
  PAB verification and release clearance remain open.
- Verification: application, pipeline and data match the committed baseline.
  Lint, format check and the publication-verified production build passed.
  Production smoke checks passed for Equity Planning, UDISE+ and the
  Bahraich factsheet.

## Entry 107: Implement the first interactive Equity Planning slice

**Date:** 2026-12-16. **Status:** Implemented locally and engineering-verified;
the full plan, owner UI acceptance and release gates remain open.

- Added native District overview, Equity gaps and Funding & actions sections,
  a shared About the data disclosure and page-local layout/selection styles.
  Split existing priority evidence from the unchanged, caveated PAB signals;
  cross-cutting actions are explicitly proposals, not delivery tracking.
- Overview controls, recurring-priority links and the indicator map/table
  share one district selection. Added a searchable 75-district breakdown of
  the nine existing focus lists. Its counts are not presented as per-theme
  contributions to the 120-indicator frequency.
- The explorer opens with Grade 8 to 9 transition and offers primary,
  upper-primary and secondary dropout from existing registered bindings.
  Same-binding UP references preserve period, dimensions and unit. Numeric
  gaps use percentage points for percentages; markers/missing values never
  become zero or inherit state values. PGI remains categorical without a
  single statewide district grade.
- Added viewport-aware Go to Top in a top-docked sticky row, with a real
  heading link, restored focus, reduced-motion handling and a 44 px minimum
  target. No main-menu, factsheet, comparison or export redesign.
- Automated no-script verification found that the inherited root loading
  boundary hid Home behind a streaming reveal. Moved its reusable fallback
  to the supporting route segments, preserving their loading message while
  making Home's static anchors, initial table and disclosure readable.
- Verification: lint, typecheck, formatting, five new comparison tests and
  four publication/deployment tests pass. `npm run build:vercel` verifies
  124,755 observations across 104 partitions and builds 84 routes. Seven
  production route requests pass. Browser checks cover shared selection,
  named/unnamed districts, search/empty state, all 19 indicator choices,
  categorical PGI, native back/forward anchors and no-script content; no
  runtime/HTTP errors were observed during indicator switching. Automated
  320/768/1280/1440 px checks found no body horizontal overflow and verified
  the one-viewport Go to Top threshold, target size and focus restoration.
- `npm run data:test`: 70 run, 67 pass, three error on absent original
  workbooks. Source-verified generation/build remain blocked. No dependencies,
  source workbooks or generated observations changed.
- Updated the [plan](../IMPLEMENTATION_PLAN.md), [PRD](./PRD.md),
  [TRD](./TRD.md), [design](./DESIGN.md) and
  [Equity Planning module](./Modules/equity-planning.md). New attachment
  claims, original ranking details, district funding links, India benchmarks
  and eligible history/reporting-gap work remain pending their evidence
  prerequisites, including OQ-013. No release approval is implied.

## Entry 108: Separate Equity Planning cards from the outer page card

**Date:** 2026-12-21. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Removed the outer page-card background, radius and padding from
  `.equity-planning-page`. The hero, district discovery, bottom-ten ranking,
  priority evidence, parameter map and parameter matrix remain separate
  panel/card surfaces.
- Updated the [design reference](./DESIGN.md) and
  [Equity Planning module](./Modules/equity-planning.md). Indicator values,
  district boundaries and source observations are unchanged.

## Home: make reported district outcomes easier to find

**Date:** 2026-12-16. **Status:** Implemented locally; owner UI acceptance
remains open.

- Added a district overview brief for Grade 8 to 9 transition and three
  dropout stages. Show labelled UP rates before district selection and
  same-period district-versus-UP comparisons after selection. Real zeros
  remain visible. Moved the nine named-focus maps into optional detail and
  kept the main selection map and all-district focus breakdown.
- Added registered girls' and boys' transition measures and PARAKH Language
  proficiency for Grades 3, 6 and 9. Clarified that the Language and Mathematics
  figures are proficiency percentages for one assessment, not average scores
  or trends. No new attachment-derived data or funding figures were published.
- Reviewed both attachment files read-only. The workbook still matches its
  recorded SHA-256; the Word file does not. Cached bottom-ten lists reproduced
  the 120-indicator frequency totals for all 75 districts; primary-source
  verification and release permission remain open.
- Lint, typecheck, formatting, nine targeted regression tests and the
  publication-verified 84-route build passed. Browser checks verified selected
  district rates and differences, all five new lenses, keyboard access to the
  nine focus maps and no page-level horizontal overflow at 320, 768, 1280 and
  1440 CSS pixels. The three supporting routes checked returned 200 and the
  legacy Home redirect returned 307.

## Home: focus on education gaps

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance
remains open.

- Removed Home's Funding & actions section, navigation link, and funding
  caveats. The existing UDISE+ Finance reports remain unchanged. Simplified
  the Home source note without adding evidence or changing source data.
- Added spaced district labels on wide overview maps and a full district name
  under the map on hover, keyboard focus or selection. Long names wrap at
  word boundaries, and the labels do not block district selection.
- Verified lint, types, formatting, nine targeted regressions and the
  publication build. Browser checks covered label visibility and word
  wrapping at 320, 768, 1280 and 1440 CSS pixels, district selection by
  keyboard, and the updated source note.

## Home: plan the light-orange redesign

**Date:** 2026-12-17. **Status:** Documentation only; no application changes.

- Updated the [implementation plan](../IMPLEMENTATION_PLAN.md) and
  [design reference](./DESIGN.md#light-orange-home-design) for a Home-only
  light-orange theme: clay-style finding cards, frosted navigation,
  easy-to-scan sections, and optional explanatory SVG motion.
- Recorded the updated scope: account for factual findings from both UNICEF
  files, omit recommendations and targets, and show a Funding gaps section
  only if a past gap is verified and cleared. Existing UDISE+ Finance
  reports are not part of the redesign.

## Home: light-orange dashboard and matched district evidence

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Added the light-orange Home surfaces, sticky frosted section links, button
  controls and a Grade 8 to 9 SVG illustration that respects reduced motion.
  Kept focus maps, the all-district breakdown and data notes visible.
- Added 14 explorer measures and selected-district evidence for 21 distinct
  bottom-ten measures matched to the Excel analysis, separate from the
  existing top-15 frequency across 120 indicators. The
  [coverage register](./Data/equity-coverage.md) accounts for all 36 sheets and
  records the evidence withheld. No source observations or files changed.
- Recommendations, targets, and unverified funding gaps remain out of Home.
  Supporting routes and existing UDISE+ Finance reports are unchanged.
- Lint, typecheck, formatting, ten focused regression tests and the
  publication-verified 84-route build passed. Prerendered Home HTML confirms
  three linked sections, 38 indicators and nine visible focus maps. No
  browser UI tests were run for this redesign.

## Home: introduce the nine equity themes and separate district selection

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Replaced the transition illustration with nine compact theme-name cards and
  explained the 120-indicator recurring-priority count, the 128 indicators in
  the analysis, and the 21 verified bottom-ten measures now shown.
- Removed the standalone About the data section and both links. Kept short
  interpretation notes next to the relevant evidence.
- Scoped District priorities selection to its own controls and evidence. The
  indicator explorer has independent selection. Theme-map shapes and names
  are no longer selectable, and the maps show only fixed theme membership.
- Lint, touched-file formatting and the publication-verified production build
  (including TypeScript and 84 generated routes) passed. Static Home HTML
  confirmed the nine exact theme labels, two section links, nine read-only
  focus maps and no About the data section or links. No browser UI testing
  or changes to source data.

## Home: theme and district-table refresh

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Matched the introduction cards and district pills to their theme colours,
  removed the requested overview and comparison elements, and placed the UP
  reference above the read-only indicator table.
- Split the searchable focus breakdown into two unscrolled tables, preserving
  all 75 districts and explicitly distinguishing not-named entries from need.
  Selection remains available through the maps and dropdowns, not these tables.
- Lint, touched-file formatting, six equity comparison tests and the
  publication-verified 84-route build passed. Automated browser checks covered
  district counts, search, unavailable PGI reference and a 320px layout.
  The source-verified build could not run because the original workbooks are
  absent; no source observations or workbooks were changed.

## Home: source-based bottom-ten Category and Indicator selector

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Replaced the overview district picker and selected-district evidence with
  Category and Indicator dropdowns, a map highlighting exactly ten districts
  and a right-hand ranked district table (stacked on smaller screens).
  Removed the District priorities heading and section sidebar/mobile tabs.
  Recurring-priority pills retain their existing counts as non-selection text.
- Read the owner-supplied equity workbook without modifying it. Its registered
  SHA-256 matched before and after generation and a fresh `--check`. Published
  all 120 non-ST `Bottom10_Lists` rows, excluding the eight `R08_ST` rows.
  Preserve source codes, original indicator titles, cached district order,
  raw UP values and row/sheet provenance in a separate generated snapshot.
  [The coverage register](./Data/equity-coverage.md) records the exact mapping
  into the owner's nine display themes. These are source-analysis lists, not
  newly reconciled numeric observations or newly registered indicator IDs.
- Hero text states nine themes covering 120 indicators. The social-group label
  is SC and Muslim children and its former ST focus list is omitted.
  Red/green arrows with text describe the actual source `Worse when` direction;
  they do not imply trends or UP comparisons. The district table does not
  invent values absent from the source list.
- Lint, TypeScript, source formatting, patch whitespace checks, four new
  extraction/contract tests, six existing equity comparison regressions and the
  publication-verified 84-route production build passed. Automated browser
  checks exercised all 120 indicators and confirmed ten matching highlights
  and rows for each, both arrow directions, all nine exact category labels and
  requested removals. Layout checks passed at 320, 768 and 1440 px without page
  overflow; the wide table sits to the map's right. Owner manual acceptance,
  remaining primary numeric reconciliation and public-release rights remain
  open. Core UDISE+ source regeneration was not performed.

## Home: source values, clearer map names and priority groups

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Moved the short, star-prefixed 128/120/ST exclusion note to the hero's
  bottom right in red italic text. Removed the selected-panel explanatory
  hints, repeated table notes and direction legend. A yellow caution pill
  now shows the source `Worse when` value.
- Added district and UP values beside each source-ordered bottom-ten list,
  with a source/period pill. The read-only extractor joins each district to
  the exact code column of its referenced ranking sheet, checks 75 unique
  districts and the state reference, and retains cell provenance and raw
  missing markers. Percentages, percentage-point gaps and ratios retain
  distinct, visibly header-inferred units. The registered workbook SHA-256
  matched before/after generation and a fresh `--check`; no workbook changed.
  Cached secondary-source values are not new primary numeric reconciliation.
- Main-map labels retain all ten highlighted names, with spacing and leader
  lines instead of dropping collisions. The animated full-name callout sits
  above the map and supports hover, click, focus, Enter and Space, including
  persistent selection and reduced motion. The existing top-15 priority
  summary now uses two stacked cards: nine other priority districts and six
  flagged aspirational districts. Count pills have a white background, red
  border/text and no "appearances" label. Updated priority/focus headings
  without claiming that the fixed focus maps aggregate all 120 indicators.
- Seven extraction/contract tests, six comparison regressions, lint,
  TypeScript, formatting and the publication-verified 84-route production
  build passed. Automated browser checks covered all 120 choices with ten
  matching map/table districts and ten unclipped, non-overlapping labels;
  source-matched percentages, negative gaps, ratios and both directions;
  hero/caution/source/priority presentation; pointer and keyboard names;
  reduced motion; and 320/768/1440 px layouts without page overflow.
  Owner manual acceptance and existing source/release gates remain open.

## Home: source equity parameters and presentation cleanup

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Replaced the nine merged theme groups with the workbook's 13 non-ST equity
  parameters throughout the hero, Parameter/Indicator selector, map cards and
  all-district breakdown. Kept all 120 indicators in source order. The new
  parameter maps and breakdown use the union of each parameter's bottom-ten
  districts rather than the former selected recommendation summaries.
  Membership counts remain distinct from indicator-frequency totals.
- Matched Home dropdown options/pickers to the warm theme, added a peach
  indicator-heading fill, placed source/caution pills inline with responsive
  wrapping and removed their visible unit-inference suffix. Tooltip metadata,
  numeric units, source periods and raw missing markers remain intact.
- Made the main bottom-ten map read-only and removed its district-name
  callout, preserving all ten map labels. Independent explorer selection is
  unchanged. Removed the Other priority districts subheading and the
  breakdown's introductory paragraph/search. Filled both priority cards
  light blue and added the inline `Bottom-ten count / 120` heading pill.
- Regenerated and checked the secondary-source snapshot read-only. Source
  SHA-256 matched before and after; all 975 district/parameter memberships
  reconcile to the workbook's frequency sheet. No workbook or primary
  observation changed; remaining semantic and release gates are unchanged.
- Seven extraction tests, six comparison regressions, lint, typecheck and
  the publication-verified 84-route production build passed. Browser checks
  exercised all 120 indicator choices, 13 parameter cards/maps, 75 breakdown
  rows, removed controls, computed picker colours, card/heading fills and
  responsive pills. No page overflow at 320, 768 or 1440 px. These checks do
  not replace owner manual UI acceptance.

## Home: edge-to-edge card headers and district parameter matrix

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Filled the main, indicator, priority and parameter-map headers edge to
  edge. Source/caution pills share the indicator header with responsive
  wrapping. Removed the repeated Direction column and filled the bottom-ten
  table light blue. Hero cards show four per wide-screen row.
- Reused the installed Base UI Select for all four Home dropdowns, with
  rounded warm popups, selected-item checks and keyboard support. No new
  dependency or source-data change.
- Main-map names use above/below leader lines. All 13 parameter maps now
  use the main map's red highlight, two cards per wide-screen row, and
  label every named district on the SVG instead of listing name pills below.
  Dense names use ordered rails outside district geometry.
- Added the complete 75-district by 13-parameter membership matrix above
  both retained breakdown tables. Red ticks identify named membership;
  dashes do not assert an absence of need. A row click or district-name
  toggle highlights one row. Actual page scrolling clears the highlight;
  horizontal matrix scrolling remains local.
- Lint, typecheck, seven extraction tests, six comparison tests, four
  map-label tests and the publication-verified 84-route production build
  passed. Label tests cover all 120 published lists and all 13 parameter
  unions. Browser checks matched all 975 matrix cells to the source-derived
  checksum (481 ticks), verified retained tables, header edge alignment,
  red highlights, unclipped parameter labels, rounded popups and keyboard
  selection/scroll clearing. No page overflow at 320, 768 or 1440 px.
  Source/release gates and owner manual UI acceptance remain open.

## Home district discovery and complete district equity factsheets

**Date:** 2026-12-17. **Status:** Implemented; owner manual UI acceptance open.

- Added the labeled 75-district UP map immediately after the Home hero.
  District shapes and names link to their existing factsheet routes.
  Aspirational districts use the existing Tab-1 flags, orange fills, starred
  labels and an explicit count legend. A district selector remains available;
  the labeled map scrolls locally on narrow screens.
- District factsheets share the warm Home theme. Their first card places a
  large district name alongside its individual, cropped illustrative map,
  aspirational status and source school-count subdetails. All 13 parameters
  and 120 non-ST indicators appear as cards with district values and source,
  `Worse when` and UP-value pills. Parameter anchors and district switching
  remain available. Existing published topic reports and CSV exports are
  preserved below the equity cards.
- Extended the existing read-only equity extractor to retain all 75 district
  values and cell addresses for each indicator (9,000 values), without
  changing the ordered bottom-ten lists. Generation and a fresh `--check`
  verified the registered workbook SHA-256 before and after reading. No
  source workbook changed. The complete matrix stays server-side; Home's
  client data remains limited to ranked lists. Source codes are not new
  primary indicator IDs.
- Shared value formatting preserves raw markers, zero, signed percentage
  points and ratios. Factsheets explicitly identify secondary-source values,
  header-inferred units and the eight excluded ST indicators; extraction
  coverage does not claim new primary numeric reconciliation.
- Lint, typecheck, source formatting, 11 Python extraction/integrity tests,
  13 Node data/comparison/map-label tests and the publication-verified
  84-route production build passed. Tests cover all 75 factsheet data joins,
  all 120 indicators, source flags and all 75 map labels without overlaps.
  No UI testing was performed, as requested. Original core workbooks remain
  absent; their source regeneration, boundary/release gates and owner manual
  acceptance remain open.

## Compact district cards, coordinated accents and warm glass chrome

**Date:** 2026-12-17. **Status:** Implemented; owner manual UI acceptance open.

- Moved the district switcher above the profile hero as an inline label and
  dropdown, without a Switch button. Its opt-in automatic-navigation mode
  follows the current route; existing submit-based district pickers are
  unchanged.
- Compacted district indicator cards and text into two columns on mobile,
  four from 640px and six from 1200px. Metadata pills are inline and wrap
  within cards: green source, blue UP reference and red direction with a red
  caution icon. Short captions retain expanded screen-reader wording, full
  source periods and provenance tooltips.
- Applied orange-yellow gradients to Home and factsheet canvases/heroes.
  Corrected the district hero's background cascade so the generic panel rule
  no longer masks its gradient. Shared header/footer now have rounded glass
  surfaces, backdrop blur and opaque/forced-colors fallbacks. Data tables and
  charts remain opaque.
- Matched existing parameter accents across Home hero pills, Home map-card
  headings, district parameter anchors and district cards. Kept red map
  highlights and all source observations unchanged. Removed the technical
  table label from the district profile's visible source note, retaining
  source provenance in data and documentation.
- Lint, typecheck, source formatting, 13 Node data/comparison/map-label tests
  and the publication-verified 84-route production build passed. A static
  CSS breakpoint check confirmed the exact 2/4/6-column contract at 320,
  639, 640, 768, 1199, 1200 and 1440px. No UI testing was performed; owner
  manual review and existing source/release gates remain open.

## Home wording and comparison page removal

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Removed the standalone Compare District route and its desktop/mobile
  navigation link. District factsheets retain their same-measure UP values.
- Updated the Home heading, subtitle, 11 introductory theme pills and
  limited-coverage ST exclusion note. The selector, maps and district
  factsheets retain all 13 source parameters and 120 non-ST indicators,
  including Transition and Dropout Retention.
- Lint, typecheck, source formatting, 11 extraction/integrity tests and 13
  district/equity/map-label tests passed. The publication-verified production
  build passed with 83 routes. Production HTTP checks verified the exact hero
  copy and 11 labels, removal of the link, a 404 for `/comparison`, the
  UDISE+ route and retained district parameters. Original source workbooks
  remain absent; source regeneration and owner manual UI review remain open.

## Restore omitted Home theme pills

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Restored the Transition and Dropout Retention pills with their original
  labels and icons, alongside the 11 previously updated labels.
- Lint, typecheck, source formatting and the publication-verified production
  build passed. An HTTP check confirmed all 13 Home pills and their order.
  Original source workbooks remain absent; source regeneration remains open.

## Combine district discovery and indicator ranking

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Combined district discovery with the Parameter/Indicator panel. All 75
  linked district shapes now show the selected indicator's numeric values in
  a light-to-dark scale, with a legend, hatched missing values, retained
  aspirational stars and a factsheet selector.
- Added a bottom-15 table computed from cached secondary-source district
  values using the source direction and alphabetical tie-breaking. Missing
  values are excluded; the UI identifies the derived ranking, inferred units
  and secondary-source limitations. Source lists and priority counts remain
  unchanged. The first ten derived ranks match the source lists for all 120
  indicators, without claiming new primary reconciliation.
- Lint, typecheck, source formatting, 15 district/equity/map tests and the
  publication-verified 83-route build passed. Browser checks covered default,
  higher-is-worse and missing-value selections, 75 links, 15 rows, a 1024px
  side-by-side layout and local map scrolling at 320px. Source workbooks were
  not regenerated; source and owner manual-review gates remain open.

## Selectable indicator maps and aligned parameter labels

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Shared the 13 hero display labels with both Home parameter selectors and
  the map card heading, while preserving the original source keys.
- Replaced the simultaneous membership maps with one independently selected
  parameter/indicator map. All 75 districts use actual cached indicator
  values, a numeric colour scale and missing-value hatching; hover and
  keyboard focus reveal the value. Source, direction and inferred unit are
  explicit; the separate membership breakdown is unchanged.
- Lint, typecheck, formatting, focused equity/map tests and the
  publication-verified 83-route build passed. Browser checks exercised all
  13 parameter choices, label alignment, missing data, percentage-point
  values, hover, keyboard focus and local scrolling at 320px. The source
  workbooks remain absent; primary reconciliation, release and owner manual
  UI acceptance remain open.

## Combine the district parameter breakdown

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Replaced the separate summary tables with a total named-parameter column in
  the 75-district tick matrix. Headers use the hero pill names, and rows shade
  from light to dark as membership counts increase. Counts remain distinct
  from indicator frequencies or severity; the source memberships are unchanged.
- Lint, typecheck, formatting, focused equity/map tests and the
  publication-verified 83-route build passed. Browser checks matched all 75
  totals to ticks, compared all 13 headers with the hero, checked row shades,
  selection and scroll clearing, and verified local horizontal scrolling at
  320px. Source workbooks remain absent and owner UI acceptance remains open.

## Remove the reported district indicator explorer

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the separate Home explorer, including its district and indicator
  filters, map and values table, along with its unused Home data loading.
  The district overview, selectable parameter map and matrix remain.
- Lint, typecheck, source formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Prerendered Home output
  confirms the explorer is absent and the retained sections remain.
  The data suite ran 77 tests with three errors because the original
  workbooks are absent; source-verified generation remains blocked.

## Place district names and values on Home maps

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Enlarged both Home maps by removing side rails and placing district labels
  over the map. Retained factsheet links, aspirational markers, colour scales,
  missing-value hatching and local horizontal scrolling.
- Replaced the separate parameter-map readout with on-map hover/focus
  tooltips on both maps. Values retain their actual units and raw missing
  markers. Moved source and `Worse when` pills into the parameter-map header;
  secondary-source and inferred-unit caveats remain with the source pill.
- Lint, typecheck, formatting, 16 existing equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks
  covered both maps' 75 labels, the discovery map's links, hover/focus, percentage, percentage
  point, ratio and missing-value examples, and local scrolling at 320px.
  Original workbooks remain absent; source regeneration remains blocked.

## Compact Home map and ranking

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Compacted the responsive theme pills and placed the bottom-15 table within
  the map card. Map and table share a red numeric scale; the UP reference is
  shown once in the heading. The scale does not represent severity.
- Added a blue aspirational star and hover/focus label with a legend.
  Ranking, source and boundary qualifications remain in a notes disclosure.
- Lint, typecheck, source formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks
  verified seven desktop pills, mobile layout and local map scrolling,
  map/table colour agreement for lower- and higher-is-worse indicators,
  the UP pill, and aspirational hover/focus labels. Original workbooks remain
  absent; source regeneration and owner manual UI acceptance remain open.

## Inset map legends and aspirational flags

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the aspirational stars with yellow flags on both Home maps and
  added the flag key and hover/focus status to both map legends.
- Placed each legend in reserved space at the upper right of its map canvas;
  the first map also contains the compact bottom-15 table below its legend.
  The table retains the exact district-map value shades. The map and inset
  scroll together on narrow screens, with a visible scrolling hint.
- Lint, typecheck, source formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks covered
  source-flagged districts on both maps, hover/focus, row-colour agreement,
  unobstructed map shapes and keyboard access to the inset at 320px, including
  a long indicator title. Source regeneration and owner UI review remain open.

## Clarify map controls and notes

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Moved the district factsheet picker before the parameter and indicator
  controls. Both filter groups now have explicit selection labels, guidance
  and more prominent dropdown affordances; mobile controls remain usable.
- Enlarged the aspirational flags and removed the inner discovery-map frame.
  Replaced the notes disclosure with a red italic notice at the top of the
  map card, retaining its data and boundary caveats. Its slow colour pulse
  is disabled for reduced-motion preferences.
- Lint, typecheck, formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks
  covered filter selection, district navigation, mobile control sizing,
  flag dimensions and reduced motion. Source regeneration and owner UI review
  remain open.

## Simplify Home district selection

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the Home district picker while retaining the map's factsheet links
  and the factsheet's own district switcher. Moved the selection guidance into
  the red italic map notice and removed its original paragraph.
- Kept boundary and aspirational-source information in the map legend and
  source, inferred-unit and ranking qualifications with the source pill.
  Updated the unavailable-map message and region label to omit the picker.
- Lint, typecheck, formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Browser checks at 1440px and
  320px verified the two filters, 75 links, single guidance notice and local
  map scrolling; parameter selection and factsheet navigation also worked.
  Source regeneration and owner UI review remain open.

## Direction-aware maps and factsheet dialog

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Widened the content area, compacted the wrapping theme pills, enlarged the
  aspirational flags and made the map guidance blink except under reduced motion.
  The parameter map uses a tighter viewBox and a separate legend area.
- Both equity maps and the ranking table use identical direction-aware red
  shades: darker is worse for the selected indicator, not a composite score.
  Missing values and source qualifications remain explicit.
- Fitted the membership matrix without horizontal scrolling and retained its
  interpretation for assistive technology. District links now open scrollable
  factsheets in a dialog with a fixed red close control; direct routes remain.
- Lint, typecheck, formatting, 20 focused Node tests and the publication-verified
  83-route production build passed. Automated browser checks covered both
  directions, matching row and map colours, modal scrolling and focus, reduced
  motion, and matrix widths from 320 to 1920 CSS pixels. Original workbooks
  remain absent; source regeneration and owner UI review remain open.

## Refine map bands and factsheet dialog

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Reduced the Home factsheet dialog's maximum width to 1120px. Both Home maps
  now place blue aspirational flags centered above district names, and the
  visible illustrative-boundaries legend item is removed while its accessible
  caveat remains.
- Replaced the five red shades with three equal-width light-yellow, orange and
  red value bands shared by both maps and the ranking table. Red remains the
  worse end according to the source direction; missing values remain hatched.
- Lint, typecheck, formatting, 17 focused equity/map tests and the
  publication-verified production build passed. Prerendered output checks
  confirmed both maps' centered flag positions, legends and removed visible
  label. Source regeneration and owner manual UI acceptance remain open.

## Simplify map legends and color the matrix

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Both Home map legends put `Poor` at the red end according to the source
  direction, omit numeric endpoints and show the no-data key only for missing
  values. Equal-valued data are identified without assigning a poor end. The
  orange and yellow bands are lighter; the ranking header now says `Value`.
- Added source-based aspirational badges next to matrix district names and
  reused parameter-pill colors for column headers, tints and membership ticks.
  Membership, count shading, selection and non-membership semantics are retained.
- Lint, typecheck, formatting, 18 focused equity/map tests and the
  publication-verified production build passed. Prerendered output checks
  verified all 75 matrix rows, 13 matching column themes and source-based
  aspirational badges. Source regeneration and owner manual review remain open.

## Clarify focus-map borders and matrix count bands

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Darkened focus-map district borders, lightened the shared orange band and
  removed parameter-color overlays from matrix body cells. Matrix rows now
  use the shared three-band palette across observed named-parameter counts;
  red rows use light text and ticks for contrast. Counts are not severity scores.
- Lint, typecheck, formatting, 19 focused equity tests and the
  publication-verified production build passed. Prerendered checks confirmed
  75 focus-map districts and all 75 matrix row bands. The data suite ran 77
  tests with three errors because the original workbooks are absent. Source
  regeneration and owner manual UI review remain open.

## Match Home map borders

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Both Home maps now share the upper map's light district borders and matching
  hover and keyboard-focus outlines; their existing interactions are retained.
- Lint, typecheck, formatting, 19 focused equity tests and the
  publication-verified production build passed. Browser checks verified all
  75 district borders in each map and matching hover and focus styles.
  Source regeneration and owner manual UI review remain open.

## Refine district evidence and map legends

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the separate map-source and evidence explanations, retaining their
  source, ranking and inferred-unit qualifications in the relevant headings.
  Parameter headings show indicator counts and list each source once;
  numbered references preserve indicator attribution for mixed-source groups.
  Indicator cards use parameter-tinted fills, scrollbars use warm colours and
  both map legends fit their content.
- Lint, typecheck, formatting, 20 focused Node tests and the publication-verified
  production build passed. Browser checks at 1440px and 320px verified no page
  overflow, scrollbars, keyboard selection, indicator counts and a mixed-source
  group's original ranks and source references. The 77-test data suite has
  three errors and the source-verified build is blocked because the original
  workbooks are absent. Source regeneration and owner UI review remain open.

## Remove all-district parameter breakdown

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed Home's all-district parameter membership panel and its row-selection
  and highlighting behavior. The parameter selectors, map and
  selected-district evidence remain; source and generated data are unchanged.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Prerendered Home output confirms the breakdown is absent and the
  parameter map and district evidence remain. Owner UI acceptance remains open.

## Remove map context and reorder priority summary

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the parameter-map and selected-district context spans, along with
  their unused styles. The priority summary now follows the parameter map.
- Updated the current implementation, technical, design and Equity Planning
  documentation to match the rendered order and concise headings.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Prerendered Home confirms the priority summary follows the map and
  both context spans are absent. Owner UI acceptance remains open.

## Separate map and district evidence layout

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the themed map-card wrapper and the map/evidence canvas wrapper.
  The map now has its own horizontal scroll region; selected-district evidence
  is unboxed, beside the map on wide screens and below it on narrower screens.
- Updated the Equity Planning design and module references to match the
  responsive layout.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Browser checks confirmed map/evidence separation and the stacked
  layout at 1000px. Owner UI acceptance remains open.

## Fix factsheet hydration and footer licence dialog

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the iframe load-time mutation of the document's `<html>` class.
  Embedded factsheets now receive a server-rendered marker from `dialog=1`,
  while the embedded header is hidden with CSS.
- Combined the Official portal and Licences action in one footer paragraph.
  Licences opens both boundary notices in a dialog; the direct route remains.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Browser checks verified the inline dialog, no navigation, hidden
  embedded header and no hydration errors. Owner UI acceptance remains open.

## Refine factsheet labels and embedded dialog shell

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the parameter/indicator coverage counts and standalone source/inference notes from the factsheet hero and indicator section. Moved the aspirational-status pill beside the hero label and matched parameter navigation to Home's icon-led pills.
- Removed visible indicator codes from factsheet headings, Home selector labels, the Bottom 15 heading and selected-district evidence. Stable source codes remain as internal keys.
- Added a dedicated embedded-factsheet route with a static head marker and marked loading fallback. The marker is present in the first streamed HTML chunk before the global header/footer, preventing them from flashing in the dialog while keeping direct factsheets unchanged.
- Updated the current PRD, technical requirements, design reference and Equity Planning module documentation.
- Passed lint, typecheck, formatting and the publication-verified production build (159 generated routes; 124,755 committed observations verified). Browser checks confirmed hidden dialog header/footer, visible direct-route header/footer, no hydration/console errors, responsive 390px layout without horizontal overflow, Home parameter titles without codes, and selected-district evidence without code prefixes.

## Reorder Home equity evidence before district explorer

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Moved the parameter map and priority summary before the district explorer,
  keeping their DOM order aligned with the visible order.
- Updated the current PRD, technical requirements, design reference and Equity
  Planning module to describe the new section order. Source observations and
  interactions are unchanged.

## Show selectable priority district pills

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the frequency-count badges and separate priority cards. The 15
  priority district names now appear as selectable pills at the bottom of the
  parameter-map layout; selection updates its district map and evidence.
- Added visible aspirational-district flags and updated the PRD, technical,
  design and Equity Planning references.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Prerendered output contains all 15 priority-name buttons, six
  aspirational flags and no count badges. Browser checks confirmed that
  selecting Bahraich marks its pill pressed and displays its parameter
  evidence. Owner manual UI review remains open.

## Add a scrollable selected-district evidence table

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a parameter-coloured border and heading to selected-district evidence,
  with the district's matching source-list count out of 120 in an inline pill.
  Indicator values and source references remain; source-rank labels are
  omitted.
- Matched the wide evidence panel's height to the parameter map and made the
  panel scroll its table content beneath a sticky heading. Narrow layouts
  stack the panel below the map and cap its table scroll area. Updated the PRD,
  TRD, design reference and Equity Planning module.
- Verification: lint, formatting, typecheck and `npm run build:vercel` passed.
  Browser checks confirmed the count matched displayed rows (Hardoi: 23 of
  120), no source-rank labels, the colored header/border and panel scrolling
  below its sticky heading. At 1440px the map and panel both measured 922px;
  at 320px the table remained scrollable and the page had no horizontal
  overflow.
  Publication verification checked 124,755 observations across 104
  partitions; the production build generated 159 routes.

## Finalize the district evidence-panel layout and dialog

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Kept one normalized, non-derived source label per parameter group and
  removed the redundant "by parameter" wording from the evidence region's
  accessible label. Each listed indicator displays its source-specific
  "Worse when" direction in an inline red-text, red-bordered pill.
- The evidence panel begins beside the map toolbar at wide widths, keeps its
  table scroll and spans the toolbar and map rows; the map starts below the
  toolbar. Narrow layouts continue to stack the panel and retain capped table
  scrolling. The factsheet action opens the existing dialog without page
  navigation.
- Updated the current PRD, technical requirements, design reference and
  Equity Planning module. Production-browser checks confirmed alignment and
  scrolling at 1440px and responsive stacking/no horizontal overflow at
  320px. Sitapur's 38 listed indicators each showed a red direction pill.
  The factsheet button had no `href`, opened its dialog without changing the
  page URL, and Escape closed the dialog and restored focus.
- Lint, typecheck, formatting, 10 focused equity tests, `git diff --check`
  and `npm run build:vercel` passed. The build checked 124,755 observations
  across 104 partitions and generated 159 routes. No source workbooks,
  generated datasets or dependencies were changed.

## Animate Home theme pills in two continuous rows

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Split the 13 Home theme pills into two continuously moving marquee rows with
  opposite directions. Each row duplicates its pills for a seamless loop;
  duplicates are hidden from assistive technology. District factsheet
  parameter links remain static.
- Reduced-motion mode stops the animation, hides duplicate pills and retains
  manual horizontal scrolling.
- Updated the current PRD, design reference and Equity Planning module.
- Verification passed: lint, typecheck, formatting, and the publication-verified
  production build (124,755 observations across 104 partitions; 159 routes).
  Production-browser checks at 1440px confirmed two running rows with 7 and 6
  unique pills and opposite directions. At reduced motion and 320px, both
  tracks stop, duplicates are hidden, manual scrolling remains available, and
  the page has no horizontal overflow.

## Improve evidence header and map-label readability

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Right-aligned the factsheet action within the evidence heading. Parameter
  section names are bold, with source metadata displayed in an inline green
  pill.
- Increased the SVG map-label size, selected a clear sans-serif font, softened
  the outline and increased spacing for multi-line district labels on both
  Home maps.
- Updated the current PRD, technical requirements, design reference and
  Equity Planning module.
- Lint, typecheck, formatting, `git diff --check` and the
  publication-verified production build passed. Browser checks at 1440px
  confirmed right alignment, inline source pills, bold headings and larger
  labels on both maps. At 320px the page had no horizontal overflow.

## Show UP references in selected-district evidence

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added each indicator's matching UP value to its selected-district evidence
  row, using the existing source-checked value and unit formatting. Missing
  values remain explicit; no India comparison or substitute value is added.
- Updated the technical requirements, Equity Planning module and current
  implementation status.
- Focused district-equity tests, lint, typecheck, formatting and the
  publication-verified production build passed. Owner manual UI acceptance
  remains open.

## Connect selected district to evidence table

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a responsive arrow connector from the selected district box to the
  top of its evidence table.
- Updated the current PRD, technical requirements and Equity Planning module.
- Browser checks confirmed the connector joins the selected district box to
  the first visible evidence row at wide and narrow layouts. Lint, typecheck,
  formatting and the publication-verified production build passed.

## Show bottom-ten membership counts on the map

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the parameter map's percentage value with each district's count
  across the 120 source Bottom 10 lists. Higher frequencies use the red end of
  the scale; tooltips show counts out of 120, not percentages.
- Added a validated membership-count helper and a regression covering all
  district counts. Updated the PRD, design reference, technical requirements
  and Equity Planning module.
- Focused equity/map tests, lint, typecheck, formatting, `git diff --check` and
  the publication-verified production build passed. Browser checks confirmed
  Sitapur shows `38 of 120` and the legend identifies higher counts as more
  frequent. Owner manual UI acceptance remains open.

## Match evidence parameter icons to theme pills

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added the shared theme-pill icons to selected-district evidence parameter
  headings, using their existing parameter colours and decorative semantics.
- Updated the current PRD, technical requirements, design reference and Equity
  Planning module.
- Lint, typecheck, formatting, 11 focused district-equity tests and the
  publication-verified production build passed. Browser checks matched all 13
  parameter icons to the hero pills across district selections and checked
  the 320px layout. Owner manual UI acceptance remains open.

## Widen selected-district evidence card

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Used half the available space beyond the frequency map canvas to widen the
  evidence card on larger screens, retaining the existing narrow layouts.
- Updated the current PRD, technical requirements, design reference and Equity
  Planning module. Browser geometry checks covered five widths, including
  connector placement and the stacked mobile layout. Lint, typecheck,
  formatting and the publication-verified production build passed.

## Clarify frequency-map tooltip wording

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Changed frequency-map tooltip and accessible district labels to say
  `vulnerable out of 120`, retaining the source Bottom 10 membership counts.
- Updated the PRD and Equity Planning module. Browser checks confirmed Pilibhit,
  Bahraich and Jaunpur labels and hover text; lint, typecheck, formatting and
  the publication-verified production build passed.

## Stabilise and restyle the evidence arrow

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Anchored the arrow to the visible evidence area rather than a scrolling row;
  it hides when the selected district scrolls out of the map viewport.
- Replaced the dotted line with a solid tapered arrow whose fill matches the
  selected district and whose outline matches map borders. Updated the PRD,
  technical requirements, design reference and Equity Planning module.
- Browser checks covered desktop and mobile table scrolling, keyboard scrolling,
  map-scroll hide/restore and all three district colours. Lint, typecheck,
  formatting, 11 focused district-equity tests and the publication-verified
  production build passed. Owner manual UI acceptance remains open.

## Show selected district beside the arrow

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a pill near the arrow's table end with the selected district's
  frequency-map hover text. It follows selection, remains fixed while the
  evidence scrolls and hides with the arrow when the district is offscreen.
- Updated the PRD, technical requirements, design reference and Equity Planning
  module. Browser checks covered desktop and mobile positioning, selection,
  scrolling and a long district name. Lint, typecheck, formatting, 11 focused
  district-equity tests and the publication-verified production build passed.
  Owner manual UI acceptance remains open.

## Show all frequency-map indicators

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the empty evidence area's duplicate legend with a district-selection
  notice. Suppressed the selected district's duplicate map tooltip, retained
  and lowered its arrow pill, and labelled counts out of 120 indicators.
- Added a scrollable dialog after the map legend with all 120 source indicators,
  grouped by parameter and showing their source, direction and UP value. Units
  remain qualified as inferred.
- Browser checks covered desktop and 320px layouts, selection, other-district
  tooltips, scrolling, dialog close and focus return. All 120 rendered titles,
  sources, directions and UP values matched the published data. The 11 focused
  district-equity tests, lint, typecheck, formatting and publication-verified
  build passed. Source regeneration and owner manual UI acceptance remain open.

## Refine indicator dialog and evidence controls

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Styled the indicator dialog trigger and header in orange, and grouped
  indicators into parameter-coloured cards with sources inline in their
  headings. Mixed-source groups retain per-indicator source labels, and the
  shorter header note preserves the inferred-unit qualification.
- Made the factsheet action a filled button, enlarged the district heading and
  gave parameter-count pills red text and borders.
- Browser checks covered desktop and 320px layouts, dialog scrolling and focus
  return, and factsheet opening. All 120 rendered titles, exact sources,
  directions and UP values matched the publication. Lint, typecheck,
  formatting, 11 focused tests and the publication-verified build passed.
  Source regeneration and owner manual UI acceptance remain open.

## Size district evidence to its content

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Let the desktop evidence panel grow with its collapsed or expanded groups
  up to its existing map-height limit, then scroll. Kept the narrow-screen
  table's existing 32rem scroll limit.
- Browser checks covered collapsed, expanded and overflowing content and
  keyboard scrolling at desktop and narrow widths. Lint, typecheck,
  formatting, 11 district-equity tests and the publication-verified build
  passed; source regeneration remains a separate gate.

## Home: show the Grade 3 Language India benchmark

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Verified WB-IN and WB-UP Tab-41 are the same Assessment 2024 PARAKH
  Grade 3 Language total-percent measure. India is 64% (`WB-IN!Tab-41!B5`);
  the UP value is 68% in WB-IN, WB-UP and the equity snapshot. All 75
  district values match WB-UP Tab-41 after applying the registered PARAKH
  spelling aliases. Both workbook hashes matched the values in
  [source-files](./Data/source-files.md) before and after read-only inspection.
- Added only this verified benchmark to the Grade 3 Language heading as
  adjacent `UP 68%` and India-flagged `India 64%` pills. Removed the visible
  “value” labels and kept the district ranking table at its original three
  columns. Other indicators do not show an India benchmark.
- Updated the current implementation status, equity coverage and module
  documentation. Public redistribution rights remain open under OQ-006;
  broader attachment clearance remains open under OQ-013.
- Validation passed: 11 focused district-equity tests, lint, typecheck,
  formatting, publication verification and the 159-page production build.
  Browser checks confirmed both pills appear inline, the Grade 3 Language
  India figure is 64%, and the ranking table still has three columns. Owner
  manual UI acceptance remains open.

## Home: make missing India benchmarks explicit

**Date:** 2026-12-22. **Status:** Implemented locally; additional India
benchmarks remain gated on verification and display clearance.

- Kept the India pill visible for every indicator; when no matching benchmark
  has been verified and cleared, it says `Unavailable` instead of disappearing.
  The existing Grade 3 Language benchmark is unchanged.
- Reconciled the Grade 3 Mathematics candidate: India 60% in WB-IN Tab-41
  `O5`, UP 64% in both workbooks and the equity snapshot, and all 75 district
  values in WB-UP Tab-41 `P` after applying registered aliases. The
  lowest-first top ten matches the source list. Both workbooks matched their
  registered hashes before and after read-only inspection. The national
  candidate remains withheld pending display clearance under OQ-006/OQ-013.
- Browser checks confirmed the unavailable state for Grade 3 Mathematics,
  the retained 64% Language value, and the original three table columns.
  Eleven district-equity tests, lint, typecheck, formatting, publication
  verification and the production build passed. Owner UI acceptance remains
  open.

## Home: display fetched same-measure India benchmarks

**Date:** 2026-12-22. **Status:** Implemented locally at the owner's explicit
request; owner manual UI acceptance and public-release rights remain open.

- Replaced the single-indicator benchmark with a generated snapshot for 61
  matching selector entries: 47 PARAKH entries (including repeated measures)
  for Assessment 2024 and 14 UDISE+ transition/dropout entries for 2025-26.
  The selected heading now shows those India values beside UP with the flag,
  not in another table column; the other 59 remain explicitly unavailable.
- Added a read-only extractor following Table Index titles and registered
  national/district measure bindings. Both UP aggregates and all 75 district
  values reconcile for every mapped entry. Both source hashes pass before
  and after extraction; deterministic `--check` reproduces the snapshot.
  Source workbooks are unchanged.
- Retained full numeric precision, periods, India cells, subtraction operands
  and inferred units in provenance. Gaps use percentage points. Tab-45's
  registry count classification remains explicit alongside the heading's
  inferred-percent interpretation; no broad registry correction was made.
- Validation passed: 10 Python extraction tests, 21 focused Node tests,
  lint, typecheck, formatting, publication verification and the 159-page
  production build. Browser selector checks confirmed Mathematics 60%,
  below-basic 33%, signed gaps (-10/4 pp), transition 93.81%, dropout 3.63%,
  correct periods and the unavailable state. Pill bounds confirm inline
  placement and the ranking table still has three columns.
- This supersedes the earlier local single-indicator display restriction,
  not OQ-006 public redistribution rights or the remaining OQ-013 gates.

## Home: label all-indicator and district-evidence benchmarks

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Clarified that the dialog's former standalone number was UP's reference,
  whereas selected-district evidence cards displayed district values.
  Removed those standalone displays. Both now show only labelled UP and
  INDIA value pills, with the India flag, irrespective of district selection.
- Reused one benchmark component across the dialog, district-evidence cards
  and ranking heading. Membership grouping retains each matched national
  benchmark. Periods, provenance, inferred units and unavailable values are
  unchanged; district selection still filters source-list memberships.
  District numeric values remain available in maps, rankings and factsheets.
- Validation passed: 12 focused Node tests, lint, typecheck, source formatting,
  publication verification and the 159-page production build. Rendering tests
  cover all 120 benchmark pairs, including gaps and unmatched indicators.
  Browser checks verified 120 UP/India pairs and flags with and without Agra
  selected, no standalone values, and the same benchmark-only presentation
  in Agra's 24 evidence cards. No source data was changed.

## District factsheets: add the India benchmark beside UP

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Added the shared flag-marked INDIA pill immediately after the existing UP
  pill in district indicator value rows, retaining the district's own value
  and the UP pill's accessible label. The comparison pills stay grouped
  inline and wrap responsively when space is insufficient.
- Both direct factsheets and their dialog routes receive the same validated
  national benchmark metadata: 61 matched values with periods/cells/unit notes,
  and 59 explicit unavailable states. National comparisons do not replace
  district observations or alter exports and source data.
- Validation passed: 12 focused Node tests (including benchmark joins across
  all 75 factsheets), lint, typecheck, source formatting, publication
  verification and the 159-page production build. Browser checks of Sitapur's
  dialog verified 120 retained district values, 120 India flags immediately
  after UP, 59 unavailable states and inline placement for all 61 matched pairs.

## Home: restore selected-district indicator values

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Restored the selected district's source-list value in a labelled pill beside
  UP and India in its evidence cards. Values retain their source units and
  explicit missing markers. The all-120-indicators dialog remains unchanged.
- Thirteen focused Node tests, lint, typecheck, formatting, publication
  verification and the 159-page production build passed. Browser checks
  confirmed source-matched values for Bahraich and Sitapur and no district
  pills in the 120-indicator dialog. Source regeneration remains a separate
  open gate; no source data was changed.

## Home: space district and UP pill labels

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Matched the spacing between district and UP labels and their values to the
  India pill in selected-district evidence. Browser inspection confirmed
  5.6px gaps in all three pills; lint, typecheck, formatting and the
  publication-verified production build passed.

## Dashboard: Supabase sign-in

**Date:** 2026-12-22. **Status:** Implemented locally; real-project sign-in,
hosted operation and owner manual UI acceptance remain open.

- Added email/password sign-in for existing Supabase users, sign-out and a
  server-side gate for dashboard routes. Verified sessions refresh through
  HTTP-only cookies; authenticated responses are private and non-cacheable.
  The application uses the configured URL and publishable key, not the secret key.
- No registration UI or roles were added. The Supabase project's account
  provisioning and sign-up policy remain owner decisions; repository access
  still grants access to the committed data.
- Five mock-service authentication tests and 13 equity regressions passed,
  along with lint, typecheck, formatting and the publication-verified
  160-page build. Browser tests against a local mock confirmed rejected
  credentials, return to a protected factsheet, dashboard access, sign-out,
  and a `private, no-store` authenticated response. No real account or
  Supabase project was used in testing.

## Sign-in: warm dashboard styling

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Restyled the sign-in page with an orange introduction, labelled inputs and
  a matching action button. The two-panel layout stacks on narrow screens;
  authentication and sign-out error handling are unchanged.
- Five mock-service authentication tests, lint, typecheck, formatting and
  the publication-verified production build passed. Browser checks at 320,
  375, 768 and 1440 pixels confirmed responsive layout, visible focus,
  the return path and the sign-out error retry control.

## Sign-in: equity introduction and full-width panel

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Moved the equity-planning hero, theme carousel and exclusion note to the
  sign-in introduction. The dashboard now starts with the district-frequency
  map and retains an accessible page heading. The sign-in panel fills the
  available main area with reduced vertical spacing and stacks on narrow screens.
- Authentication and equity regression tests, lint, typecheck, formatting and
  the publication-verified production build passed. Production markup checks
  confirmed the relocated introduction, sign-in form and dashboard map order.

## Sign-in: remove nested introduction card

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Placed the equity introduction text, theme carousel and exclusion note
  directly on the orange login background, without the former hero card.
- Authentication tests, lint, typecheck, formatting and the publication-verified
  production build passed. Production markup confirms the introduction and
  carousel remain present without the nested card.

## Sign-in: illustrative map and compact layout

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a static, unlabelled district map using the existing approval-gated
  boundaries, with its illustrative caveat and an explicit unavailable state.
  The introduction shows validated equity source labels and retains the theme
  carousel. The sign-in form is more compact and removes the requested copy.
- Widened the shared header and footer relative to the main content, removed
  the header subtitle and made the footer compact and dark while preserving
  its disclaimer, attribution and links.
- Lint, typecheck, formatting, 18 authentication/equity tests, publication
  verification and the production publication build passed. A production
  response check found 75 non-interactive district paths and the caveat.
  The source-verified build and three of 80 pipeline tests remain blocked by
  the absent original workbooks; no source integrity checks were bypassed.

## Sign-in: remove map caption

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the `District boundaries are illustrative, not certified official.`
  caption and its login-only CSS rule from the sign-in district map.

## Sign-in: remove map borders and left-align SVG

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed district path strokes from the sign-in map and left-aligned the
  map figure in the login introduction.

## Sign-in: restyle the exclusion note

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Changed the sign-in exclusion note to a white pill, left-aligned in the
  lower-left area of the login introduction.

## Sign-in: remove visible field labels

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the visible Email and Password labels from the sign-in form while
  retaining accessible names and existing placeholders on both inputs.

## Sign-in: match header brand color

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Aligned the header brand text color with the warm brown text used by the
  sign-in introduction.

## Brand: open-book icon and app icons

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the `UP` header brand mark with an open-book icon and added matching
  SVG, ICO and Apple-touch icon assets.

## Routing: sign-in landing and dashboard

**Status:** Implemented locally; owner manual UI acceptance remains open.

- The default route now sends an unauthenticated visitor through sign-in and
  sends an authenticated visitor to `/udise-plus`. A sign-in without an
  explicit return destination defaults to `/udise-plus`.
- Preserved the existing Equity Planning page at `/equity-planning` and
  updated the shared navigation and route documentation.
- Added authentication regression coverage for the default redirect target
  and sign-in fallback.

## Authentication: separate sign-out and inactivity timeout

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Styled Sign out as a red, white-text control in its own card, separated from
  the dashboard navigation on desktop and in the mobile menu.
- Added automatic sign-out after one hour without pointer, keyboard, touch or
  scrolling activity. Visibility changes recheck elapsed inactivity when
  background timers are throttled.
- Added a boundary test for the one-hour timeout.

## Equity Planning: split Access, ECCE and Poverty display groups

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the combined R14 display label with separate Access (A1-A3), ECCE
  (A4-A6) and Poverty Indicators (A7) groups in the hero, selectors,
  selected-district evidence, all-indicators dialog and district factsheets.
- Kept the published source parameter, indicator IDs, values and ordering
  unchanged. A7 remains identified by its source title as a poverty proxy.
- Added regression coverage ensuring every published indicator maps to
  exactly one display group.
