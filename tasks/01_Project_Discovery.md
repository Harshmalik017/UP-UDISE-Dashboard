# 1 Project Discovery

Tasks in this sheet: 16. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 0, Done 16.

## Tasks

### DISC-001 - Freeze discovery baseline and source inventory

| Field | Value |
|---|---|
| Task_ID | DISC-001 |
| Phase | 1 Project Discovery |
| Module | project-discovery |
| Task_Title | Freeze discovery baseline and source inventory |
| Description | Verify both source workbook paths and SHA-256 hashes, record workspace and tool findings, reconcile index entries with sheet names, classify non-table sheets, and create PROJECT_DISCOVERY.md first. |
| Priority | High |
| Status | Done |
| Dependencies | (none) |
| Deliverable | memory-bank/PROJECT_DISCOVERY.md; memory-bank/Data/workbook-inventory.md |
| Acceptance_Criteria | 106 worksheets accounted for (58 WB-IN + 48 WB-UP); 104 data tables identified; both SHA-256 values match the plan. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-012;NFR-016 |
| Related_Document | memory-bank/PROJECT_DISCOVERY.md;memory-bank/Data/workbook-inventory.md;memory-bank/Data/source-files.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DISC-001. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 2.

### DISC-002 - Catalogue all data tables

| Field | Value |
|---|---|
| Task_ID | DISC-002 |
| Phase | 1 Project Discovery |
| Module | data-processing |
| Task_Title | Catalogue all data tables |
| Description | Catalogue all 104 data tables: actual and index titles, populated ranges, header levels, source family, period, grain, dimensions, units, footnotes and limitations; inspect supplementary blocks. |
| Priority | High |
| Status | Done |
| Dependencies | DISC-001 |
| Deliverable | memory-bank/Data/table-inventory.csv; memory-bank/Data/workbook-inventory.md |
| Acceptance_Criteria | table-inventory.csv has 104 rows with unique IDs; no sheet omitted or assumed identical. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-012 |
| Related_Document | memory-bank/Data/table-inventory.csv;memory-bank/Data/workbook-inventory.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DISC-002. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 3.

### DISC-003 - Audit geography and district aliases

| Field | Value |
|---|---|
| Task_ID | DISC-003 |
| Phase | 1 Project Discovery |
| Module | data-processing |
| Task_Title | Audit geography and district aliases |
| Description | Separate UP aggregate rows from the 75 canonical districts; record the 6 PARAKH spelling aliases; flag the district-titled Tab-10 sheet with India, state and UT rows and Lalitpur's absent Other schools block. |
| Priority | High |
| Status | Done |
| Dependencies | DISC-002 |
| Deliverable | memory-bank/Data/district-aliases.csv; memory-bank/Data/management-classification.md |
| Acceptance_Criteria | 75 canonical districts and 6 explicit aliases recorded; 35 district-bearing and 12 non-district tables explained; no UP aggregate counted as a district. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-004;FR-022 |
| Related_Document | memory-bank/Data/district-aliases.csv;memory-bank/Data/management-classification.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DISC-003. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 4.

### DISC-004 - Build semantic indicator inventory

| Field | Value |
|---|---|
| Task_ID | DISC-004 |
| Phase | 1 Project Discovery |
| Module | data-processing |
| Task_Title | Build semantic indicator inventory |
| Description | Classify count, percent, ratio, currency and grade measures; resolve header paths; distinguish source variants; assign stable IDs without collapsing different PTR or population definitions. |
| Priority | High |
| Status | Done |
| Dependencies | DISC-002 |
| Deliverable | memory-bank/Data/indicator-registry.csv; memory-bank/INDICATOR_INVENTORY.md; memory-bank/Data/indicator-classification.md |
| Acceptance_Criteria | indicator-registry.csv has 3,847 bindings, 2,142 unique indicator IDs, unique source header paths, and explicit status for remaining source mapping or denominator blocks. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/INDICATOR_INVENTORY.md;memory-bank/Data/indicator-classification.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DISC-004; current registry and source-audit evidence supersede the initial discovery counts. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 5.

### DISC-005 - Define coverage and quality rules

