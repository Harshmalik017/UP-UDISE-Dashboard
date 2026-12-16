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
- Home renders a server-generated 75-district discovery SVG immediately after
  the equity hero. Shapes and side-rail labels use native links to the existing
  district routes. Aspirational fills/labels and district hero subdetails share
  a canonical-ID-to-Tab-1 profile join that fails on a missing district.
  Factsheets reuse the warm Home wrapper and retain published source reports,
  CSV exports and existing query-driven topic views below the equity cards.
  Their first card crops the approved path to the individual district outline.
  DistrictJump's opt-in automatic-navigation mode renders a label and dropdown
  above the factsheet hero, without a submit button. Its selection follows the
  current route; existing submit-based pickers remain unchanged. Shared
  `equity-theme-*` CSS classes coordinate Home parameter pills/maps and district
  parameter anchors/cards. Indicator grids use 2/4/6 columns at below-640px,
  640px and 1200px viewports. Shared site header/footer glass styles have opaque
  and forced-colors fallbacks; data surfaces remain opaque.
- Equity Planning keeps its two native section anchors and static content
  outside a loading boundary so the introduction, initial table and focus
  lists remain readable without JavaScript. Supporting route segments
  reuse [route-loading.tsx](../src/components/route-loading.tsx), preserving
  their loading message. No section rail or mobile section tabs are mounted.
  The first panel has local Parameter/Indicator state and passes the same
  ten ranked district IDs to its highlight map and table.
  It reads all 120 non-ST source lists from the committed equity snapshot,
  retaining source order and `Worse when` direction rather than recomputing
  ranks from the indicator explorer. District values are joined by canonical ID
  and exact source code from the referenced ranking sheet; UP references must
  match both sheets. Source/period, unit-heading inference and cell provenance
  are retained. The map is a read-only SVG image with all ten labels and no
  district selection or name callout. No trends are inferred.
  The Education gaps explorer keeps its own local selection via the dropdown
  and map; its table and parameter maps are non-interactive.
  The 13 parameter maps and all-75-district breakdown derive membership from
  the union of source bottom-ten lists within each parameter, not the old
  selected recommendation summaries. Parameter membership counts are not
  indicator-frequency totals or severity scores.
  The new complete district/parameter matrix reuses those same membership
  sets, leaving both existing breakdown tables intact. Local single-row
  selection is keyboard-operable via district-name toggle buttons and clears
  on actual window scroll; its listener is removed on deselection/unmount.
  A shared label layout places main-map names above/below anchors and dense
  parameter-map names in ordered side rails. All parameter highlights use
  the main bottom-ten red. Home dropdowns reuse the installed Base UI Select,
  including portal popup styling rather than browser-dependent native pickers.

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
- The separate [equity extractor](../pipeline/build_equity_bottom_ten.py)
  accepts the supplied equity workbook path, opens it read-only with cached
  formula values and enforces the registered SHA-256 before and after reading.
  It writes [a static snapshot](../src/data/generated/equity-bottom-ten.json)
  with 120 source-coded indicator entries in 13 source-sheet parameters,
  ten canonical district IDs per list, all 75 district values per indicator,
  raw district/UP values, source/period,
  header-inferred units and row/sheet/cell provenance.
  It excludes eight `R08_ST` entries, fails on missing/duplicate/unknown district
  names, unsupported directions, missing code/unit/source headings, incomplete
  75-district ranking sheets or mismatched UP values. It preserves workbook ordering. `--check`
  compares the complete generated snapshot against a fresh verified read.
  These source codes are not new primary-observation registry IDs.
  District factsheets join all 9,000 cached values by canonical district ID,
  showing source, direction and UP-reference pills on every indicator card.
  The Home client still receives only the ten ranked districts per indicator;
  the complete value matrix stays on the server. Units inferred from source
  headings and secondary-source limitations remain visible.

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
