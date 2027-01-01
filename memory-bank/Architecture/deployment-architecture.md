# Deployment architecture

**Status: Cloudflare OpenNext integration configured and packaged locally;
hosted success unverified.** The standard build verifies committed publication
data without Python. Hosting access and live free-plan CPU/memory acceptance
remain unverified (RISK-012); Docker remains unavailable in the recorded
environment (RISK-009).

Related: [cloudflare-deployment](../Deployment/cloudflare-deployment.md), [docker-deployment](../Deployment/docker-deployment.md), [environment-variables](../Deployment/environment-variables.md), [production-checklist](../Deployment/production-checklist.md), [TRD](../TRD.md).

## Targets

| Target | Role | Requirement | Status |
|---|---|---|---|
| Cloudflare Workers | Owner-selected primary hosting | NFR-011 | OpenNext build and no-upload packaging pass; hosted success unverified (RISK-012) |
| Docker | Standalone Next.js output in a multi-stage, non-root image | DEC-013, NFR-010 | Planned; Docker unavailable (RISK-009) |

Cloudflare Workers is the current hosting target. Docker remains a planned
secondary target for portable runs; hosted operation remains unverified.

## Output mode

- `npm run build` produces standard Next.js output outside Workers Builds. On
  Workers Builds, `WORKERS_CI=1` selects `npm run build:cloudflare`, which builds
  the OpenNext Worker, private compressed data modules and read-only static-assets
  cache before deployment, without paid storage bindings. Wrangler delegates to
  OpenNext before custom builds run, so the configuration does not use a custom
  build.
- The planned Docker image requires standalone output.
- Static export (`output: export`) is not implied by static data (plan section 7). The choice is recorded in the TRD.

## Data at deploy time

- Data is static JSON (DEC-008). The application runtime does not need the source XLSX files.
- Deployment builds consume committed generated JSON (DEC-033). `npm run build`
  verifies all content-addressed publication files using Node before compiling
  Next.js; Python, private workbooks and raw staging are not required.
- Local `npm run build:source` retains the full Python source-integrity and
  reproducibility gate. Data changes must pass that gate before the
  regenerated publication is committed. Hosted hash checks are not a replacement
  for source validation.
- The source workbooks are not part of any runtime image or public path.
- Worker data modules preserve the published bytes after decompression;
  existing runtime integrity checks and process-local memoisation remain.

## Environments

| Environment | Purpose | Status |
|---|---|---|
| Local development | Build and test on Windows with `py -3.11` for Python steps | Planned |
| Preview | Local Workers runtime and mock-authentication HTTP tests | Configured; hosted previews still require account access |
| Production | Public UP dashboard | Blocked until checklist passes |

Supabase runtime variables are required; the Worker additionally configures
its private data-module path (see [environment variables](../Deployment/environment-variables.md)).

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
