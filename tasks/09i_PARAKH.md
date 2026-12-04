# 09i PARAKH

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### PARAKH-001 - PARAKH analytics module

| Field | Value |
|---|---|
| Task_ID | PARAKH-001 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH analytics module |
| Description | Build the PARAKH module (FR-013) for assessment year 2024 with the six district aliases applied. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | PARAKH-001.1;PARAKH-001.2;PARAKH-001.3;PARAKH-001.4;PARAKH-001.5;PARAKH-001.6 |
| Deliverable | Module 09i PARAKH section |
| Acceptance_Criteria | All six subtasks Done; every PARAKH output is labelled 2024. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/district-aliases.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 142.

### PARAKH-001.1 - PARAKH source mapping and alias application

| Field | Value |
|---|---|
| Task_ID | PARAKH-001.1 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH source mapping and alias application |
| Description | Map PARAKH indicators to registry IDs and apply the six reviewed district aliases. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-003.2;DATA-005;DATA-004.1 |
| Deliverable | Source map for PARAKH |
| Acceptance_Criteria | Each indicator maps with period 2024; each alias resolves to one canonical district. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013;FR-023;FR-025 |
| Related_Document | memory-bank/Data/district-aliases.csv;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 143.

### PARAKH-001.2 - PARAKH selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | PARAKH-001.2 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH selectors and filter validity |
| Description | Build PARAKH selectors limited to 2024 and supported district, level and subject combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | PARAKH-001.1;DATA-006 |
| Deliverable | PARAKH selector configuration |
| Acceptance_Criteria | Only supported combinations are offered; no other year is offered. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 144.

### PARAKH-001.3 - PARAKH UI components

| Field | Value |
|---|---|
| Task_ID | PARAKH-001.3 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH UI components |
| Description | Build PARAKH KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | PARAKH-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | PARAKH components |
| Acceptance_Criteria | Cards show unit, 2024 period and source; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 145.

### PARAKH-001.4 - PARAKH chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | PARAKH-001.4 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each PARAKH chart. |
| Priority | High |
| Status | In Review |
| Dependencies | PARAKH-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for PARAKH |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 146.

### PARAKH-001.5 - PARAKH omissions and missing data

| Field | Value |
|---|---|
| Task_ID | PARAKH-001.5 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH omissions and missing data |
| Description | Show no-data for missing PARAKH observations and list unsupported sections. |
| Priority | High |
| Status | In Review |
| Dependencies | PARAKH-001.2;UI-003.3 |
| Deliverable | Omissions handling for PARAKH |
| Acceptance_Criteria | Missing values show no-data; no value from another year is shown. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 147.

### PARAKH-001.6 - PARAKH acceptance tests

| Field | Value |
|---|---|
| Task_ID | PARAKH-001.6 |
| Phase | 9 Education Analytics |
| Module | 09i PARAKH |
| Task_Title | PARAKH acceptance tests |
| Description | Run the PARAKH acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | PARAKH-001.4;PARAKH-001.5 |
| Deliverable | PARAKH acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-013;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 148.

