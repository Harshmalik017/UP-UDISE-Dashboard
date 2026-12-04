# 13 Reports and Downloads

Tasks in this sheet: 8. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 8, Done 0.

## Tasks

### EXPORT-001 - PDF feasibility spike

| Field | Value |
|---|---|
| Task_ID | EXPORT-001 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | PDF feasibility spike |
| Description | Prove the browser-side one-click PDF approach against explicit pass criteria before building outputs (DEC-004, RISK-002, OQ-005). |
| Priority | Critical |
| Status | In Review |
| Dependencies | EXPORT-001.1;EXPORT-001.2 |
| Deliverable | PDF spike result and decision |
| Acceptance_Criteria | Both subtasks Done; the approach is confirmed or replaced in DECISIONS.md. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;NFR-008;NFR-009 |
| Related_Document | memory-bank/Architecture/export-architecture.md;memory-bank/RISKS_AND_ISSUES.md;memory-bank/OPEN_QUESTIONS.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 177.

### EXPORT-001.1 - Run PDF library spike

| Field | Value |
|---|---|
| Task_ID | EXPORT-001.1 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | Run PDF library spike |
| Description | Execute the approved lazy-loaded react-pdf spike for representative state, district and four-district comparison documents, including a long table and multiple A4-landscape pages. |
| Priority | Critical |
| Status | In Review |
| Dependencies | FOUND-004 |
| Deliverable | Durable PDF spike evidence with measured size/time and downloaded test reports |
| Acceptance_Criteria | Plan section 11 pass criteria are measured: actual direct download without print dialog, correct page size/text/source values, repeated headers/page numbers, no clipping/overlap and explicit failure behaviour; record each result and measured costs. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;NFR-008;NFR-009 |
| Related_Document | memory-bank/Architecture/export-architecture.md;memory-bank/OPEN_QUESTIONS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 178.

### EXPORT-001.2 - Record PDF approach decision

| Field | Value |
|---|---|
| Task_ID | EXPORT-001.2 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | Record PDF approach decision |
| Description | Record the spike outcome and the Developer decision on the one-click PDF approach. |
| Priority | Critical |
| Status | In Review |
| Dependencies | EXPORT-001.1 |
| Deliverable | Decision entry in DECISIONS.md and RISKS_AND_ISSUES.md update |
| Acceptance_Criteria | DEC-004 is confirmed or superseded and RISK-002 status reflects the spike result. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;NFR-016 |
| Related_Document | memory-bank/DECISIONS.md;memory-bank/RISKS_AND_ISSUES.md |
| Owner | Developer |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 179.

### EXPORT-002 - Shared A4 landscape report template

| Field | Value |
|---|---|
| Task_ID | EXPORT-002 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | Shared A4 landscape report template |
| Description | Build the shared report template with header, page numbers, pagination, attribution, applied filters and disclaimer. |
| Priority | Critical |
| Status | In Review |
| Dependencies | EXPORT-001.2;UI-001.2 |
| Deliverable | Shared PDF report template |
| Acceptance_Criteria | Template renders A4 landscape pages with pagination, page numbers, attribution, applied filters and disclaimer on every page. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;NFR-008 |
| Related_Document | memory-bank/Designs/report-layouts.md;memory-bank/Architecture/export-architecture.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 180.

### EXPORT-003 - One-click PDF download service

| Field | Value |
|---|---|
| Task_ID | EXPORT-003 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | One-click PDF download service |
| Description | Implement client-side one-click PDF generation with a lazily loaded renderer and no print dialog or runtime server (DEC-004, DEC-005). |
| Priority | Critical |
| Status | In Review |
| Dependencies | EXPORT-002 |
| Deliverable | Client PDF generator and download action |
| Acceptance_Criteria | One click downloads a PDF without a print dialog; renderer is loaded only on demand; no server runtime is used. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-018;NFR-008;NFR-009 |
| Related_Document | memory-bank/Architecture/export-architecture.md;memory-bank/Designs/report-layouts.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 181.

### EXPORT-004 - UTF-8 CSV export with status columns

| Field | Value |
|---|---|
| Task_ID | EXPORT-004 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | UTF-8 CSV export with status columns |
| Description | Export UTF-8 CSV with metadata and status columns and mitigate spreadsheet formula injection. |
| Priority | High |
| Status | In Review |
| Dependencies | DATA-007.2;UI-002.1 |
| Deliverable | CSV export function |
| Acceptance_Criteria | Output is UTF-8 with source, period and status columns; cells starting with = + - or @ are neutralised; tests cover injection values. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-019 |
| Related_Document | memory-bank/Architecture/export-architecture.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 182.

### EXPORT-005 - Retire dictionary download and preserve internal metadata

| Field | Value |
|---|---|
| Task_ID | EXPORT-005 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | Retire dictionary download and preserve internal metadata |
| Description | Remove dictionary download actions and the dictionary CSV helper under DEC-028; preserve the integrity-checked internal dictionary and ordinary CSV source/indicator metadata. |
| Priority | High |
| Status | In Review |
| Dependencies | EXPORT-004;DATA-004.1 |
| Deliverable | PDF/CSV-only controls and preserved internal metadata |
| Acceptance_Criteria | No dictionary download action/helper remains; internal dictionary validation and ordinary CSV metadata remain; inherited export acceptance is not promoted. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-019;FR-024 |
| Related_Document | memory-bank/DATA_DICTIONARY.md;memory-bank/Architecture/export-architecture.md |
| Owner | AI Agent |
| Notes | M6. Owner-requested DEC-028 scope override. Analytics retains two standalone PDF/CSV actions without the former heading/export panel. See ChangeLog Entry 48; full PDF and owner manual acceptance remain open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 183.

### EXPORT-006 - Export no-data and omission handling

| Field | Value |
|---|---|
| Task_ID | EXPORT-006 |
| Phase | 13 Reports and Downloads |
| Module | 13 Reports and Downloads |
| Task_Title | Export no-data and omission handling |
| Description | Show missing/unsupported data explicitly and integrate working export actions into /reports; CSV and dictionary delivery remain independent of PDF readiness. |
| Priority | High |
| Status | In Review |
| Dependencies | EXPORT-004;DATA-006 |
| Deliverable | Export status rules, omission rows and /reports integration |
| Acceptance_Criteria | Missing observations retain raw/status metadata; unsupported sections have reasons. At final local acceptance the hub downloads actual state/district/comparison PDFs, CSV and dictionary files matching validated views; no decorative actions. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-019;FR-021;FR-022 |
| Related_Document | memory-bank/Data/data-validation.md;memory-bank/Architecture/export-architecture.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M6. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 184.

