# Deployment architecture

**Status: Planned.** No deployment exists. Hosting access is unverified (RISK-012), and Docker is not available on PATH in the current environment (RISK-009).

Related: [vercel-deployment](../Deployment/vercel-deployment.md), [docker-deployment](../Deployment/docker-deployment.md), [environment-variables](../Deployment/environment-variables.md), [production-checklist](../Deployment/production-checklist.md), [TRD](../TRD.md).

## Targets

| Target | Role | Requirement | Status |
|---|---|---|---|
| Vercel | Primary hosting; normal Next.js deployment | DEC-013, NFR-011 | Planned; account unverified (RISK-012) |
| Docker | Standalone Next.js output in a multi-stage, non-root image | DEC-013, NFR-010 | Planned; Docker unavailable (RISK-009) |

Vercel is primary. The Docker image is a secondary target for portable runs and must not diverge from the Vercel build output.

## Output mode

- The app uses the standard Next.js deployment on Vercel.
- The Docker image uses standalone output.
- Static export (`output: export`) is not implied by static data (plan section 7). The choice is recorded in the TRD.

## Data at deploy time

- Data is static JSON (DEC-008). The application runtime does not need the source XLSX files.
- Whether the build runs the Python/openpyxl pipeline or consumes committed generated JSON is **not yet decided**. The Vercel build image's Python availability is unverified. This decision must be recorded in the TRD before the first deployment task.
- The source workbooks are not part of any runtime image or public path.

## Environments

| Environment | Purpose | Status |
|---|---|---|
| Local development | Build and test on Windows with `py -3.11` for Python steps | Planned |
| Preview | Per-change review build | Planned; depends on Vercel account |
| Production | Public UP dashboard | Blocked until checklist passes |

No environment-specific variables are currently identified (see [environment-variables](../Deployment/environment-variables.md)).

## Release gates

Deployment is blocked until the checks in [production-checklist](../Deployment/production-checklist.md) pass, including:

- Source hash verification (NFR-012).
- Zero TypeScript and lint errors (NFR-006; tooling not yet present).
- Licence and redistribution decision for public hosting (RISK-010, OQ-006).
- Boundary-map decision, or an explicit decision to ship without a map (RISK-001, OQ-002).
- PDF spike result or approved alternative ADR (OQ-005).

## Not defined yet

- Rollback procedure.
- Domain name and custom DNS.
- Monitoring and error reporting.
- Caching headers for static JSON partitions. The partitioning decision (NFR-009) comes first.