| Field | Value |
|---|---|
| Task_ID | DISC-005 |
| Phase | 1 Project Discovery |
| Module | data-processing |
| Task_Title | Define coverage and quality rules |
| Description | Define source-aware years, state and district support, valid dimension combinations, missing and suppression markers, estimate qualifiers and additivity checks. |
| Priority | High |
| Status | Done |
| Dependencies | DISC-003;DISC-004 |
| Deliverable | memory-bank/Data/coverage-matrix.csv; memory-bank/DATA_COVERAGE_MATRIX.md; memory-bank/Data/data-validation.md |
| Acceptance_Criteria | coverage-matrix.csv has 104 rows; DATA_COVERAGE_MATRIX.md and data-validation.md link each unsupported section and unresolved interpretation to a task. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-021;FR-022;FR-023;FR-025;NFR-007 |
| Related_Document | memory-bank/Data/coverage-matrix.csv;memory-bank/DATA_COVERAGE_MATRIX.md;memory-bank/Data/data-validation.md;memory-bank/Data/historical-data.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DISC-005. District-sum additivity remains NOT established (RISK-008). |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 6.

### DOC-001 - Write PRD and acceptance catalogue

| Field | Value |
|---|---|
| Task_ID | DOC-001 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Write PRD and acceptance catalogue |
| Description | Write the PRD and acceptance catalogue: personas and journeys, page requirements, supported filters, UP-only scope, one-click exports, omission explanations, accessibility and exclusions, with unique FR and NFR IDs. |
| Priority | Critical |
| Status | Done |
| Dependencies | DISC-005 |
| Deliverable | memory-bank/PRD.md; memory-bank/ACCEPTANCE_CRITERIA.md |
| Acceptance_Criteria | PRD defines FR-001 to FR-025 and NFR-001 to NFR-016 with testable outcomes; no feature is claimed as implemented. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-016;FR-018;FR-021;NFR-015;NFR-016 |
| Related_Document | memory-bank/PRD.md;memory-bank/ACCEPTANCE_CRITERIA.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DOC-001. Personas are proposals pending confirmation. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 7.

### DOC-002 - Write TRD and architecture set

| Field | Value |
|---|---|
| Task_ID | DOC-002 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Write TRD and architecture set |
| Description | Write the TRD and ten architecture documents covering source-to-JSON design, typed selectors, routes, state, maps, exports and deployment; record decisions and alternatives. |
| Priority | Critical |
| Status | Done |
| Dependencies | DOC-001 |
| Deliverable | memory-bank/TRD.md; memory-bank/Architecture/system-architecture.md; memory-bank/DECISIONS.md |
| Acceptance_Criteria | TRD.md and the 10 Architecture files exist; planned versus implemented status is explicit; DECISIONS.md records DEC-001 to DEC-018. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;FR-025;NFR-009;NFR-010;NFR-011 |
| Related_Document | memory-bank/TRD.md;memory-bank/Architecture/system-architecture.md;memory-bank/DECISIONS.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DOC-002. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 8.

### DOC-003 - Specify design system and page layouts

| Field | Value |
|---|---|
| Task_ID | DOC-003 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Specify design system and page layouts |
| Description | Specify design tokens, clay surfaces, contrast and focus, typography, shell, responsive breakpoints, charts and tables, factsheets and A4-landscape export layouts. |
| Priority | High |
| Status | Done |
| Dependencies | DOC-001 |
| Deliverable | memory-bank/Designs/design-system.md; memory-bank/Designs/report-layouts.md; memory-bank/Designs/responsive-design.md |
| Acceptance_Criteria | Eleven Designs files exist with component states; A4-landscape rules are in report-layouts.md. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-001;NFR-002;NFR-003;NFR-004;NFR-005;NFR-008 |
| Related_Document | memory-bank/Designs/design-system.md;memory-bank/Designs/report-layouts.md;memory-bank/Designs/responsive-design.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DOC-003. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 9.

### DOC-004 - Specify the 19 module documents

