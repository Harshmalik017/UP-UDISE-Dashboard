# Vercel deployment

**Status: Planned.** No Vercel project exists. The hosting account and access are unverified (RISK-012). No `vercel.json`, `package.json` or Next.js configuration exists yet.

Related: [deployment-architecture](../Architecture/deployment-architecture.md), [environment-variables](environment-variables.md), [production-checklist](production-checklist.md), [docker-deployment](docker-deployment.md).

## Role

Vercel is the primary hosting target for the Next.js App Router application (DEC-013, NFR-011). Docker is the secondary, portable target (see [docker-deployment](docker-deployment.md)).

## Prerequisites

| Prerequisite | Status |
|---|---|
| Vercel account and project access | Unverified (RISK-012) |
| Public redistribution decision for workbooks and derived JSON | Open (RISK-010, OQ-006) |
| Boundary-map decision (ship with map or without) | Open (RISK-001, OQ-002) |
| Decision on whether the build runs the Python pipeline or uses committed generated JSON | Not yet decided (see [deployment-architecture](../Architecture/deployment-architecture.md)) |
| Node.js and npm versions for build | Local tools present: Node 24.19.0, npm 11.9.0. These are availability facts, not pins |

## Planned project settings

These settings are proposals to be confirmed when the project exists.

| Setting | Proposed value | Status |
|---|---|---|
| Framework preset | Next.js | Planned |
| Output mode | Standard Next.js deployment, not `output: export` | Planned |
| Install command | `npm install` | Planned - not runnable until tooling exists |
| Build command | `npm run build` | Planned - not runnable until tooling exists |
| Root directory | Project root | Planned |
| Node.js version | To be pinned in the manifest | Planned |

## Planned commands

Planned - not runnable until tooling exists.

```powershell
# Planned: install dependencies after the manifest exists
npm install

# Planned: production build
npm run build

# Planned: local production preview
npm run start
```

Vercel CLI commands are planned only after the account is verified. No CLI command is claimed to work now.

## Build-time data

- The data pipeline is Python with openpyxl. On Windows the verified launcher is `py -3.11` (Python 3.11.9, openpyxl 3.1.5). The root `python` command resolves to a Windows Store alias and fails (RISK-011).
- Whether Vercel's build environment can run Python is unverified. If it cannot, the generated JSON must be committed or produced elsewhere. Record the chosen approach in the TRD before the first deployment.
- Source workbooks are not needed in the runtime bundle.

## Preview and production

- Preview builds are for review of individual changes. Production is blocked until [production-checklist](production-checklist.md) passes.
- Vercel's default preview behaviour should be confirmed against the account once it is verified.

## Verification (planned)

- Build passes with zero TypeScript and lint errors (NFR-006).
- Source hashes match before and after the build (NFR-012).
- The deployed site shows the disclaimer and attribution (FR-020).
- Each route in [routing-architecture](../Architecture/routing-architecture.md) returns the expected state, including the not-found and no-data states.

No verification has been run. This section lists future checks.
