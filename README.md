# UP Education Department UDISE+ Dashboard

> This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department.

## Status

**The application is implemented locally with partial data acceptance; owner manual UI review and full data/release acceptance remain open.** Sign-in opens District-wise Gaps, with separate District Ranking and UDISE+ pages and dialogs serving 75 district factsheets. The Compare District page and standalone Indicators category pages have been removed; district factsheets retain their inline topic reports. CSV downloads remain available; PDF and XLSX actions are not exposed where acceptance is deferred. Dictionary downloads are retired, not internal metadata. The map is illustrative, not certified official boundaries. See [current status and open gates](memory-bank/PRD.md#implementation-status-and-verification).

## What this project is

District reports retain All Schools / State Government Schools tables where reported, with matching percentages in the count cell as `count (percentage%)`. Other source categories remain available and missing management splits are explicit.

The removed district panels' underlying observations remain in topic dialogs and CSV exports. PDF templates are retained but no PDF generation action is enabled.

A local analytics dashboard for Uttar Pradesh school education, being built from the supplied UDISE+ (Unified District Information System for Education Plus) state and district workbooks. The workbooks are treated as immutable inputs.

The local application includes:

- Supabase email/password sign-in for existing accounts and sign-out; dashboard
  routes require a verified session.
- District-wise Gaps and District Ranking pages, plus a separate UDISE+ dashboard with state reports.
- Finance (`/finance`) covers all 11 PAB worksheets and `Equity_PAB_Linkage`
  from the supplied 23 December equity workbook: both budget years, expenditure,
  components, activity lines, spill-over, district quantities, issues and all
  16 linkage chains. These are labelled secondary-source figures and analysis,
  not independently reconciled primary PAB records.
- Direct map-link discovery and factsheets for all 75 canonical districts, with categorical PGI records in indicator dialogs and matching UP references in equity cards.
- District factsheets with inline source-aware topic reports, sortable tables and chart/table tabs.
- UTF-8 CSV downloads with full provenance; PDF downloads temporarily disabled and dictionary downloads retired.
- Responsive sidebar navigation, explicit no-data states and export omission records.

The publisher emits 124,755 UP-only observations across 104 content-addressed table partitions. It withholds 274 bindings because source mapping, denominators, proficiency scales or formula meanings are unresolved. Header-inferred unit statuses remain in canonical metadata and exports, not repeated card notes. This is not complete semantic certification. The illustrative local map retains keyboard-focusable district links; map vintage, original CRS provenance and official-boundary equivalence are not certified.

School profiles mean **aggregate school statistics**, not individual-school records.

## Source data

- The owner removed the state and district UDISE+ workbooks from this workspace. Their expected paths and hashes are in [source-files](memory-bank/Data/source-files.md); restore unmodified originals before source-verified data generation or a local production build. Inventory: [workbook-inventory](memory-bank/Data/workbook-inventory.md).
- Catalogues: [memory-bank/Data/table-inventory.csv](memory-bank/Data/table-inventory.csv) (104 tables), [memory-bank/Data/indicator-registry.csv](memory-bank/Data/indicator-registry.csv) (3,847 bindings), [memory-bank/Data/district-aliases.csv](memory-bank/Data/district-aliases.csv) (75 canonical districts plus six PARAKH spelling variants).
- Official source: the UDISE+ (Unified District Information System for Education Plus) portal, [udiseplus.gov.in](https://udiseplus.gov.in/). The URL is taken from the Phase Two plan (A3); it has not been re-verified against the live site.

## Documentation map

- [Product requirements](memory-bank/PRD.md): scope, acceptance criteria, current implementation status, verification policy and open gates.
- [AGENTS.md](AGENTS.md): operating instructions for agents and contributors.
- [memory-bank/index.md](memory-bank/index.md): full Memory Bank index.
- [memory-bank/TRD.md](memory-bank/TRD.md) and [memory-bank/DESIGN.md](memory-bank/DESIGN.md): technical and consolidated design references.
- [memory-bank/Architecture/](memory-bank/Architecture/), [memory-bank/Modules/](memory-bank/Modules/), [memory-bank/Data/](memory-bank/Data/), [memory-bank/Deployment/](memory-bank/Deployment/).
- [Memory-bank index](memory-bank/index.md): look up a page, visible element, or topic before opening the detailed references.
- [Changelog](memory-bank/ChangeLog.md): recent changes, archived milestones, and historical decisions.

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

### Supabase sign-in

Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the ignored `.env.local`
file and restart the server. Enable email/password authentication in the
Supabase project and create a confirmed user there, then sign in with that
account at `/login`. There is no sign-up page; disable public sign-ups in
Supabase if access should be limited to provisioned users. Every authenticated
Supabase user currently has the same dashboard access.

The app does not use `SUPABASE_SECRET_KEY` or `SUPABASE_JWKS_URL`; never expose
the secret key in browser code or commit environment files. Authentication
requires the Supabase Auth service. The route gate does not make the committed
generated data private from anyone who can access the repository.
Auth requests time out after 10 seconds; sign-in reports service failures and
allows retrying. If sign-in remains pending longer, a reload link appears.
Real-project sign-in and hosted operation have not yet been verified.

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

The owner tests the UI manually. Pipeline integrity validators are retained;
static data does not remove the need for source validation. Run the local
authentication regressions with `node --test pipeline\test_auth.mjs`; they use
a mock service and do not access the configured Supabase project.

Non-browser quality gates:

```powershell
npm run lint
npm run typecheck
npm run format:check
npm run data:test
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
[DEC-024](memory-bank/ChangeLog.md#dec-024-local-illustrative-nfhs-map-and-completion-verification).
The [boundary report](data/reports/boundary-readiness.json) and
[approval record](data/boundaries/approval.json) retain the notice, vintage, CRS
and name-only crosswalk limitations. Local approval is not public-deployment
permission or official-boundary certification.

## Attribution

© 2026 Developer Details (Data Consultant). All Rights Reserved.

Developer profile: [Harsh Malik](https://www.linkedin.com/in/harshmalik017)
