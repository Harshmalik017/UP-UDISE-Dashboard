# 09b Infrastructure

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### INFRA-001 - Infrastructure analytics module

| Field | Value |
|---|---|
| Task_ID | INFRA-001 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure analytics module |
| Description | Build the infrastructure module (FR-007) with source-mapped cards, charts, tables, omissions and acceptance tests. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | INFRA-001.1;INFRA-001.2;INFRA-001.3;INFRA-001.4;INFRA-001.5;INFRA-001.6 |
| Deliverable | Module 09b infrastructure section |
| Acceptance_Criteria | All six subtasks Done; every value traces to a registry indicator. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 93.

### INFRA-001.1 - Infrastructure source mapping

| Field | Value |
|---|---|
| Task_ID | INFRA-001.1 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure source mapping |
| Description | Map infrastructure indicators to registry IDs and source tables, including the classroom and building measures. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2 |
| Deliverable | Source map for infrastructure |
| Acceptance_Criteria | Each item maps to a registry indicator ID and source table; unmapped items are listed. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/table-inventory.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 94.

### INFRA-001.2 - Infrastructure selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | INFRA-001.2 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure selectors and filter validity |
| Description | Build infrastructure selectors limited to supported year, district, level and indicator combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | INFRA-001.1;DATA-006 |
| Deliverable | Infrastructure selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked with feedback. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 95.

### INFRA-001.3 - Infrastructure UI components

| Field | Value |
|---|---|
| Task_ID | INFRA-001.3 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure UI components |
| Description | Build infrastructure KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | INFRA-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Infrastructure components |
| Acceptance_Criteria | Cards show unit, source and period; all controls are keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 96.

### INFRA-001.4 - Infrastructure chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | INFRA-001.4 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure chart and table equivalents |
| Description | Provide a text summary and semantic table equivalent for each infrastructure chart. |
| Priority | High |
| Status | In Review |
| Dependencies | INFRA-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for infrastructure |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 97.

### INFRA-001.5 - Infrastructure omissions and missing data

| Field | Value |
|---|---|
| Task_ID | INFRA-001.5 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure omissions and missing data |
| Description | Show no-data for missing infrastructure observations and list unsupported sections in the omissions summary. |
| Priority | High |
| Status | In Review |
| Dependencies | INFRA-001.2;UI-003.3 |
| Deliverable | Omissions handling for infrastructure |
| Acceptance_Criteria | Missing values show no-data; no zero or substituted value appears. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 98.

### INFRA-001.6 - Infrastructure acceptance tests

| Field | Value |
|---|---|
| Task_ID | INFRA-001.6 |
| Phase | 9 Education Analytics |
| Module | 09b Infrastructure |
| Task_Title | Infrastructure acceptance tests |
| Description | Run the infrastructure acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | INFRA-001.4;INFRA-001.5 |
| Deliverable | Infrastructure acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 99.

