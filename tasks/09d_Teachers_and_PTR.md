# 09d Teachers and PTR

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### TEACH-001 - Teachers and PTR analytics module

| Field | Value |
|---|---|
| Task_ID | TEACH-001 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR analytics module |
| Description | Build the teachers and PTR module (FR-008) with Tab-13 and Tab-14 kept separate. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | TEACH-001.1;TEACH-001.2;TEACH-001.3;TEACH-001.4;TEACH-001.5;TEACH-001.6 |
| Deliverable | Module 09d teachers and PTR section |
| Acceptance_Criteria | All six subtasks Done; Tab-13 and Tab-14 values never merged. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 107.

### TEACH-001.1 - Teachers and PTR source mapping

| Field | Value |
|---|---|
| Task_ID | TEACH-001.1 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR source mapping |
| Description | Map Tab-13 and Tab-14 indicators separately, with their distinct PTR definitions and population bases. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2 |
| Deliverable | Source map for teachers and PTR |
| Acceptance_Criteria | Tab-13 and Tab-14 bindings are separate; each PTR definition is cited. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/table-inventory.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 108.

### TEACH-001.2 - Teachers and PTR selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | TEACH-001.2 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR selectors and filter validity |
| Description | Build teacher selectors limited to supported combinations for each source table separately. |
| Priority | High |
| Status | In Review |
| Dependencies | TEACH-001.1;DATA-006 |
| Deliverable | Teachers and PTR selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; no cross-table combination is offered unless supported. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 109.

### TEACH-001.3 - Teachers and PTR UI components

| Field | Value |
|---|---|
| Task_ID | TEACH-001.3 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR UI components |
| Description | Build teacher KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | TEACH-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Teachers and PTR components |
| Acceptance_Criteria | Cards show unit, source and period; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 110.

### TEACH-001.4 - Teachers and PTR chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | TEACH-001.4 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each teachers and PTR chart. |
| Priority | High |
| Status | In Review |
| Dependencies | TEACH-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for teachers and PTR |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 111.

### TEACH-001.5 - Teachers and PTR omissions and missing data

| Field | Value |
|---|---|
| Task_ID | TEACH-001.5 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR omissions and missing data |
| Description | Show no-data for missing teacher observations and list unsupported sections. |
| Priority | High |
| Status | In Review |
| Dependencies | TEACH-001.2;UI-003.3 |
| Deliverable | Omissions handling for teachers and PTR |
| Acceptance_Criteria | Missing values show no-data; no zero or substituted value appears. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 112.

### TEACH-001.6 - Teachers and PTR acceptance tests

| Field | Value |
|---|---|
| Task_ID | TEACH-001.6 |
| Phase | 9 Education Analytics |
| Module | 09d Teachers and PTR |
| Task_Title | Teachers and PTR acceptance tests |
| Description | Run the teachers and PTR acceptance tests, including a check that Tab-13 and Tab-14 are never merged. |
| Priority | High |
| Status | In Review |
| Dependencies | TEACH-001.4;TEACH-001.5 |
| Deliverable | Teachers and PTR acceptance test file |
| Acceptance_Criteria | Tests pass, including the separate-table check. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-008;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 113.

