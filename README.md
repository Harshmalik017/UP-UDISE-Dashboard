# UP Education Department UDISE+ Dashboard

> This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department.

## Status

**Phase Three and the follow-up UI simplification are implemented locally; owner manual review is pending. Full data/release acceptance remains incomplete.** Home has source/year/geographic-availability pills (UDISE+ first), Explore indicators buttons, three responsive school/district KPIs, light-blue All Schools in Uttar Pradesh and light-green State Government Schools charts, and a full-width district map without its repeated heading/year. Factsheet summary cards, standalone school-level/PGI/reference panels and topic value counts are removed; three-column topic cards retain complete indicator dialogs. Home has no breadcrumbs; other pages have Back-to-Home and a combined location-to-page pill. Analytics opens Table by default, with deduplicated Indicators, geographic Report Type, source-specific Report Year and conditional Select District. Hierarchical breakdown columns retain inline units and district-only factsheet actions without repeated cell provenance. Chart-grid cards omit UP title text/X-axis labels and use management colours. All chart cards have black, unfilled image-copy icons after their year pills; copied PNGs include the disclaimer/attribution. Dialog close buttons are white on red. Existing nonempty Data notes open from an information icon before PDF. Ten topics, 75 district factsheets and full CSV downloads remain; all PDF buttons are temporarily disabled until the owner finalises the PDF design. Dictionary downloads are retired, not internal metadata. The map is illustrative, not certified official boundaries. See [completed and pending work](memory-bank/PROJECT_STATUS.md) and [ChangeLog](memory-bank/ChangeLog.md).

## What this project is

Latest follow-up (DEC-031): indicator pages and category dialogs share All Schools / State Government Schools tables where reported, with matching percentages in the count cell as `count (percentage%)`. Other source categories remain available and missing management splits are explicit. Dialogs have no Categories column. Source/year/topic-action pills have black outlines; indicator pages link the data-source portal under their heading. Home reads "A Closer view of Uttar Pradesh School Education" without the old eyebrow.

DEC-032 extends those tables to Comparison, with blue All Schools and green State Government Schools fills. Comparison opens Table by default and shows all published breakdowns for the selected source year and up to four districts plus an optional matching UP reference. The removed district panels' underlying observations remain in topic dialogs and CSV exports. PDF templates are retained but no PDF generation action is enabled.

A local analytics dashboard for Uttar Pradesh school education, being built from the supplied UDISE+ (Unified District Information System for Education Plus) state and district workbooks. The workbooks are treated as immutable inputs.

The local application includes:

- A single scrolling Home with source-labelled Overview, district discovery and State factsheet content.
- Direct map-link discovery and factsheets for all 75 canonical districts, with categorical PGI records in indicator dialogs and matching UP references in Comparison.
- Ten analytics routes with source/binding/observed-dimension filters, sortable tables and chart/table tabs.
- Comparison of up to four districts plus an optional matching UP reference.
- UTF-8 CSV downloads with full provenance; PDF downloads temporarily disabled and dictionary downloads retired.
- Responsive top-bar navigation, explicit no-data states and export omission records.

The publisher emits 124,755 UP-only observations across 104 content-addressed table partitions. It withholds 274 bindings because source mapping, denominators, proficiency scales or formula meanings are unresolved. Header-inferred unit statuses remain in canonical metadata and exports, not repeated card notes. This is not complete semantic certification. The illustrative local map retains keyboard-focusable district links; map vintage, original CRS provenance and official-boundary equivalence are not certified.

School profiles mean **aggregate school statistics**, not individual-school records.

## Source data

