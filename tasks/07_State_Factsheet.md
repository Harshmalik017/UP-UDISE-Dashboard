# 7 State Factsheet

Tasks in this sheet: 5. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 5, Done 0.

## Tasks

### STATE-001 - Build UP state overview

| Field | Value |
|---|---|
| Task_ID | STATE-001 |
| Phase | 7 State Factsheet |
| Module | state-factsheet |
| Task_Title | Build UP state overview |
| Description | Build the UP state overview: KPIs, supported categories, source periods and the coverage summary. |
| Priority | High |
| Status | In Review |
| Dependencies | STATE-001.1;STATE-001.2 |
| Deliverable | State overview section |
| Acceptance_Criteria | Children STATE-001.1 and STATE-001.2 Done; overview values match the aggregate rows. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-003;FR-025 |
| Related_Document | memory-bank/Designs/state-factsheet.md |
| Owner | AI Agent |
| Notes | M4. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 75.

### STATE-001.1 - Show UP overview KPIs from aggregate rows

| Field | Value |
|---|---|
| Task_ID | STATE-001.1 |
| Phase | 7 State Factsheet |
| Module | state-factsheet |
| Task_Title | Show UP overview KPIs from aggregate rows |
| Description | Show UP overview KPIs from UP aggregate rows only, not from summed districts. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-006;LAYOUT-002 |
| Deliverable | State KPI section |
| Acceptance_Criteria | Each KPI equals the matching UP aggregate row value; district sums are not used. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-003 |
| Related_Document | memory-bank/Designs/state-factsheet.md |
| Owner | AI Agent |
| Notes | M4. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: shared state aggregate factsheet embedded after Home district content; no standalone state page; source observations unchanged. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 76.

### STATE-001.2 - Show supported categories, periods and coverage

| Field | Value |
|---|---|
| Task_ID | STATE-001.2 |
| Phase | 7 State Factsheet |
| Module | state-factsheet |
| Task_Title | Show supported categories, periods and coverage |
| Description | Show supported published categories and source periods; retain coverage and omissions in metadata/exports, without the removed on-screen coverage disclosure (DEC-026). |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-005;DATA-006 |
| Deliverable | Published factsheet topic sections and export coverage metadata |
| Acceptance_Criteria | Listed categories match coverage-matrix.csv; each period is labelled with its source. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-003;FR-025 |
| Related_Document | memory-bank/Designs/state-factsheet.md |
| Owner | AI Agent |
| Notes | M4. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: complete supported state content/periods/coverage preserved in Home with h2 title and lower nested headings. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 77.

### STATE-002 - Build state charts and tables

| Field | Value |
|---|---|
| Task_ID | STATE-002 |
| Phase | 7 State Factsheet |
| Module | state-factsheet |
| Task_Title | Build state charts and tables |
| Description | Retain complete published topic dialogs and exports; remove factsheet summary cards and topic value counts under DEC-030. |
| Priority | High |
| Status | In Review |
| Dependencies | STATE-001.1;UI-003.2 |
| Deliverable | Published topic dialogs and full exports |
| Acceptance_Criteria | Topic cards have count-free titles without summary highlights or All available indicators heading; complete records, no-data states and full exports remain. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-003;NFR-004 |
| Related_Document | memory-bank/Designs/state-factsheet.md |
| Owner | AI Agent |
| Notes | M4. DEC-030 presentation supersedes earlier highlight grids. See PROJECT_STATUS and ChangeLog Entry 50. Owner manual UI and inherited source/export acceptance remain open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 78.

### STATE-003 - Add one-click state PDF

| Field | Value |
|---|---|
| Task_ID | STATE-003 |
| Phase | 7 State Factsheet |
| Module | state-factsheet |
| Task_Title | Add one-click state PDF |
| Description | Add a one-click PDF download for the state factsheet using the approved export approach. |
| Priority | Critical |
| Status | In Review |
| Dependencies | STATE-002;EXPORT-003 |
| Deliverable | State PDF export action |
| Acceptance_Criteria | Download starts in one click with no print dialog; PDF contains source, period, filters and omissions. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-003;FR-018 |
| Related_Document | memory-bank/Designs/report-layouts.md |
| Owner | AI Agent |
| Notes | M4. State factsheet and export now include all published state observations in expandable topic/source sections, plus highlights, school detail and PGI distributions. Full source-semantic and bespoke PDF chart acceptance remain open; manual review pending. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 79.

