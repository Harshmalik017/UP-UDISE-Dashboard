# 3 Project Foundation

Tasks in this sheet: 10. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 0, Done 10.

## Tasks

### FOUND-000 - Authorise dashboard implementation

| Field | Value |
|---|---|
| Task_ID | FOUND-000 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Authorise dashboard implementation |
| Description | After documentation acceptance, record the existing DEC-021 owner approval for the next full local run. Do not re-ask settled scope, pace, A2 defaults, comparison cap or PDF spike approval. |
| Priority | Critical |
| Status | Done |
| Dependencies | DOC-007 |
| Deliverable | memory-bank/ChangeLog.md and DEC-021 authorisation reference |
| Acceptance_Criteria | Documentation prerequisites pass and owner approval is linked; executable implementation remains transitively gated on FOUND-000. Approval does not imply completed data or feature verification. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-016 |
| Related_Document | memory-bank/DECISIONS.md;memory-bank/ChangeLog.md;memory-bank/PROJECT_STATUS.md |
| Owner | Developer |
| Notes | M2. Completed 2026-12-03 after M0 acceptance. DEC-021 owner approval is linked; proceed through the Phase Two runbook. Local handoff is not deployment or blanket approval of unverified data. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 44.

### FOUND-001 - Set up Next.js, TypeScript, Tailwind and shadcn/ui

| Field | Value |
|---|---|
| Task_ID | FOUND-001 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Set up Next.js, TypeScript, Tailwind and shadcn/ui |
| Description | Set up the Next.js App Router project with TypeScript, Tailwind CSS and shadcn/ui as the stack in DEC-007. |
| Priority | High |
| Status | Done |
| Dependencies | FOUND-001.1;FOUND-001.2;FOUND-001.3 |
| Deliverable | package.json; next.config; tsconfig.json |
| Acceptance_Criteria | Children FOUND-001.1 to FOUND-001.3 Done; production build completes locally with zero TypeScript errors. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006 |
| Related_Document | memory-bank/Architecture/frontend-architecture.md |
| Owner | AI Agent |
| Notes | M2. Parent acceptance verified: all three foundation children pass their recorded criteria; production build, lint and strict type-check pass.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 45.

### FOUND-001.1 - Initialise Next.js App Router with strict TypeScript

| Field | Value |
|---|---|
| Task_ID | FOUND-001.1 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Initialise Next.js App Router with strict TypeScript |
| Description | Initialise the Next.js App Router project with TypeScript in strict mode. |
| Priority | Critical |
| Status | Done |
| Dependencies | FOUND-000 |
| Deliverable | Next.js project skeleton |
| Acceptance_Criteria | Dev server starts and the root route renders; tsc --noEmit reports zero errors. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006 |
| Related_Document | memory-bank/Architecture/frontend-architecture.md |
| Owner | AI Agent |
| Notes | M2. Verified: Next.js dev server started and / returned HTTP 200; production build succeeded with / and /districts; strict `npx tsc --noEmit` and `npm run lint` passed. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 46.

### FOUND-001.2 - Configure Tailwind CSS and shadcn/ui

| Field | Value |
|---|---|
| Task_ID | FOUND-001.2 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Configure Tailwind CSS and shadcn/ui |
| Description | Add Tailwind CSS and the shadcn/ui base configuration. |
| Priority | High |
| Status | Done |
| Dependencies | FOUND-001.1 |
| Deliverable | Tailwind and shadcn configuration |
| Acceptance_Criteria | Tailwind utilities compile in the build; one generated shadcn component renders on the root route. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006 |
| Related_Document | memory-bank/Designs/design-system.md |
| Owner | AI Agent |
| Notes | M2. Verified: Tailwind v4 utilities compile; shadcn base-nova configuration and generated Button component are present; production build passes and the root response includes the generated district link.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 47.

### FOUND-001.3 - Add Lucide and Recharts

| Field | Value |
|---|---|
| Task_ID | FOUND-001.3 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Add Lucide and Recharts |
| Description | Add Lucide icons and Recharts as pinned dependencies. |
| Priority | High |
| Status | Done |
| Dependencies | FOUND-001.1 |
| Deliverable | Dependency entries in lockfile |
| Acceptance_Criteria | Both packages install from the lockfile; a source-backed sample chart renders on the overview route. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006 |
| Related_Document | memory-bank/TRD.md |
| Owner | AI Agent |
| Notes | M2. Verified: exact dependencies lucide-react 1.87.0 and recharts 3.11.3 are recorded in package.json/lockfile; overview chart uses verified Tab-1 state counts, includes the visible table equivalent, and production build/type/lint checks pass.) |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 48.

