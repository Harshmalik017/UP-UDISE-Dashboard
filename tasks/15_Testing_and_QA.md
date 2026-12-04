# 15 Testing and QA

Tasks in this sheet: 12. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 1, In Progress 0, Blocked 0, In Review 11, Done 0.

## Tasks

### TEST-001 - Data, schema and reconciliation tests

| Field | Value |
|---|---|
| Task_ID | TEST-001 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Data, schema and reconciliation tests |
| Description | Test the generated data for schema validity and reconciliation within defined tolerances. |
| Priority | Critical |
| Status | In Review |
| Dependencies | TEST-001.1;TEST-001.2 |
| Deliverable | Data and reconciliation test suite |
| Acceptance_Criteria | Both subtasks Done and the suite passes on the generated JSON. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-007;NFR-012 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 188.

### TEST-001.1 - JSON schema validation tests

| Field | Value |
|---|---|
| Task_ID | TEST-001.1 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | JSON schema validation tests |
| Description | Validate every generated JSON file against the observation and registry schema. |
| Priority | Critical |
| Status | In Review |
| Dependencies | DATA-007.2 |
| Deliverable | JSON schema validation tests |
| Acceptance_Criteria | Every generated file passes schema validation; a deliberately broken fixture fails. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-012 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/Architecture/json-database-design.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 189.

### TEST-001.2 - Reconciliation tests by unit and precision

| Field | Value |
|---|---|
| Task_ID | TEST-001.2 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Reconciliation tests by unit and precision |
| Description | Test source totals and district sums against tolerances defined by unit and precision. |
| Priority | Critical |
| Status | In Review |
| Dependencies | DATA-008.2;TEST-001.1 |
| Deliverable | Reconciliation test suite |
| Acceptance_Criteria | Tests fail when differences exceed the tolerance table; the tolerance table is versioned with the pipeline. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-007 |
| Related_Document | memory-bank/Data/data-validation.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 190.

### TEST-002 - Type, lint and build gate

| Field | Value |
|---|---|
| Task_ID | TEST-002 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Type, lint and build gate |
| Description | Run strict types, lint and production build for the current local implementation; owner handles manual UI review (DEC-026). |
| Priority | Critical |
| Status | In Review |
| Dependencies | FOUND-002.1;FOUND-001.1 |
| Deliverable | Engineering command outcomes in memory-bank/ChangeLog.md |
| Acceptance_Criteria | Type checking and lint have zero errors, and production build/prebuild succeed. No automated or owner manual UI acceptance is inferred. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-024;NFR-006 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: non-UI lint/type/build and focused source/helper regressions; no UI automation or full production acceptance claim. See ChangeLog Entry 46. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 191.

### TEST-003 - Unit and integration tests for selectors and aliases

| Field | Value |
|---|---|
| Task_ID | TEST-003 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Unit and integration tests for selectors and aliases |
| Description | Test selectors, filter validity, alias joins and the coverage resolver. |
| Priority | High |
| Status | In Review |
| Dependencies | FILTER-001.2;DATA-003.2;FOUND-002.2 |
| Deliverable | Unit and integration test files |
| Acceptance_Criteria | Tests cover all six PARAKH aliases, supported and unsupported combinations, and pass. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-004;FR-013;FR-016;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 192.

### TEST-004 - Component state tests

| Field | Value |
|---|---|
| Task_ID | TEST-004 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Component state tests |
| Description | Test every component state: default, empty, no-data, unavailable, error and focus. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-004;UI-003.3 |
| Deliverable | Component test suite |
| Acceptance_Criteria | Each state in the component state matrix has a passing test. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-021;NFR-002;NFR-004;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 193.

### TEST-005 - End-to-end navigation and filter flows

