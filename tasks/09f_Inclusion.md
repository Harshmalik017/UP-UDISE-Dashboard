# 09f Inclusion

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### INCL-001 - Inclusion analytics module

| Field | Value |
|---|---|
| Task_ID | INCL-001 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion analytics module |
| Description | Build the inclusion module (FR-010): GER, age-specific enrolment rate, GPI and social groups. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | INCL-001.1;INCL-001.2;INCL-001.3;INCL-001.4;INCL-001.5;INCL-001.6 |
| Deliverable | Module 09f inclusion section |
| Acceptance_Criteria | All six subtasks Done; GER and age-specific rates are never shown as the same measure. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 121.

### INCL-001.1 - Inclusion source mapping

| Field | Value |
|---|---|
| Task_ID | INCL-001.1 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion source mapping |
| Description | Map GER, age-specific enrolment rate, GPI and social group indicators to registry IDs, keeping each definition distinct. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2 |
| Deliverable | Source map for inclusion |
| Acceptance_Criteria | Each indicator has its own definition, unit and binding; no two definitions are merged. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/indicator-classification.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 122.

### INCL-001.2 - Inclusion selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | INCL-001.2 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion selectors and filter validity |
| Description | Build inclusion selectors for year, district, level and social group limited to supported combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | INCL-001.1;DATA-006 |
| Deliverable | Inclusion selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 123.

### INCL-001.3 - Inclusion UI components

| Field | Value |
|---|---|
| Task_ID | INCL-001.3 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion UI components |
| Description | Build inclusion KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | INCL-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Inclusion components |
| Acceptance_Criteria | Cards show unit, source and period; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 124.

### INCL-001.4 - Inclusion chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | INCL-001.4 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each inclusion chart. |
| Priority | High |
| Status | In Review |
| Dependencies | INCL-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for inclusion |
| Acceptance_Criteria | Each chart has a summary and table; no colour-only meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 125.

### INCL-001.5 - Inclusion omissions and missing data

| Field | Value |
|---|---|
| Task_ID | INCL-001.5 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion omissions and missing data |
| Description | Show no-data for missing inclusion observations and list unsupported sections. |
| Priority | High |
| Status | In Review |
| Dependencies | INCL-001.2;UI-003.3 |
| Deliverable | Omissions handling for inclusion |
| Acceptance_Criteria | Missing values show no-data; no zero or substituted value appears. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 126.

### INCL-001.6 - Inclusion acceptance tests

| Field | Value |
|---|---|
| Task_ID | INCL-001.6 |
| Phase | 9 Education Analytics |
| Module | 09f Inclusion |
| Task_Title | Inclusion acceptance tests |
| Description | Run the inclusion acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | INCL-001.4;INCL-001.5 |
| Deliverable | Inclusion acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-010;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 127.

