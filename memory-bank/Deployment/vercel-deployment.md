# Vercel deployment

**Status: Build repair configured; hosted success not yet verified.** The owner
provided a Vercel build failure for commit `027da68` and authorised fixing it,
committing and pushing to main (DEC-033 / DEPLOY-002.1). Account access and a
successful production smoke test remain unverified (RISK-012).

Related: [deployment-architecture](../Architecture/deployment-architecture.md), [environment-variables](environment-variables.md), [production-checklist](production-checklist.md), [docker-deployment](docker-deployment.md).

## Role

Vercel is the primary hosting target for the Next.js App Router application (DEC-013, NFR-011). Docker is the secondary, portable target (see [docker-deployment](docker-deployment.md)).

## Prerequisites

| Prerequisite | Status |
|---|---|
| Vercel account and project access | Unverified (RISK-012) |
| Public redistribution decision for workbooks and derived JSON | Open (RISK-010, OQ-006) |
| Boundary-map decision (ship with map or without) | Open (RISK-001, OQ-002) |
| Build-time data | Committed generated JSON, verified by the Node-only deployment gate (DEC-033) |
| Node.js and npm versions for build | Local tools present: Node 24.19.0, npm 11.9.0. These are availability facts, not pins |

## Project settings

The [project configuration](../../vercel.json) sets the install and build commands.

| Setting | Value | Status |
|---|---|---|
| Framework preset | Next.js | Configured |
| Output mode | Standard Next.js deployment, not `output: export` | Existing application |
| Install command | `npm ci` | Configured; committed lockfile |
| Build command | `npm run build:vercel` | Configured; no Python dependency |
| Output directory | Next.js default; do not override | Framework-managed |
| Root directory | Project root | Required |
| Node.js version | Use a supported Next.js runtime; local validation uses Node 24 | Hosting setting not pinned |
| Application environment variables | `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Required at runtime; hosted authentication unverified |

## Commands

To reproduce the hosted build without Python, workbooks or raw staging:

```powershell
npm ci
npm run build:vercel
npm run start
```

Vercel CLI deployment and hosted smoke checks require verified account access.

## Build-time data

- The data pipeline is Python with openpyxl. On Windows the verified launcher is `py -3.11` (Python 3.11.9, openpyxl 3.1.5). The root `python` command resolves to a Windows Store alias and fails (RISK-011).
- The previous `npm run build` ran a Windows-only `py -3.11` prebuild command.
  Merely changing it to `python3` would still fail because workbooks and raw
  staging are deliberately excluded from Git.
- `npm run build:vercel` instead runs
  [verify_dashboard_publication.mjs](../../pipeline/verify_dashboard_publication.mjs)
  before `next build`. It validates the manifest's version, 104 unique table IDs,
  safe content-addressed filenames, SHA-256 hashes, byte sizes and partition
  contracts, plus factsheet and dictionary hashes. Missing or corrupt files stop
  deployment with a nonzero exit; there is no unchecked fallback.
- Local `npm run build` is unchanged and still verifies source hashes before and
  after extraction and checks two byte-identical runs. Run it before committing
  regenerated data. Hosted hash verification cannot establish source
  reproducibility without those private inputs.
- ESLint is constrained to 9.x because the installed Next.js import, React and
  accessibility plugins do not accept ESLint 10. No legacy-peer-deps override is
  used. npm may report ESLint 9's upstream support/deprecation notice; this is
  separate from peer-resolution errors and is not a production dependency.
- Source workbooks are not needed in the runtime bundle.

## Preview and production

- Preview builds are for review of individual changes. Production is blocked until [production-checklist](production-checklist.md) passes.
- Vercel's default preview behaviour should be confirmed against the account once it is verified.

## Verification

- Build passes with zero TypeScript and lint errors (NFR-006).
- Source hashes match before and after the local source-verified build (NFR-012).
- Deployment regressions: `node --test pipeline/test_dashboard_deployment.mjs`.
- A checkout containing only tracked files passes `npm run build:vercel`.
- The deployed site shows the disclaimer and attribution (FR-020).
- Each route in [routing-architecture](../Architecture/routing-architecture.md) returns the expected state, including the not-found and no-data states.

Local results are recorded in [ChangeLog](../ChangeLog.md). A successful hosted
deployment must still be confirmed in Vercel and smoke-tested before claiming
production readiness. Repository configuration overrides stale install/build
settings; remove any custom output-directory override.
