# 12 Comparative Analysis

Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 6, Done 1.

## Tasks

### COMP-001 - Agree multi-district selection limit

| Field | Value |
|---|---|
| Task_ID | COMP-001 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | Agree multi-district selection limit |
| Description | Apply the owner-approved four-district limit plus optional UP reference from DEC-021; preserve selections on narrow screens and reject excess or duplicates visibly. |
| Priority | High |
| Status | Done |
| Dependencies | (none) |
| Deliverable | Recorded limit decision and matching comparison contract |
| Acceptance_Criteria | Decision states four selected districts maximum with UP reference additional; contracts agree and COMP-002.1 uses the approved limit. Do not re-ask the owner. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017 |
| Related_Document | memory-bank/OPEN_QUESTIONS.md;memory-bank/DECISIONS.md;memory-bank/PRD.md |
| Owner | Developer |
| Notes | M6. OQ-001 resolved by owner approval in DEC-021. PRD, plan, acceptance criteria, comparison module and COMP-002.1 contract agree on four districts plus optional UP. This records the decision only; comparison implementation and tests remain outstanding. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 170.

### COMP-002 - Comparison engine and selection

| Field | Value |
|---|---|
| Task_ID | COMP-002 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | Comparison engine and selection |
| Description | Build district-vs-district and district-vs-UP comparison with compatibility checks, limited to these two scopes (DEC-014). |
| Priority | High |
| Status | In Review |
| Dependencies | COMP-002.1;COMP-002.2;COMP-002.3;COMP-002.4 |
| Deliverable | Comparison feature |
| Acceptance_Criteria | All four subtasks Done; incompatible comparisons are blocked with a reason. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017;FR-022 |
| Related_Document | memory-bank/PRD.md;memory-bank/Designs/report-layouts.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 171.

### COMP-002.1 - Build district selection with limit

| Field | Value |
|---|---|
| Task_ID | COMP-002.1 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | Build district selection with limit |
| Description | Build the district picker that enforces the selection limit from COMP-001. |
| Priority | High |
| Status | In Review |
| Dependencies | COMP-001;DIST-002;UI-002.1 |
| Deliverable | District multi-select control |
| Acceptance_Criteria | Selection beyond the limit is blocked with a message; the control is keyboard operable. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017;NFR-002 |
| Related_Document | memory-bank/Designs/component-guidelines.md;memory-bank/PRD.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 172.

### COMP-002.2 - Compatibility-checked comparison engine

| Field | Value |
|---|---|
| Task_ID | COMP-002.2 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | Compatibility-checked comparison engine |
| Description | Compute comparisons only when indicator, unit, period and level are compatible; block other pairs with a reason. |
| Priority | High |
| Status | In Review |
| Dependencies | COMP-002.1;DATA-006;DIST-003 |
| Deliverable | Comparison computation module with unit tests |
| Acceptance_Criteria | Unit tests show compatible pairs compute and incompatible pairs are blocked; missing values are shown as no-data. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017;FR-022;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv;memory-bank/RISKS_AND_ISSUES.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 173.

### COMP-002.3 - Comparison chart and table equivalents

| Field | Value |
|---|---|
| Task_ID | COMP-002.3 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | Comparison chart and table equivalents |
| Description | Render each comparison chart with a companion data table using the shared chart wrapper. |
| Priority | High |
| Status | In Review |
| Dependencies | COMP-002.2;UI-003.2;UI-002.3 |
| Deliverable | Comparison chart and table views |
| Acceptance_Criteria | Every comparison chart has a table equivalent; values are not conveyed by colour alone. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 174.

### COMP-002.4 - Comparison acceptance tests

| Field | Value |
|---|---|
| Task_ID | COMP-002.4 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | Comparison acceptance tests |
| Description | Test allowed, blocked and no-data comparisons against the acceptance criteria. |
| Priority | High |
| Status | In Review |
| Dependencies | COMP-002.3 |
| Deliverable | Comparison test suite |
| Acceptance_Criteria | Tests for allowed, blocked and no-data comparisons pass. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-017;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 175.

### COMP-003 - One-click comparison PDF

| Field | Value |
|---|---|
| Task_ID | COMP-003 |
| Phase | 12 Comparative Analysis |
| Module | 12 Comparative Analysis |
| Task_Title | One-click comparison PDF |
| Description | Add a one-click PDF download for comparison outputs using the shared export service. |
| Priority | Critical |
| Status | In Review |
| Dependencies | COMP-002.3;EXPORT-003 |
| Deliverable | Comparison PDF download |
| Acceptance_Criteria | One click downloads the comparison PDF with no print dialog; output meets the A4 landscape rules. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;FR-017 |
| Related_Document | memory-bank/Architecture/export-architecture.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 176.

