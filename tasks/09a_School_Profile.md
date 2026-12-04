# 09a School Profile

Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).

## Tasks

### SCHOOL-001 - School profile analytics module

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile analytics module |
| Description | Build the school profile module as aggregate school statistics only (FR-006). Parent of six subtasks. |
| Priority | High |
| Status | In Review |
| Dependencies | SCHOOL-001.1;SCHOOL-001.2;SCHOOL-001.3;SCHOOL-001.4;SCHOOL-001.5;SCHOOL-001.6 |
| Deliverable | Module 09a school profile section |
| Acceptance_Criteria | All six subtasks Done; the module never renders an individual school record. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006 |
| Related_Document | memory-bank/PRD.md;memory-bank/Data/indicator-registry.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 86.

### SCHOOL-001.1 - School profile source mapping

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001.1 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile source mapping |
| Description | Map every school profile card, chart and table to registry indicator IDs and source tables; map district-level school counts to the 75-district registry. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-004.1;DATA-007.2;DATA-003.1 |
| Deliverable | Source map for the school profile module |
| Acceptance_Criteria | Each item maps to a registry indicator ID and source table; unmapped items are listed, not guessed. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006;FR-025 |
| Related_Document | memory-bank/Data/indicator-registry.csv;memory-bank/Data/table-inventory.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 87.

### SCHOOL-001.2 - School profile selectors and filter validity

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001.2 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile selectors and filter validity |
| Description | Build selectors for year, district, level and indicator limited to registry-supported combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | SCHOOL-001.1;DATA-006 |
| Deliverable | School profile selector configuration |
| Acceptance_Criteria | Selectors offer only supported combinations; invalid combinations are blocked with visible feedback. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006;FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 88.

### SCHOOL-001.3 - School profile UI components

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001.3 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile UI components |
| Description | Build KPI cards and section layout for the school profile module using shared components. |
| Priority | High |
| Status | In Review |
| Dependencies | SCHOOL-001.2;UI-003.1;LAYOUT-002 |
| Deliverable | School profile components |
| Acceptance_Criteria | Cards show unit, source and period; every control is keyboard operable with visible focus. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006;NFR-002 |
| Related_Document | memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 89.

### SCHOOL-001.4 - School profile chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001.4 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile chart and table equivalents |
| Description | Provide a text summary and a semantic table equivalent for every school profile chart. |
| Priority | High |
| Status | In Review |
| Dependencies | SCHOOL-001.3;UI-003.2;UI-002.3 |
| Deliverable | Chart and table equivalents for school profile |
| Acceptance_Criteria | Every chart has a summary and table; no series relies on colour alone. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 90.

### SCHOOL-001.5 - School profile omissions and missing data

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001.5 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile omissions and missing data |
| Description | Show no-data for missing school profile observations and list unsupported sections in the omissions summary. |
| Priority | High |
| Status | In Review |
| Dependencies | SCHOOL-001.2;UI-003.3 |
| Deliverable | Omissions handling for school profile |
| Acceptance_Criteria | Missing values show no-data; no zero, state value or other year is substituted. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 91.

### SCHOOL-001.6 - School profile acceptance tests

| Field | Value |
|---|---|
| Task_ID | SCHOOL-001.6 |
| Phase | 9 Education Analytics |
| Module | 09a School Profile |
| Task_Title | School profile acceptance tests |
| Description | Run the school profile acceptance tests on fixtures and on the generated JSON. |
| Priority | High |
| Status | In Review |
| Dependencies | SCHOOL-001.4;SCHOOL-001.5 |
| Deliverable | School profile acceptance test file |
| Acceptance_Criteria | Tests pass; no individual school identifier is rendered anywhere in the module. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-006;NFR-015;NFR-016 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M5. Shared source-series route, observed filters, chart/table views, provenance, omissions and exports implemented. All topic routes exercised in production Chromium. Bespoke module visualization/content depth and complete source-data prerequisites remain open. See memory-bank/PROJECT_STATUS.md and memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 92.

