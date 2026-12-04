# 09g Progression

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### PROG-001 - Progression analytics module

| Field | Value |
|---|---|
| Task_ID | PROG-001 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression analytics module |
| Description | Build the progression module (FR-011): promotion, repetition, dropout, transition and retention. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | PROG-001.1;PROG-001.2;PROG-001.3;PROG-001.4;PROG-001.5;PROG-001.6 |
| Deliverable | Module 09g progression section |
| Acceptance_Criteria | All six subtasks Done; rates are shown only where the source supports them. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 128.

### PROG-001.1 - Progression source mapping

| Field | Value |
|---|---|
| Task_ID | PROG-001.1 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression source mapping |
| Description | Map promotion, repetition, dropout, transition and retention indicators to registry IDs and source tables. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2 |
| Deliverable | Source map for progression |
| Acceptance_Criteria | Each rate maps to a registry indicator ID; unmapped rates are listed. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/table-inventory.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 129.

### PROG-001.2 - Progression selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | PROG-001.2 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression selectors and filter validity |
| Description | Build progression selectors limited to supported year, district and level combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | PROG-001.1;DATA-006 |
| Deliverable | Progression selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 130.

### PROG-001.3 - Progression UI components

| Field | Value |
|---|---|
| Task_ID | PROG-001.3 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression UI components |
| Description | Build progression KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | PROG-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Progression components |
| Acceptance_Criteria | Cards show unit, source and period; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 131.

### PROG-001.4 - Progression chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | PROG-001.4 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each progression chart. |
| Priority | High |
| Status | In Review |
| Dependencies | PROG-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for progression |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 132.

### PROG-001.5 - Progression omissions and missing data

| Field | Value |
|---|---|
| Task_ID | PROG-001.5 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression omissions and missing data |
| Description | Show no-data for missing progression observations and list unsupported rates. |
| Priority | High |
| Status | In Review |
| Dependencies | PROG-001.2;UI-003.3 |
| Deliverable | Omissions handling for progression |
| Acceptance_Criteria | Missing rates show no-data; no zero or substituted value appears. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 133.

### PROG-001.6 - Progression acceptance tests

| Field | Value |
|---|---|
| Task_ID | PROG-001.6 |
| Phase | 9 Education Analytics |
| Module | 09g Progression |
| Task_Title | Progression acceptance tests |
| Description | Run the progression acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | PROG-001.4;PROG-001.5 |
| Deliverable | Progression acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-011;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 134.