| Field | Value |
|---|---|
| Task_ID | TEST-005 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | End-to-end navigation and filter flows |
| Description | Test navigation, global filters and URL state end to end. |
| Priority | High |
| Status | In Review |
| Dependencies | LAYOUT-002;FILTER-001.5;FOUND-002.2 |
| Deliverable | Navigation and filter end-to-end tests |
| Acceptance_Criteria | Browser tests pass for every grouped navigation route and each filter flow. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-002;FR-016;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Deferred at owner request (DEC-023). Browser automation and runner removed; owner will manually review routes/filters. Historical tests do not certify redesigned UI. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 194.

### TEST-006 - End-to-end factsheet and map flows

| Field | Value |
|---|---|
| Task_ID | TEST-006 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | End-to-end factsheet and map flows |
| Description | Test the home, map, state and district factsheet flows end to end. |
| Priority | High |
| Status | In Review |
| Dependencies | MAP-001.6;STATE-003;DIST-006;HOME-004 |
| Deliverable | Factsheet and map end-to-end tests |
| Acceptance_Criteria | Browser tests pass for map selection, each state and district factsheet route and PDF trigger. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-003;FR-004;FR-005;FR-015;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Deferred at owner request (DEC-023). Owner manual map/factsheet/PDF review pending; map additionally approval-gated. No automated UI checks run. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 195.

### TEST-007 - End-to-end export and comparison flows

| Field | Value |
|---|---|
| Task_ID | TEST-007 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | End-to-end export and comparison flows |
| Description | Test CSV, dictionary, comparison and PDF download flows end to end. |
| Priority | High |
| Status | In Review |
| Dependencies | EXPORT-005;EXPORT-006;COMP-003 |
| Deliverable | Export and comparison end-to-end tests |
| Acceptance_Criteria | Browser tests confirm downloads succeed with correct file names and content, and no print dialog opens. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017;FR-018;FR-019;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Deferred at owner request (DEC-023). Expanded factsheet exports await owner manual download/content review; browser automation removed. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 196.

### TEST-008 - Responsive and accessibility verification

| Field | Value |
|---|---|
| Task_ID | TEST-008 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Responsive and accessibility verification |
| Description | Verify responsive layouts at defined widths and WCAG 2.2 AA behaviour including keyboard, focus, reduced motion and colour-independent meaning. |
| Priority | Critical |
| Status | In Review |
| Dependencies | UI-004;LAYOUT-001.1;LAYOUT-001.2;TEST-005 |
| Deliverable | Responsive and accessibility test report |
| Acceptance_Criteria | Automated and manual checks at each defined width show zero critical violations; keyboard-only pass recorded; reduced-motion checked. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-002;NFR-001;NFR-002;NFR-003;NFR-004;NFR-005 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/Designs/responsive-design.md |
| Owner | AI Agent |
| Notes | M7. Deferred at owner request (DEC-023). Owner manual responsive/keyboard/accessibility review pending; axe/browser automation removed. No current conformance claim. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 197.

### TEST-009 - Browser and performance measurement

| Field | Value |
|---|---|
| Task_ID | TEST-009 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | Browser and performance measurement |
| Description | Measure payload sizes and route load times in the browser before setting thresholds. |
| Priority | High |
| Status | In Review |
| Dependencies | TEST-006;DATA-007.3 |
| Deliverable | Performance measurement report |
| Acceptance_Criteria | Measurements are recorded per route and payload; thresholds are proposed only after measurement. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-009;NFR-005 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 198.

### TEST-010 - A4 export layout verification

| Field | Value |
|---|---|
| Task_ID | TEST-010 |
| Phase | 15 Testing and QA |
| Module | 15 Testing and QA |
| Task_Title | A4 export layout verification |
| Description | Verify state, district and comparison PDFs against the A4 landscape rules. |
| Priority | Critical |
| Status | Not Started |
| Dependencies | EXPORT-003;COMP-003 |
| Deliverable | A4 export verification report |
| Acceptance_Criteria | Each PDF type is A4 landscape with pagination, attribution, applied filters and page numbers. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;NFR-008 |
| Related_Document | memory-bank/Designs/report-layouts.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M7. DEC-026: historical acceptance backlog only, not active automated UI-test work; owner performs manual UI review. No passing run is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 199.

