# 09j Finance

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### FIN-001 - Finance analytics module

| Field | Value |
|---|---|
| Task_ID | FIN-001 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance analytics module |
| Description | Build the finance module (FR-014): expenditure percentage series, finance history and CMS supplementary data. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | FIN-001.1;FIN-001.2;FIN-001.3;FIN-001.4;FIN-001.5;FIN-001.6 |
| Deliverable | Module 09j finance section |
| Acceptance_Criteria | All six subtasks Done; finance periods are never relabelled. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/historical-data.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 149.

### FIN-001.1 - Finance source mapping

| Field | Value |
|---|---|
| Task_ID | FIN-001.1 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance source mapping |
| Description | Map expenditure percentage, finance history and CMS supplementary indicators; Tab-45 formula meaning must be resolved first (OQ-008). |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-011;DATA-004.1;DATA-007.2 |
| Deliverable | Source map for finance |
| Acceptance_Criteria | Each indicator maps to a registry ID and period; Tab-45 items are listed as blocked until OQ-008 closes. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014;FR-023;FR-025 |
| Related_Document | memory-bank/Data/historical-data.md;memory-bank/OPEN_QUESTIONS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 150.

### FIN-001.2 - Finance selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | FIN-001.2 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance selectors and filter validity |
| Description | Build finance selectors limited to supported year, district and series combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | FIN-001.1;DATA-006 |
| Deliverable | Finance selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 151.

### FIN-001.3 - Finance UI components

| Field | Value |
|---|---|
| Task_ID | FIN-001.3 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance UI components |
| Description | Build finance KPI cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | FIN-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | Finance components |
| Acceptance_Criteria | Cards show unit, source and period; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 152.

### FIN-001.4 - Finance chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | FIN-001.4 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each finance chart; percentage series are labelled with units. |
| Priority | High |
| Status | In Review |
| Dependencies | FIN-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for finance |
| Acceptance_Criteria | Each chart has a summary and table; units are stated in text. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 153.

### FIN-001.5 - Finance omissions and missing data

| Field | Value |
|---|---|
| Task_ID | FIN-001.5 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance omissions and missing data |
| Description | Show no-data for missing finance observations and list unsupported series. |
| Priority | High |
| Status | In Review |
| Dependencies | FIN-001.2;UI-003.3 |
| Deliverable | Omissions handling for finance |
| Acceptance_Criteria | Missing values show no-data; no estimate or other year is substituted. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 154.

### FIN-001.6 - Finance acceptance tests

| Field | Value |
|---|---|
| Task_ID | FIN-001.6 |
| Phase | 9 Education Analytics |
| Module | 09j Finance |
| Task_Title | Finance acceptance tests |
| Description | Run the finance acceptance tests on fixtures and generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | FIN-001.4;FIN-001.5 |
| Deliverable | Finance acceptance test file |
| Acceptance_Criteria | Tests pass and results are recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-014;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 155.