| Field | Value |
|---|---|
| Task_ID | DOC-004 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Specify the 19 module documents |
| Description | Specify all 19 module documents: per-page data mapping, dimensions, source years, interactions, components, unavailable behaviour and acceptance tests; reference real table and indicator IDs. |
| Priority | High |
| Status | Done |
| Dependencies | DOC-001;DOC-002;DOC-003 |
| Deliverable | memory-bank/Modules/*.md (19 files) |
| Acceptance_Criteria | 19 module documents exist with registry-valid table and indicator IDs and FR/NFR links; ten analytics task sheets have explicit module mappings. Current module sources and routes were reconciled to DEC-021. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-003;FR-005;FR-006;FR-007;FR-008;FR-009;FR-010;FR-011;FR-012;FR-013;FR-014;FR-015;FR-017;FR-020;FR-021 |
| Related_Document | memory-bank/PRD.md;memory-bank/TRD.md;memory-bank/Designs/dashboard-home.md |
| Owner | AI Agent |
| Notes | M0. Acceptance verified 2026-12-03: 19 module docs checked for required sections and registry-valid indicator IDs; all ten analytics task sheets are present. Digital facilities and inclusion are separate routes documented within their related module specs. See memory-bank/ChangeLog.md Entry 9. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 10.

### DOC-005 - Document verification policy and deployment prerequisites

| Field | Value |
|---|---|
| Task_ID | DOC-005 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Document verification policy and deployment prerequisites |
| Description | Keep the engineering verification policy and deployment requirements; retire the separate Testing document set at the owner's request (DEC-026). |
| Priority | High |
| Status | Done |
| Dependencies | DOC-002;DOC-003 |
| Deliverable | memory-bank/PROJECT_STATUS.md; memory-bank/Deployment/production-checklist.md |
| Acceptance_Criteria | Verification policy assigns manual UI review to the owner, retains engineering/source-integrity checks, and documents unverified deployment prerequisites. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006;NFR-009;NFR-010;NFR-011;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/Deployment/production-checklist.md |
| Owner | AI Agent |
| Notes | M0. Reserved work package DOC-005. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 11.

### TASK-001 - Build canonical task register

| Field | Value |
|---|---|
| Task_ID | TASK-001 |
| Phase | 1 Project Discovery |
| Module | task-register |
| Task_Title | Build canonical task register |
| Description | Build the canonical task hierarchy across all 17 phases with unique parent and subtask IDs, real prerequisites, requirement links, honest statuses and owners in TASK_REGISTER.csv. |
| Priority | High |
| Status | Done |
| Dependencies | DOC-004;DOC-005 |
| Deliverable | tasks/TASK_REGISTER.csv |
| Acceptance_Criteria | CSV has 15 columns per row, unique IDs, no missing or cyclic dependencies, every FR and NFR referenced; validator passes. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-015;NFR-016 |
| Related_Document | tasks/TASK_REGISTER.csv;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M0. Acceptance verified 2026-12-03: renderer validates the 213-row register, all FR/NFR IDs are referenced, dependencies/cycles pass, and required fields are populated. See ChangeLog Entry 9. Phase Three: existing Task_IDs reused; DEC-025 supersedes old multi-page/sidebar navigation scope. Acceptance statuses unchanged. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 12.

### TASK-002 - Render task views and release plan

| Field | Value |
|---|---|
| Task_ID | TASK-002 |
| Phase | 1 Project Discovery |
| Module | task-register |
| Task_Title | Render task views and release plan |
| Description | Render MASTER_TASKS, TASK_PROGRESS, TASK_DEPENDENCIES, RELEASE_PLAN, README and the phase sheets from the CSV using render_tasks.py. |
| Priority | High |
| Status | Done |
| Dependencies | TASK-001 |
| Deliverable | tasks/render_tasks.py; tasks/MASTER_TASKS.md; tasks/TASK_PROGRESS.md; tasks/TASK_DEPENDENCIES.md; tasks/RELEASE_PLAN.md; tasks/README.md; tasks/01_Project_Discovery.md |
| Acceptance_Criteria | render_tasks.py runs under py -3.11; MASTER_TASKS.md and TASK_PROGRESS.md totals match; 17 phase sheets, 10 analytics module sheets, and milestones M0 to M9 are present. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-015;NFR-016 |
| Related_Document | tasks/TASK_REGISTER.csv;tasks/README.md |
| Owner | AI Agent |
| Notes | M0. Acceptance verified 2026-12-03: 32 generated Markdown views are current; 17 phase sheets and 10 analytics module sheets are present. See ChangeLog Entry 9. Phase Three: regenerate rendered task views after this Notes-only register update; no manual edits to generated sheets. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 13.

### DOC-006 - Write root operating docs and control documents

| Field | Value |
|---|---|
| Task_ID | DOC-006 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Write root operating docs and control documents |
| Description | Write AGENTS.md and README.md, update the Memory Bank index, status, risks, open questions, decisions and changelog, and link all documentation and task sheets with relative paths. |
| Priority | High |
| Status | Done |
| Dependencies | TASK-002 |
| Deliverable | AGENTS.md; README.md; memory-bank/index.md; memory-bank/ChangeLog.md |
| Acceptance_Criteria | Root AGENTS.md and README.md exist with relative links; the disclaimer is copied verbatim; ChangeLog entries are append-only. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-013;NFR-014;NFR-016 |
| Related_Document | memory-bank/index.md;memory-bank/PROJECT_STATUS.md;memory-bank/RISKS_AND_ISSUES.md;memory-bank/OPEN_QUESTIONS.md;memory-bank/ChangeLog.md |
| Owner | AI Agent |
| Notes | M0. Acceptance verified 2026-12-03: README, AGENTS, index, status, decisions, risks, open questions, and append-only changelog are present and reconciled with current project status. See ChangeLog Entry 9. Phase Three: current controls, architecture/design/module docs and owner decision notes reconciled to scrolling Home; historical evidence retained. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 14.

### QA-001 - Structural validation of Phase One

| Field | Value |
|---|---|
| Task_ID | QA-001 |
| Phase | 1 Project Discovery |
| Module | qa |
| Task_Title | Structural validation of Phase One |
| Description | Validate the manifest, meaningful content, links and anchors, catalogues, IDs, CSV shape, dependencies, cycles, status rules, progress arithmetic and FR/NFR traceability. |
| Priority | Critical |
| Status | Done |
| Dependencies | DOC-006 |
| Deliverable | Validation report of structural checks |
| Acceptance_Criteria | All plan section 11 structural checks pass or blockers are documented; no success claimed from file existence alone. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md;tasks/TASK_REGISTER.csv |
| Owner | AI Agent |
| Notes | M0. Acceptance verified 2026-12-03: 110 manifest outputs present/non-empty; 0 broken Markdown links/anchors; module IDs resolve; core catalogue keys unique; task renderer --check and all 12 task tests pass. See ChangeLog Entry 9. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 15.

### QA-002 - Source-accuracy validation of Phase One

| Field | Value |
|---|---|
| Task_ID | QA-002 |
| Phase | 1 Project Discovery |
| Module | qa |
| Task_Title | Source-accuracy validation of Phase One |
| Description | Check domain accuracy against workbook evidence: 104 tables, 75 districts, aliases, grains, years, units and markers; confirm source hashes are unchanged. |
| Priority | Critical |
| Status | Done |
| Dependencies | QA-001 |
| Deliverable | Source-to-document review record |
| Acceptance_Criteria | Review passes with no fabricated district, history, score or definition; source SHA-256 values unchanged (AC-007). |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-012;NFR-015;FR-022 |
| Related_Document | memory-bank/Data/coverage-matrix.csv;memory-bank/Data/district-aliases.csv |
| Owner | AI Agent |
| Notes | M0. Verified 2026-12-03: 106 workbook sheets/104 tables accounted for; 75 Tab-1 districts match canonical aliases; six approved alias labels found in listed sheets; all 57 WB-IN rows are state/UT grain; registry totals reconciled; both workbook hashes unchanged. Open semantic/unit questions remain explicit and block publication.) DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 16.

### DOC-007 - Publish documentation-generation report

| Field | Value |
|---|---|
| Task_ID | DOC-007 |
| Phase | 1 Project Discovery |
| Module | documentation |
| Task_Title | Publish documentation-generation report |
| Description | Publish the M0 acceptance report with counts, source-resolution requirements and the next ready task. Reference DEC-021 approval and continue through FOUND-000; do not stop at this handoff during the authorised local Phase Two run. |
| Priority | High |
| Status | Done |
| Dependencies | QA-002 |
| Deliverable | memory-bank/PROJECT_STATUS.md; tasks/TASK_PROGRESS.md |
| Acceptance_Criteria | Deliverables and verified acceptance evidence are linked; counts match current views; DEC-021 is referenced without claiming retrospective implementation acceptance. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md;tasks/TASK_PROGRESS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M0. Completed 2026-12-03. Handoff records verified evidence and outstanding source risks; Phase Two continues under DEC-021. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 17.

