# 11 Filters and Interactions

Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 5, Done 2.

## Tasks

### FILTER-001 - Global filter model

| Field | Value |
|---|---|
| Task_ID | FILTER-001 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Global filter model |
| Description | Build the global filter model whose options come only from registry-supported valid combinations. |
| Priority | High |
| Status | In Review |
| Dependencies | FILTER-001.1;FILTER-001.2;FILTER-001.3;FILTER-001.4;FILTER-001.5 |
| Deliverable | Global filter model and UI |
| Acceptance_Criteria | All five subtasks Done; no hard-coded option lists remain in filter code. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-016;FR-025 |
| Related_Document | memory-bank/Designs/navigation.md;memory-bank/TRD.md |
| Owner | AI Agent |
| Notes | M3. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 163.

### FILTER-001.1 - Derive filter support matrix from coverage

| Field | Value |
|---|---|
| Task_ID | FILTER-001.1 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Derive filter support matrix from coverage |
| Description | Derive the supported years, districts, levels, management, gender, social groups and indicators for each route from the coverage matrix. |
| Priority | High |
| Status | Done |
| Dependencies | DATA-006;DATA-005 |
| Deliverable | Filter support matrix JSON |
| Acceptance_Criteria | Every filter option is generated from coverage data; a grep check finds no hard-coded option lists in filter code. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv;memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M3. Source-guarded coverage metadata and published observed dimension tuples generate available source/binding/geography options; unsupported tuples are not fabricated. Pipeline coverage regression checks pass. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 164.

### FILTER-001.2 - Resolve valid filter combinations

| Field | Value |
|---|---|
| Task_ID | FILTER-001.2 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Resolve valid filter combinations |
| Description | Implement a resolver that allows only registry-supported combinations and explains why others are disabled. |
| Priority | High |
| Status | Done |
| Dependencies | FILTER-001.1 |
| Deliverable | Combination resolver module with unit tests |
| Acceptance_Criteria | Unit tests cover supported, unsupported and mixed combinations; unsupported choices are disabled with a stated reason. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-016;FR-025 |
| Related_Document | memory-bank/Data/coverage-matrix.csv;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M3. Shared scalar/validOption/comparisonSelection resolvers reject unsupported/repeated/duplicate/excess state with visible reasons. Unit and production invalid-filter checks pass; no cross-source merged tuples. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 165.

### FILTER-001.3 - Validate URL filter state with feedback

| Field | Value |
|---|---|
| Task_ID | FILTER-001.3 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Validate URL filter state with feedback |
| Description | Parse and validate filter state from the URL; drop or correct invalid parameters and show a visible message. |
| Priority | High |
| Status | In Review |
| Dependencies | FILTER-001.2;LAYOUT-002 |
| Deliverable | URL state validator and feedback message |
| Acceptance_Criteria | Invalid parameters produce a visible message and a corrected URL; a valid shared URL reproduces the same state. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-016;NFR-002 |
| Related_Document | memory-bank/Architecture/routing-architecture.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M3. DEC-028 validates Category/table, geographic State/District report type, source-specific year and conditional district. Analytics shows all published breakdowns/dimensions; legacy indicator links preserve source period without narrowing results. See ChangeLog Entry 48; owner manual acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 166.

### FILTER-001.4 - Add filter resets and keyboard operation

| Field | Value |
|---|---|
| Task_ID | FILTER-001.4 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Add filter resets and keyboard operation |
| Description | Add reset-to-default behaviour and make every filter control keyboard operable with announced state changes. |
| Priority | High |
| Status | In Review |
| Dependencies | FILTER-001.3;UI-002.1 |
| Deliverable | Reset control and keyboard-operable filter bar |
| Acceptance_Criteria | Reset restores defaults on every route; all filter controls are operable by keyboard and state changes are announced. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-016;NFR-002;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md;memory-bank/Designs/navigation.md |
| Owner | AI Agent |
| Notes | M3. Separate management/education-level and other observed-category controls replace raw dimension tuples. Dependent options remain observed combinations; concise reset/apply actions and icons added. Owner manual review pending. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 167.

### FILTER-001.5 - Filter interaction acceptance tests

| Field | Value |
|---|---|
| Task_ID | FILTER-001.5 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Filter interaction acceptance tests |
| Description | Test valid, invalid and reset flows across home, state, district and analytics routes. |
| Priority | High |
| Status | In Review |
| Dependencies | FILTER-001.4 |
| Deliverable | Filter test suite |
| Acceptance_Criteria | Tests for valid, invalid and reset flows pass on all listed routes. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-016;FR-025;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M3. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 168.

### FILTER-002 - Source-aware period selection

| Field | Value |
|---|---|
| Task_ID | FILTER-002 |
| Phase | 11 Filters and Interactions |
| Module | 11 Filters and Interactions |
| Task_Title | Source-aware period selection |
| Description | Expose period choices per source family so PARAKH 2024, CAMS, CMS, finance and PGI periods are never silently relabelled as 2025-26. |
| Priority | High |
| Status | In Review |
| Dependencies | FILTER-001.2;DATA-005 |
| Deliverable | Period selector with source labels |
| Acceptance_Criteria | Each period option retains the source reference period and qualifiers; no universal 2025-26 filter exists; owner manual acceptance remains required. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-023;FR-016 |
| Related_Document | memory-bank/Data/historical-data.md;memory-bank/DECISIONS.md |
| Owner | AI Agent |
| Notes | M3. DEC-028 adds source-specific Report Year above District-only Select District; choices use actual published observations. Category keeps workbook provenance separate from geographic report type. Legacy links retain their source period. See ChangeLog Entry 48; owner manual acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 169.

