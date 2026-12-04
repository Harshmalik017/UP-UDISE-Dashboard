# 16 Docker and Vercel

Tasks in this sheet: 9. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 6, In Progress 0, Blocked 2, In Review 1, Done 0.

## Tasks

### DEPLOY-001 - Docker container delivery

| Field | Value |
|---|---|
| Task_ID | DEPLOY-001 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Docker container delivery |
| Description | Deliver a multi-stage, non-root Docker image with standalone Next.js output. |
| Priority | High |
| Status | Not Started |
| Dependencies | DEPLOY-001.1;DEPLOY-001.2;DEPLOY-001.3 |
| Deliverable | Docker image and compose file |
| Acceptance_Criteria | All three subtasks Done and the container smoke test passes. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-010;NFR-013 |
| Related_Document | memory-bank/Deployment/docker-deployment.md |
| Owner | AI Agent |
| Notes | M8. Parent of DEPLOY-001.1 to DEPLOY-001.3. Docker is unavailable now (RISK-009). |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 200.

### DEPLOY-001.1 - Write multi-stage Dockerfile and dockerignore

| Field | Value |
|---|---|
| Task_ID | DEPLOY-001.1 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Write multi-stage Dockerfile and dockerignore |
| Description | Write the multi-stage, non-root Dockerfile and a dockerignore that excludes secrets, workbooks and local files. |
| Priority | High |
| Status | Not Started |
| Dependencies | FOUND-003;TEST-002 |
| Deliverable | Dockerfile and .dockerignore |
| Acceptance_Criteria | Dockerfile has separate build and runtime stages with a non-root user; .dockerignore excludes .env files and raw workbooks. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-010;NFR-013 |
| Related_Document | memory-bank/Deployment/docker-deployment.md |
| Owner | AI Agent |
| Notes | M8. Leaf of DEPLOY-001. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 201.

### DEPLOY-001.2 - Build and smoke-test container

| Field | Value |
|---|---|
| Task_ID | DEPLOY-001.2 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Build and smoke-test container |
| Description | Build the image and run the documented smoke test against the running container. |
| Priority | High |
| Status | Blocked |
| Dependencies | DEPLOY-001.1 |
| Deliverable | Container build log and smoke test record |
| Acceptance_Criteria | Image builds and the smoke test returns HTTP 200 on the home route. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-010 |
| Related_Document | memory-bank/Deployment/docker-deployment.md;memory-bank/RISKS_AND_ISSUES.md |
| Owner | External |
| Notes | M5. Blocked: Docker is unavailable in the current environment (RISK-009). Resolution owner is the environment owner, who must provide a Docker engine. Resolution action: provide a Docker engine, rerun the container build, then set the status to Done. M8. Leaf of DEPLOY-001. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 202.

### DEPLOY-001.3 - Write compose file and environment template

| Field | Value |
|---|---|
| Task_ID | DEPLOY-001.3 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Write compose file and environment template |
| Description | Write the compose file that reads environment values from an external file only. |
| Priority | Medium |
| Status | Not Started |
| Dependencies | DEPLOY-001.1 |
| Deliverable | docker-compose file and environment template |
| Acceptance_Criteria | Compose file references no literal secrets; secrets scan of the repository finds none. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-010;NFR-013 |
| Related_Document | memory-bank/Deployment/environment-variables.md |
| Owner | AI Agent |
| Notes | M8. Leaf of DEPLOY-001. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 203.

### DEPLOY-002 - Vercel hosting delivery

| Field | Value |
|---|---|
| Task_ID | DEPLOY-002 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Vercel hosting delivery |
| Description | Deploy the static dashboard to Vercel as the primary host (DEC-013). |
| Priority | Critical |
| Status | Not Started |
| Dependencies | DEPLOY-002.1;DEPLOY-002.2;DEPLOY-002.3 |
| Deliverable | Production deployment |
| Acceptance_Criteria | All three subtasks Done and the production smoke test passes. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-011 |
| Related_Document | memory-bank/Deployment/vercel-deployment.md |
| Owner | AI Agent |
| Notes | M8. Parent of DEPLOY-002.1 to DEPLOY-002.3. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 204.

### DEPLOY-002.1 - Write Vercel configuration and environment notes

| Field | Value |
|---|---|
| Task_ID | DEPLOY-002.1 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Write Vercel configuration and environment notes |
| Description | Write the Vercel project configuration and document the environment variables, build command and output directory. |
| Priority | High |
| Status | In Review |
| Dependencies | TEST-002;FOUND-003 |
| Deliverable | Vercel configuration and notes |
| Acceptance_Criteria | Local production build uses the documented command; no secret values appear in the repository. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-011;NFR-013 |
| Related_Document | memory-bank/Deployment/vercel-deployment.md;memory-bank/Deployment/environment-variables.md |
| Owner | AI Agent |
| Notes | M8. DEC-033: vercel.json uses npm ci and npm run build:vercel; Node verifies committed publication hashes without private source inputs. Normal local build retains source and reproducibility checks. Settings and validation evidence: memory-bank/Deployment/vercel-deployment.md; memory-bank/ChangeLog.md. Hosted deployment and prerequisite acceptance remain open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 205.

### DEPLOY-002.2 - Verify Vercel hosting access

| Field | Value |
|---|---|
| Task_ID | DEPLOY-002.2 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Verify Vercel hosting access |
| Description | Confirm the Vercel account and project access needed to deploy (RISK-012). |
| Priority | Critical |
| Status | Blocked |
| Dependencies | (none) |
| Deliverable | Access confirmation recorded in memory-bank/RISKS_AND_ISSUES.md |
| Acceptance_Criteria | A project can be created and deployed by the Developer; access is recorded. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-011 |
| Related_Document | memory-bank/RISKS_AND_ISSUES.md;memory-bank/Deployment/vercel-deployment.md |
| Owner | External |
| Notes | M5. Blocked: resolution owner is the UP Education Department IT team or project owner, who must grant hosting access. Resolution action: grant hosting access, then set the status to Done. M8. Leaf of DEPLOY-002. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 206.

### DEPLOY-002.3 - Production deployment and smoke test

| Field | Value |
|---|---|
| Task_ID | DEPLOY-002.3 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Production deployment and smoke test |
| Description | Deploy to production and run the documented smoke test on the home, one district and one factsheet route. |
| Priority | Critical |
| Status | Not Started |
| Dependencies | DEPLOY-002.1;DEPLOY-002.2;TEST-009 |
| Deliverable | Production URL and smoke test record |
| Acceptance_Criteria | Production routes return HTTP 200 and render without console errors; the record is saved. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-011;NFR-016 |
| Related_Document | memory-bank/Deployment/vercel-deployment.md;memory-bank/Deployment/production-checklist.md |
| Owner | AI Agent |
| Notes | M8. Leaf of DEPLOY-002. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 207.

### DEPLOY-003 - Complete production checklist with evidence

| Field | Value |
|---|---|
| Task_ID | DEPLOY-003 |
| Phase | 16 Docker and Vercel |
| Module | 16 Docker and Vercel |
| Task_Title | Complete production checklist with evidence |
| Description | Work through the production checklist and attach evidence to each item. |
| Priority | High |
| Status | Not Started |
| Dependencies | DEPLOY-002.3;DEPLOY-001.2;TEST-010;TEST-008 |
| Deliverable | Completed production checklist |
| Acceptance_Criteria | Every checklist item has linked evidence or an explicit waiver recorded by the Developer. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-011;NFR-010;NFR-016 |
| Related_Document | memory-bank/Deployment/production-checklist.md |
| Owner | AI Agent |
| Notes | M8. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 208.

