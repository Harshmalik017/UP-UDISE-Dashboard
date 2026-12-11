# Technical requirements

## Application

- Next.js App Router, React, TypeScript, Tailwind CSS, Lucide and Recharts.
  Installed versions and commands are in [package.json](../package.json).
- The application reads generated, UP-only JSON. There is no database,
  authentication service or live data ingestion.
- Main routes are Equity Planning Home (`/`), the UDISE+ dashboard
  (`/udise-plus`), district factsheets (`/districts/[district_id]`) and
  Comparison (`/comparison`). `/equity-planning` redirects to Home.
  Standalone Indicators category routes are removed; factsheet topic reports
  remain. See [design](./DESIGN.md) and [modules](./Modules/).
- Interactive filters use supported source combinations and source-specific
  periods; invalid selections must be visible. Unknown district IDs must not
  display another district's data.

## Data and integrity

- The Python pipeline builds content-addressed dashboard partitions from
  source workbooks, staged data and the catalogues under [Data](./Data/).
  Workbooks are immutable; the pipeline verifies their SHA-256 hashes before
  and after source processing. They are currently absent from this workspace;
  their expected paths and hashes are in [source files](./Data/source-files.md).
- Preserve source bindings, periods, units and raw markers (`-`, `NA`, `na`,
  `Not available`, `*` and blank). Missing data is never coerced to zero or
  replaced with another geography or period. Inferred units remain labelled.
- Unresolved source bindings remain withheld. Cross-source comparisons require
  matching definitions, units and periods. Internal district IDs do not claim
  official LGD or UDISE codes.
- The illustrative SVG map uses approved local boundary data. Its vintage,
  original CRS, official equivalence and public redistribution rights remain
  unverified; see [boundary source](./Data/boundary-source.md).

## Exports

CSV exports retain source metadata, missing markers, omissions, attribution
and the disclaimer. Equity Planning exposes no XLSX download actions
(DEC-053); any future spreadsheet export must neutralise formula-like text
without changing numeric negatives. PDF downloads are not currently exposed;
their acceptance remains open. See [reports](./Modules/reports.md) for the
detailed contract.

## Verification

The owner handles manual UI review. Engineering checks include `npm run lint`,
`npm run typecheck`, `npm run format:check`, data and pipeline integrity checks,
and an appropriate production build. `npm run build` runs the source-verified
`prebuild` and requires both original workbooks and the necessary staging data.
Do not treat a successful build as source-semantic, accessibility or UI
acceptance. See [project status](./PRD.md#implementation-status-and-verification).

## Deployment

[vercel.json](../vercel.json) configures `npm ci` and
`npm run build:vercel`. The latter verifies the committed manifest and payload
hashes with [verify_dashboard_publication.mjs](../pipeline/verify_dashboard_publication.mjs)
before running the Next.js build. It requires neither Python nor the private
workbooks, but cannot prove source reproducibility or redistribution rights.

Vercel account access and a successful hosted smoke test have not been
confirmed. Public-release rights and boundary acceptance remain open. Docker
is unavailable in the documented environment; do not claim a container build
or deployment without verifying it. See [deployment details](./Deployment/).