### FOUND-002 - Configure lint, format, type and test tooling

| Field | Value |
|---|---|
| Task_ID | FOUND-002 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Configure lint, format, type and test tooling |
| Description | Configure lint, format, type-check and test tooling so that every quality gate is a runnable script. |
| Priority | Medium |
| Status | Done |
| Dependencies | FOUND-002.1;FOUND-002.2 |
| Deliverable | npm scripts: lint, typecheck, test, e2e |
| Acceptance_Criteria | Children FOUND-002.1 and FOUND-002.2 Done; each script exits 0 on the empty scaffold. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M2. Both tooling children are Done. Runnable lint/type/unit/browser/format commands are documented in README.md; scoped acceptance evidence is recorded. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 49.

### FOUND-002.1 - Configure ESLint, Prettier and type checking

| Field | Value |
|---|---|
| Task_ID | FOUND-002.1 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Configure ESLint, Prettier and type checking |
| Description | Configure ESLint, Prettier and a typecheck script with zero-error gates. |
| Priority | High |
| Status | Done |
| Dependencies | FOUND-001.1 |
| Deliverable | ESLint and Prettier configuration |
| Acceptance_Criteria | npm run lint and npm run typecheck both exit 0 with zero errors on the scaffold. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-006 |
| Related_Document | memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M2. ESLint, Prettier, Next type generation and strict TypeScript scripts configured. Lint/build types pass; final gate evidence: memory-bank/PROJECT_STATUS.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 50.

### FOUND-002.2 - Retire application test runners per owner direction

| Field | Value |
|---|---|
| Task_ID | FOUND-002.2 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Retire application test runners per owner direction |
| Description | Remove application tests, Vitest dependency/configuration and obsolete browser outputs; retain pipeline and task integrity validators under DEC-026. |
| Priority | Medium |
| Status | Done |
| Dependencies | FOUND-002.1 |
| Deliverable | package.json; memory-bank/PROJECT_STATUS.md |
| Acceptance_Criteria | No application test runner/configuration or tests folder remains; package lock is consistent; verification policy records owner manual UI review. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M2. Original runner setup was completed historically. DEC-026 explicitly retires it; removal verified by lint/type/build and filesystem/reference checks. Pipeline/task validation remains. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 51.

### FOUND-003 - Create directory layout, environment template and scripts

| Field | Value |
|---|---|
| Task_ID | FOUND-003 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Create directory layout, environment template and scripts |
| Description | Create the directory layout from the architecture docs, a .env.example with no secret values, and npm scripts for dev, build and data pipeline. |
| Priority | Medium |
| Status | Done |
| Dependencies | FOUND-001.1 |
| Deliverable | Directory layout; .env.example; npm scripts |
| Acceptance_Criteria | Layout matches frontend-architecture.md; .env.example contains no secret values; scripts are listed in README.md. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-011;NFR-013 |
| Related_Document | memory-bank/Deployment/environment-variables.md;memory-bank/Architecture/frontend-architecture.md |
| Owner | AI Agent |
| Notes | M2. App Router src layout, secret-free .env.example and dev/build/start/data scripts exist; exact commands and limitations documented in README.md. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 52.

### FOUND-004 - Record library shortlist ADR for PDF and maps

| Field | Value |
|---|---|
| Task_ID | FOUND-004 |
| Phase | 3 Project Foundation |
| Module | project-foundation |
| Task_Title | Record library shortlist ADR for PDF and maps |
| Description | Record an ADR shortlisting PDF approaches (DEC-004, @react-pdf/renderer candidate) and map renderer candidates (OQ-004), with alternatives and consequences. |
| Priority | High |
| Status | Done |
| Dependencies | DOC-002;FOUND-000 |
| Deliverable | ADR entries in memory-bank/DECISIONS.md |
| Acceptance_Criteria | ADR lists shortlisted libraries with alternatives and consequences; no dependency is added before approval. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;FR-018;NFR-009 |
| Related_Document | memory-bank/Architecture/map-architecture.md;memory-bank/Architecture/export-architecture.md;memory-bank/DECISIONS.md |
| Owner | AI Agent |
| Notes | M2. DEC-022 records PDF/map shortlists, alternatives and consequences. React PDF spike was approved by DEC-021; no map dependency or final renderer approval is implied. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 53.

