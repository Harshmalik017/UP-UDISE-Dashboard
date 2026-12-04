# 09e Enrolment

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### ENROL-001 - Enrolment analytics module

| Field | Value |
|---|---|
| Task_ID | ENROL-001 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment analytics module |
| Description | Build the enrolment module (FR-009) with source-mapped cards, charts, tables, omissions and acceptance tests. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | ENROL-001.1;ENROL-001.2;ENROL-001.3;ENROL-001.4;ENROL-001.5;ENROL-001.6 |
| Deliverable | Module 09e enrolment section |
| Acceptance_Criteria | All six subtasks Done; every enrolment value traces to a registry indicator. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 114.

### ENROL-001.1 - Enrolment source mapping

| Field | Value |
|---|---|
| Task_ID | ENROL-001.1 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment source mapping |
| Description | Map enrolment indicators by level, gender and social group to registry IDs and source tables. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2 |
| Deliverable | Source map for enrolment |
| Acceptance_Criteria | Each item maps to a registry indicator ID and source table; unmapped items are listed. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/table-inventory.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 115.

### ENROL-001.2 - Enrolment selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | ENROL-001.2 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment selectors and filter validity |
| Description | Build enrolment selectors for year, district, level, gender and social group, limited to supported combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | ENROL-001.1;DATA-006 |
| Deliverable | Enrolment selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 116.

### ENROL-001.3 - Enrolment UI components

| Field | Value |
|---|---|
| Task_ID | ENROL-001.3 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment UI components |
| Description | Build enrolment KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | ENROL-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Enrolment components |
| Acceptance_Criteria | Cards show unit, source and period; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 117.

### ENROL-001.4 - Enrolment chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | ENROL-001.4 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each enrolment chart. |
| Priority | High |
| Status | In Review |
| Dependencies | ENROL-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for enrolment |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 118.

### ENROL-001.5 - Enrolment omissions and missing data

| Field | Value |
|---|---|
| Task_ID | ENROL-001.5 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment omissions and missing data |
| Description | Show no-data for missing enrolment observations and list unsupported sections. |
| Priority | High |
| Status | In Review |
| Dependencies | ENROL-001.2;UI-003.3 |
| Deliverable | Omissions handling for enrolment |
| Acceptance_Criteria | Missing values show no-data; no zero or substituted value appears. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 119.

### ENROL-001.6 - Enrolment acceptance tests

| Field | Value |
|---|---|
| Task_ID | ENROL-001.6 |
| Phase | 9 Education Analytics |
| Module | 09e Enrolment |
| Task_Title | Enrolment acceptance tests |
| Description | Run the enrolment acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | ENROL-001.4;ENROL-001.5 |
| Deliverable | Enrolment acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-009;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 120.