- The owner removed the state and district UDISE+ workbooks from this workspace. Their expected paths and hashes are in [source-files](memory-bank/Data/source-files.md); restore unmodified originals before source-verified data generation or a local production build. Inventory: [workbook-inventory](memory-bank/Data/workbook-inventory.md).
- Catalogues: [memory-bank/Data/table-inventory.csv](memory-bank/Data/table-inventory.csv) (104 tables), [memory-bank/Data/indicator-registry.csv](memory-bank/Data/indicator-registry.csv) (3,847 bindings), [memory-bank/Data/district-aliases.csv](memory-bank/Data/district-aliases.csv) (75 canonical districts plus six PARAKH spelling variants).
- Official source: the UDISE+ (Unified District Information System for Education Plus) portal, [udiseplus.gov.in](https://udiseplus.gov.in/). The URL is taken from the Phase Two plan (A3); it has not been re-verified against the live site.

## Documentation map

- [Current status](memory-bank/PROJECT_STATUS.md): consolidated phase audit, implementation scope, pending gates and verification policy.
- [AGENTS.md](AGENTS.md): operating instructions for agents and contributors.
- [memory-bank/index.md](memory-bank/index.md): full Memory Bank index.
- [memory-bank/PRD.md](memory-bank/PRD.md) and [memory-bank/ACCEPTANCE_CRITERIA.md](memory-bank/ACCEPTANCE_CRITERIA.md): requirements.
- [memory-bank/TRD.md](memory-bank/TRD.md) and [memory-bank/DESIGN.md](memory-bank/DESIGN.md): technical, deployment and design overviews.
- [memory-bank/Architecture/](memory-bank/Architecture/), [memory-bank/Designs/](memory-bank/Designs/), [memory-bank/Modules/](memory-bank/Modules/), [memory-bank/Data/](memory-bank/Data/), [memory-bank/Deployment/](memory-bank/Deployment/).
- [tasks/](tasks/): canonical task register and generated master view.
- [memory-bank/ChangeLog.md](memory-bank/ChangeLog.md), [memory-bank/DECISIONS.md](memory-bank/DECISIONS.md), [memory-bank/RISKS_AND_ISSUES.md](memory-bank/RISKS_AND_ISSUES.md), [memory-bank/OPEN_QUESTIONS.md](memory-bank/OPEN_QUESTIONS.md).

## Running the project

Requirements: Node.js/npm and Python 3.11 with openpyxl. Keep the two original workbooks directly in `memory-bank` at their documented local paths; never re-save them.

The Git repository excludes source workbooks, raw staging, dependencies, build outputs and machine-local handoff records. Obtain the original workbooks separately through an authorised channel before running the source-verified production build; repository publication does not grant source or map redistribution rights.

```powershell
npm ci
npm run data:build
npm run dev
```

Open `http://localhost:3000`. For a production loopback server:

```powershell
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

`prebuild` checks source integrity and byte-for-byte data reproducibility. Regenerate data before building when catalogues or extraction logic change. The latest local handoff, when available, is recorded in [local-handoff.json](data/reports/local-handoff.json); its process identity applies only to that recorded run.

### Vercel builds

[vercel.json](vercel.json) uses `npm ci` and `npm run build:vercel`.
This Node-only command verifies all 104 committed dashboard partitions, factsheets
and dictionary against their manifest hashes before running `next build`.
It does not require Python, source workbooks or raw staging on Vercel, and it
fails if a published file is missing, changed or inconsistent with the manifest.
Keep Vercel's output directory at the Next.js default.

The normal local `npm run build` still runs the full source-hash and reproducibility
checks. After changing sources, catalogues or extraction code, regenerate and
validate locally, then commit the generated publication with the change.
Deployment hash checks do not replace source validation or certify redistribution
rights. See [Vercel deployment](memory-bank/Deployment/vercel-deployment.md).
Run the deployment integrity regressions with
`node --test pipeline/test_dashboard_deployment.mjs`.

The owner tests the UI manually. Application tests, Vitest, browser outputs and
testing documentation have been removed. Pipeline integrity validators are
retained; static data does not remove the need for source validation.

Non-browser quality gates:

```powershell
npm run lint
npm run typecheck
npm run format:check
npm run data:test
py -3.11 tasks\render_tasks.py --check
py -3.11 -B -m unittest discover -s tasks -p test_render_tasks.py
```

The current local handoff uses `npm run dev`, not a production server.
Derived data is stored under `data\generated\dashboard` and `src\data\generated`;
source workbooks, raw staging and unapproved boundary candidates are not browser
downloads. No deployment or public redistribution permission is implied.

The interface starts with plain-language indicators and separate category
filters. Technical IDs and provenance remain available in exports.
Factsheet downloads now include every published observation for the selected
area, with source series and periods kept separate.

Map geometry diagnostics can be reproduced independently of UI testing:

```powershell
py -3.11 -m pip install -r pipeline\requirements-map.txt
py -3.11 -B pipeline\inspect_boundary.py
```

The SVG renderer is enabled for illustrative local use under
[DEC-024](memory-bank/DECISIONS.md#dec-024-local-illustrative-nfhs-map-and-completion-verification).
The [boundary report](data/reports/boundary-readiness.json) and
[approval record](data/boundaries/approval.json) retain the notice, vintage, CRS
and name-only crosswalk limitations. Local approval is not public-deployment
permission or official-boundary certification.

## Attribution

© 2026 Developer Details (Data Consultant). All Rights Reserved.

Developer profile: [Harsh Malik](https://www.linkedin.com/in/harshmalik017)
