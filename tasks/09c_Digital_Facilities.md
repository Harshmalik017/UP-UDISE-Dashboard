# 09c Digital Facilities

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### DIGITAL-001 - Digital facilities analytics module

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities analytics module |
| Description | Build the digital facilities module (included in FR-007) with source-mapped cards, charts, tables, omissions and acceptance tests. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | DIGITAL-001.1;DIGITAL-001.2;DIGITAL-001.3;DIGITAL-001.4;DIGITAL-001.5;DIGITAL-001.6 |
| Deliverable | Module 09c digital facilities section |
| Acceptance_Criteria | All six subtasks Done; the module shows only indicators with a registry binding. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 100.

### DIGITAL-001.1 - Digital facilities source mapping

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001.1 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities source mapping |
| Description | Map digital facility indicators (computer, internet and related measures) to registry IDs and source tables. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2 |
| Deliverable | Source map for digital facilities |
| Acceptance_Criteria | Each item maps to a registry indicator ID and source table; unmapped items are listed. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/table-inventory.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 101.

### DIGITAL-001.2 - Digital facilities selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001.2 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities selectors and filter validity |
| Description | Build digital facilities selectors limited to supported combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | DIGITAL-001.1;DATA-006 |
| Deliverable | Digital facilities selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 102.

### DIGITAL-001.3 - Digital facilities UI components

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001.3 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities UI components |
| Description | Build digital facilities KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | DIGITAL-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Digital facilities components |
| Acceptance_Criteria | Cards show unit, source and period; all controls are keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 103.

### DIGITAL-001.4 - Digital facilities chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001.4 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities chart and table equivalents |
| Description | Provide a text summary and semantic table equivalent for each digital facilities chart. |
| Priority | High |
| Status | In Review |
| Dependencies | DIGITAL-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for digital facilities |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 104.

### DIGITAL-001.5 - Digital facilities omissions and missing data

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001.5 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities omissions and missing data |
| Description | Show no-data for missing digital facility observations and list unsupported sections. |
| Priority | High |
| Status | In Review |
| Dependencies | DIGITAL-001.2;UI-003.3 |
| Deliverable | Omissions handling for digital facilities |
| Acceptance_Criteria | Missing values show no-data; no zero or substituted value appears. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 105.

### DIGITAL-001.6 - Digital facilities acceptance tests

| Field | Value |
|---|---|
| Task_ID | DIGITAL-001.6 |
| Phase | 9 Education Analytics |
| Module | 09c Digital Facilities |
| Task_Title | Digital facilities acceptance tests |
| Description | Run the digital facilities acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | DIGITAL-001.4;DIGITAL-001.5 |
| Deliverable | Digital facilities acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-007;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 106.

