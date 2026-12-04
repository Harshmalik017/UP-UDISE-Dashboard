# 8 District Factsheet

Tasks in this sheet: 6. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 6, Done 0.

## Tasks

### DIST-001 - Create routes for all 75 districts

| Field | Value |
|---|---|
| Task_ID | DIST-001 |
| Phase | 8 District Factsheet |
| Module | district-factsheet |
| Task_Title | Create routes for all 75 districts |
| Description | Create static routes for all 75 canonical districts; an unknown district slug shows a not-found state. |
| Priority | Critical |
| Status | In Review |
| Dependencies | DATA-003.1;LAYOUT-002 |
| Deliverable | Route generation for 75 districts |
| Acceptance_Criteria | Exactly 75 district routes are generated; an unknown slug shows not-found and no data. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-004 |
| Related_Document | memory-bank/Architecture/routing-architecture.md |
| Owner | AI Agent |
| Notes | M4. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: all 75 individual district routes retained; bare /districts is now an exact temporary redirect to /#districts. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 80.

### DIST-002 - Build district profile and supported KPIs

| Field | Value |
|---|---|
| Task_ID | DIST-002 |
| Phase | 8 District Factsheet |
| Module | district-factsheet |
| Task_Title | Build district profile and supported KPIs |
| Description | Build the district profile and the supported district KPIs; unsupported sections are hidden and listed in the availability summary. |
| Priority | High |
| Status | In Review |
| Dependencies | DIST-001;DATA-006 |
| Deliverable | District profile section |
| Acceptance_Criteria | Only supported KPIs render; each hidden section appears in the availability summary. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-005;FR-021 |
| Related_Document | memory-bank/Designs/district-factsheet.md |
| Owner | AI Agent |
| Notes | M4. Factsheets now include all published observations for the exact district, school counts, source-supported categories, PGI grade strips and explicit unavailable topics. State-only values are never substituted. Owner review pending. Phase Three: individual factsheets retain all published district data, matching UP references, topic fills/icons and source-period pills. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 81.

### DIST-003 - Add UP comparison panel

| Field | Value |
|---|---|
| Task_ID | DIST-003 |
| Phase | 8 District Factsheet |
| Module | district-factsheet |
| Task_Title | Add UP comparison panel |
| Description | Add a panel comparing the district with UP for supported indicators. |
| Priority | High |
| Status | In Review |
| Dependencies | DIST-002 |
| Deliverable | District versus UP panel |
| Acceptance_Criteria | Panel shows only indicators with matching definitions and periods; table equivalent present. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-005;FR-017 |
| Related_Document | memory-bank/Designs/district-factsheet.md |
| Owner | AI Agent |
| Notes | M4. Plain-language matching district/UP highlights and reference table retained with same binding/period/categories. Manual comparison-content acceptance pending. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 82.

### DIST-004 - Show history only where available

| Field | Value |
|---|---|
| Task_ID | DIST-004 |
| Phase | 8 District Factsheet |
| Module | district-factsheet |
| Task_Title | Show history only where available |
| Description | Show a history panel only for indicators whose source supports multiple periods. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-005;DIST-002 |
| Deliverable | History panel |
| Acceptance_Criteria | History appears only where the registry has multiple periods; no year is filled from another year. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-005;FR-023 |
| Related_Document | memory-bank/Data/historical-data.md |
| Owner | AI Agent |
| Notes | M4. Categorical PGI history strip implemented for the actual four source years; no numerical grade ranking or fabricated history. Owner review pending. Phase Three: actual PGI year labels moved to top-right pills; categorical histories and missing-data behavior unchanged. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 83.

### DIST-005 - Show omissions summary and no-data states

| Field | Value |
|---|---|
| Task_ID | DIST-005 |
| Phase | 8 District Factsheet |
| Module | district-factsheet |
| Task_Title | Show omissions summary and no-data states |
| Description | Show the omissions summary and no-data states for district observations. |
| Priority | High |
| Status | In Review |
| Dependencies | DIST-002 |
| Deliverable | Omissions summary component |
| Acceptance_Criteria | Each missing district observation shows no-data; the omissions summary lists every hidden section and reason. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-005;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md |
| Owner | AI Agent |
| Notes | M4. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 84.

### DIST-006 - Add one-click district PDF

| Field | Value |
|---|---|
| Task_ID | DIST-006 |
| Phase | 8 District Factsheet |
| Module | district-factsheet |
| Task_Title | Add one-click district PDF |
| Description | Add a one-click PDF download for the district factsheet using the approved export approach. |
| Priority | Critical |
| Status | In Review |
| Dependencies | DIST-003;EXPORT-003 |
| Deliverable | District PDF export action |
| Acceptance_Criteria | Download starts in one click with no print dialog; PDF includes source, period, filters and omissions. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-005;FR-018 |
| Related_Document | memory-bank/Designs/report-layouts.md |
| Owner | AI Agent |
| Notes | M4. Factsheet PDF/CSV/dictionary payload expanded to all published records for the exact district. Browser automation removed at owner request; complete manual PDF fidelity review pending. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 85.

