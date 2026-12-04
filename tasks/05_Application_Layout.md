# 5 Application Layout

Tasks in this sheet: 4. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 4, Done 0.

## Tasks

### LAYOUT-001 - Build application shell

| Field | Value |
|---|---|
| Task_ID | LAYOUT-001 |
| Phase | 5 Application Layout |
| Module | application-layout |
| Task_Title | Build application shell |
| Description | Build the application shell: sidebar on desktop, drawer on mobile, header and footer. |
| Priority | High |
| Status | In Review |
| Dependencies | LAYOUT-001.1;LAYOUT-001.2 |
| Deliverable | Shell components |
| Acceptance_Criteria | Children LAYOUT-001.1 and LAYOUT-001.2 Done; shell renders at every defined width. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-002;NFR-005 |
| Related_Document | memory-bank/Designs/navigation.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 67.

### LAYOUT-001.1 - Build sidebar and mobile drawer

| Field | Value |
|---|---|
| Task_ID | LAYOUT-001.1 |
| Phase | 5 Application Layout |
| Module | application-layout |
| Task_Title | Build sidebar and mobile drawer |
| Description | Build the sidebar on desktop and the drawer on mobile, both operable by keyboard. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-002.2 |
| Deliverable | Sidebar and drawer components |
| Acceptance_Criteria | Drawer opens and closes by keyboard; sidebar collapses at the defined breakpoint. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-002;NFR-002;NFR-005 |
| Related_Document | memory-bank/Designs/navigation.md;memory-bank/Designs/responsive-design.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-025 supersedes sidebar target: horizontal Home/Comparison header links and existing mobile dialog; no reserved sidebar column. Owner acceptance pending. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 68.

### LAYOUT-001.2 - Build header and footer with disclaimer

| Field | Value |
|---|---|
| Task_ID | LAYOUT-001.2 |
| Phase | 5 Application Layout |
| Module | application-layout |
| Task_Title | Build header and footer with disclaimer |
| Description | Build the header with breadcrumbs and state label, and the footer with the disclaimer copied verbatim from memory-bank/PROJECT_STATUS.md section 9. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-002.2 |
| Deliverable | Header and footer components |
| Acceptance_Criteria | Footer displays the exact disclaimer text; header breadcrumbs match the route. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-020;NFR-014 |
| Related_Document | memory-bank/Designs/navigation.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: header navigation relocated, breadcrumbs retained, exact footer disclaimer and Home data-source link preserved. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 69.

### LAYOUT-002 - Build grouped navigation and route structure

| Field | Value |
|---|---|
| Task_ID | LAYOUT-002 |
| Phase | 5 Application Layout |
| Module | application-layout |
| Task_Title | Build grouped navigation and route structure |
| Description | Build grouped navigation for the eight primary items and ten analytics categories, with a skip link and the proposed routes. |
| Priority | High |
| Status | In Review |
| Dependencies | LAYOUT-001.1 |
| Deliverable | Navigation config and routes |
| Acceptance_Criteria | Overview, district map, state factsheet, district factsheet, ten analytics categories, comparison, reports and methodology are reachable by keyboard. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-002;NFR-002 |
| Related_Document | memory-bank/Architecture/routing-architecture.md;memory-bank/Designs/navigation.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. DEC-025 supersedes eight-entry navigation: Home and Comparison only; ten topic buttons on Home; district/state landing, Methodology and Reports implementations removed with temporary redirects. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 70.

