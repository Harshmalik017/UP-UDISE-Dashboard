# 09h PGI

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### PGI-001 - PGI analytics module

| Field | Value |
|---|---|
| Task_ID | PGI-001 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI analytics module |
| Description | Build the PGI module (FR-012) showing categorical grades only; no arbitrary numeric ranking. Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | PGI-001.1;PGI-001.2;PGI-001.3;PGI-001.4;PGI-001.5;PGI-001.6 |
| Deliverable | Module 09h PGI section |
| Acceptance_Criteria | All six subtasks Done; PGI grades remain categorical labels. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 135.

### PGI-001.1 - PGI source mapping

| Field | Value |
|---|---|
| Task_ID | PGI-001.1 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI source mapping |
| Description | Map PGI grade indicators to registry IDs; the Akanshi-1 label meaning must be resolved first (OQ-009). |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-011;DATA-004.1;DATA-007.2 |
| Deliverable | Source map for PGI |
| Acceptance_Criteria | Each grade maps to its label; unresolved labels are listed and not displayed as a rank. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/OPEN_QUESTIONS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 136.

### PGI-001.2 - PGI selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | PGI-001.2 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI selectors and filter validity |
| Description | Build PGI selectors limited to supported year, district and grade combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | PGI-001.1;DATA-006 |
| Deliverable | PGI selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 137.

### PGI-001.3 - PGI UI components

| Field | Value |
|---|---|
| Task_ID | PGI-001.3 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI UI components |
| Description | Build PGI grade cards and section layout from shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | PGI-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | PGI components |
| Acceptance_Criteria | Cards show the categorical grade with its source and period; keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 138.

### PGI-001.4 - PGI chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | PGI-001.4 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI chart and table equivalents |
| Description | Provide a summary and semantic table equivalent for each PGI chart; grade categories are labelled with text, not colour alone. |
| Priority | High |
| Status | In Review |
| Dependencies | PGI-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for PGI |
| Acceptance_Criteria | Each chart has a summary and table; grades carry text labels; no numeric ranking is created. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 139.

### PGI-001.5 - PGI omissions and missing data

| Field | Value |
|---|---|
| Task_ID | PGI-001.5 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI omissions and missing data |
| Description | Show no-data for missing PGI observations and list unsupported grade series. |
| Priority | High |
| Status | In Review |
| Dependencies | PGI-001.2;UI-003.3 |
| Deliverable | Omissions handling for PGI |
| Acceptance_Criteria | Missing grades show no-data; no default grade is substituted. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 140.

### PGI-001.6 - PGI acceptance tests

| Field | Value |
|---|---|
| Task_ID | PGI-001.6 |
| Phase | 9 Education Analytics |
| Module | 09h PGI |
| Task_Title | PGI acceptance tests |
| Description | Run the PGI acceptance tests, including a check that no numeric ranking is produced. |
| Priority | High |
| Status | In Review |
| Dependencies | PGI-001.4;PGI-001.5 |
| Deliverable | PGI acceptance test file |
| Acceptance_Criteria | Tests pass, including the no-ranking check. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-012;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 141.

