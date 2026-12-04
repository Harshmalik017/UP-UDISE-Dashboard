# 17 Final Release

Tasks in this sheet: 6. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 6, In Progress 0, Blocked 0, In Review 0, Done 0.

## Tasks

### RELEASE-001 - Requirement traceability audit

| Field | Value |
|---|---|
| Task_ID | RELEASE-001 |
| Phase | 17 Final Release |
| Module | 17 Final Release |
| Task_Title | Requirement traceability audit |
| Description | Audit that every FR and NFR maps to at least one Done task and one passing verification. |
| Priority | Critical |
| Status | Not Started |
| Dependencies | TEST-008;TEST-009;TEST-010;TEST-007;TEST-006;TEST-005;TEST-004;TEST-003;DOC-010 |
| Deliverable | Traceability audit report |
| Acceptance_Criteria | Each FR-001..FR-025 and NFR-001..NFR-016 maps to Done tasks and a passing verification; gaps are zero. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-015;NFR-016 |
| Related_Document | memory-bank/ACCEPTANCE_CRITERIA.md;memory-bank/PRD.md |
| Owner | AI Agent |
| Notes | M9. Requirement audit. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 209.

### RELEASE-002 - Data integrity audit

| Field | Value |
|---|---|
| Task_ID | RELEASE-002 |
| Phase | 17 Final Release |
| Module | 17 Final Release |
| Task_Title | Data integrity audit |
| Description | Re-verify the workbook SHA-256 hashes and reconcile coverage and omissions for the release build. |
| Priority | Critical |
| Status | Not Started |
| Dependencies | TEST-001;DATA-009;EXPORT-006 |
| Deliverable | Data audit report |
| Acceptance_Criteria | Workbook hashes match before and after the build; coverage and omissions match the generated JSON. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-012;FR-025 |
| Related_Document | memory-bank/Data/data-validation.md;memory-bank/Data/workbook-inventory.md |
| Owner | AI Agent |
| Notes | M9. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 210.

### RELEASE-003 - Security and privacy review

| Field | Value |
|---|---|
| Task_ID | RELEASE-003 |
| Phase | 17 Final Release |
| Module | 17 Final Release |
| Task_Title | Security and privacy review |
| Description | Scan for secrets and confirm that only aggregate school statistics are shown and no raw workbook data is published. |
| Priority | High |
| Status | Not Started |
| Dependencies | DEPLOY-001.3;DEPLOY-002.1;TEST-007 |
| Deliverable | Security review record |
| Acceptance_Criteria | Secrets scan finds none; no individual school records are present in the build output. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-013;FR-006 |
| Related_Document | memory-bank/Architecture/security-architecture.md |
| Owner | AI Agent |
| Notes | M9. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 211.

### RELEASE-004 - Responsive and performance review

| Field | Value |
|---|---|
| Task_ID | RELEASE-004 |
| Phase | 17 Final Release |
| Module | 17 Final Release |
| Task_Title | Responsive and performance review |
| Description | Review responsive, accessibility and performance results against the recorded measurements. |
| Priority | High |
| Status | Not Started |
| Dependencies | TEST-008;TEST-009 |
| Deliverable | Review record |
| Acceptance_Criteria | Results for all test widths and measured routes are reviewed and any open defects are logged. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-005;NFR-009;NFR-001 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M9. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 212.

### RELEASE-005 - README and release notes

| Field | Value |
|---|---|
| Task_ID | RELEASE-005 |
| Phase | 17 Final Release |
| Module | 17 Final Release |
| Task_Title | README and release notes |
| Description | Write truthful local handoff notes with setup/data/test/build/start/stop commands, evidence and deployment deferrals. After full local acceptance leave verified production localhost running, report URL/process details and stop the agent. |
| Priority | High |
| Status | Not Started |
| Dependencies | DOC-010;RELEASE-001 |
| Deliverable | README.md, local acceptance evidence and runtime handoff details |
| Acceptance_Criteria | Notes state implemented scope only; include checks, dataset identity, loopback URL, tracked owning PID/session, log location and exact shutdown command. Do not claim cloud/container release or stop the final server. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-014;NFR-016;FR-020 |
| Related_Document | memory-bank/PRD.md;memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M9. Perform local documentation/handoff portion only in expanded Phase Two; original deployment-dependent release decision remains incomplete. Final endpoint approved in DEC-021. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 213.

### RELEASE-006 - Developer release decision

| Field | Value |
|---|---|
| Task_ID | RELEASE-006 |
| Phase | 17 Final Release |
| Module | 17 Final Release |
| Task_Title | Developer release decision |
| Description | Record the Developer go or no-go decision for public release. |
| Priority | Critical |
| Status | Not Started |
| Dependencies | RELEASE-001;RELEASE-002;RELEASE-003;RELEASE-004;RELEASE-005;DEPLOY-003 |
| Deliverable | Release decision entry in DECISIONS.md |
| Acceptance_Criteria | Decision is recorded with the audit results; no M9 blocker is unresolved. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-016;NFR-015 |
| Related_Document | memory-bank/DECISIONS.md |
| Owner | Developer |
| Notes | M9. Final gate. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 214.

