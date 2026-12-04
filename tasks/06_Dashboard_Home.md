# 6 Dashboard Home

Tasks in this sheet: 4. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 4, Done 0.

## Tasks

### HOME-001 - Build source-driven KPI cards

| Field | Value |
|---|---|
| Task_ID | HOME-001 |
| Phase | 6 Dashboard Home |
| Module | dashboard-home |
| Task_Title | Build source-driven KPI cards |
| Description | Build the UP summary KPI cards from the generated data registry. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-007.2;UI-003.1;LAYOUT-002 |
| Deliverable | Dashboard KPI section |
| Acceptance_Criteria | Each KPI equals the observation value for the same indicator and period in the JSON. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001 |
| Related_Document | memory-bank/Designs/dashboard-home.md |
| Owner | AI Agent |
| Notes | M3. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: Overview keeps verified Tab-1 KPIs, topic buttons and source names; deterministic fills/period pills; no invented observations. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 71.

### HOME-002 - Build UP summary charts

| Field | Value |
|---|---|
| Task_ID | HOME-002 |
| Phase | 6 Dashboard Home |
| Module | dashboard-home |
| Task_Title | Build UP summary charts |
| Description | Build UP summary charts that use only registry-supported indicators and periods. |
| Priority | High |
| Status | In Review |
| Dependencies | HOME-001;UI-003.2 |
| Deliverable | Dashboard chart section |
| Acceptance_Criteria | Two overview chart cards use verified Tab-1 all-management and state-government level counts, with source period labels and no overview table (DEC-026). |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-025 |
| Related_Document | memory-bank/Designs/dashboard-home.md |
| Owner | AI Agent |
| Notes | M3. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: Overview chart and equivalent table precede district discovery and complete State factsheet on scrolling Home. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 72.

### HOME-003 - Build direct district map hand-off

| Field | Value |
|---|---|
| Task_ID | HOME-003 |
| Phase | 6 Dashboard Home |
| Module | dashboard-home |
| Task_Title | Build direct district map hand-off |
| Description | Use full-width map links only for Home district discovery; remove dropdowns/legend/value list and map explanatory paragraph (DEC-027). |
| Priority | High |
| Status | In Review |
| Dependencies | HOME-001;DIST-001 |
| Deliverable | DistrictMap with direct factsheet links |
| Acceptance_Criteria | All 75 districts remain reachable through keyboard-focusable map links with text labels and focus/hover values; source data and licence notices remain intact. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-004;FR-015 |
| Related_Document | memory-bank/Designs/dashboard-home.md |
| Owner | AI Agent |
| Notes | M3. DEC-027 presentation implemented locally; notices linked in footer and canonical boundary limitations retained. See PROJECT_STATUS and ChangeLog Entry 47. Owner manual review and inherited map/source/public-rights acceptance remain open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 73.

### HOME-004 - Run dashboard home acceptance tests

| Field | Value |
|---|---|
| Task_ID | HOME-004 |
| Phase | 6 Dashboard Home |
| Module | dashboard-home |
| Task_Title | Run dashboard home acceptance tests |
| Description | Write end-to-end acceptance tests for the dashboard home: load, KPI values, charts and navigation links. |
| Priority | Medium |
| Status | In Review |
| Dependencies | HOME-002;HOME-003 |
| Deliverable | Dashboard E2E test file |
| Acceptance_Criteria | E2E test passes; KPI values match fixtures; all navigation links resolve. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-002;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M3. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 74.

