# Project Status: UP Education Dashboard

## Current outcome

**Source input availability:** The owner removed both workbooks from this
workspace. The source-verified local build and data regeneration require the
original, hash-matching inputs to be restored; the Vercel build instead checks
the committed publication. Historical build results below predate their removal.

**Task documentation cleanup:** The task register and generated master view
remain; the supplementary generated phase, module, progress, dependency and
release sheets are retired. Historical references to them describe past work.

**Documentation entry points:** The index now points to the PRD, concise TRD
with deployment, design overview and modules. The former equity plan is
consolidated into the Equity Planning module. Supporting project and data
records remain; data discovery, indicator inventory and coverage summaries are
under Data. This does not change application or data acceptance.

**Homepage map readability (DEC-043):** The Home map has a 700px height cap
instead of 620px, with bold Verdana district labels and no white label halo.
Labels use white on the two darkest purple fills and navy elsewhere. Other
map layouts, source values and district navigation are unchanged; owner manual
UI review remains pending.

**Analytics/navigation cleanup (DEC-042):** All pages omit the shared breadcrumbs
and Back button. Analytics replaces its topic-tab row with a Category dropdown
immediately before Indicators, and omits the header's data-source paragraph.
Shared export controls expose CSV, not a disabled PDF button or PDF notice;
there is no active PDF download handler. Analytics route URL promises are read
inside Suspense, preserving instant-navigation validation. Data, provenance,
footer attribution and owner manual UI acceptance gates remain unchanged.
This supersedes conflicting presentation statements below.

The local dashboard is implemented with partial data acceptance. Phase One documentation is accepted; Phase Two's full source, map and export acceptance is not complete. Phase Three's layout and the subsequent owner-requested simplification are implemented locally. Owner manual UI review remains pending. Git is initialized for the owner's requested publication to the supplied repository's main branch. No deployment or source-workbook publication is included.

**DEC-032 follow-up:** Home has three responsive, aligned school/district cards without Indicator topics, and the first overview chart is titled All Schools in Uttar Pradesh. Copy buttons are black icons without fill/border; all dialog close buttons are white on red. District school-level, PGI-history and district/UP-reference panels are removed, not their topic-dialog/CSV observations. Shared management tables have blue All Schools and green State Government Schools fills. Comparison now uses these same tables, paired source counts/percentages, all published breakdowns, source-year selection, grouped charts and Table-first inline downloads. Every Download PDF button is disabled with an explicit design-pending explanation; CSV remains available. This supersedes older current-scope statements below about standalone district panels and enabled PDF downloads.

The [task register](../tasks/TASK_REGISTER.csv) is canonical. In Review and Blocked tasks are not completed progress points. Historical task evidence and decisions remain historical, not certification of the current UI.

**Vercel build repair (DEC-033 / DEPLOY-002.1):** The owner supplied a failed
Vercel build and authorised the repair and main-branch push. The checked-in
configuration uses `npm ci` and a Node-only `npm run build:vercel` to verify
committed publication hashes before Next.js compilation. The normal local build
retains immutable-source and reproducibility checks. This is build configuration,
not evidence of a successful hosted deployment or closure of release/rights gates.

**Official-inspired UP dashboard adaptation (DEC-034):** Home (`/`) uses a
white masthead with `Home`, `Indicators`, and `Compare districts` pill
navigation, places the full-width district map above the navy
Schools/Teachers/Students summary band and key education indicator cards,
preserves school-count charts, and places source/year pills at the bottom.
Indicators (`/analytics/[topic]`) and Compare districts (`/comparison`) are
separate routes, while the 75 canonical district pages
(`/districts/[district_id]`) use the same summary/indicator theme with inline
district-locked topic tabs. Verified contrast (44 token pairs), lint,
typecheck, formatting, and source-verified build pass locally; owner manual UI
review and inherited data/map/PDF gates remain open.

**Equity planning (DEC-035):** The masthead links to a separate
`/equity-planning` page that reuses published UDISE+, PARAKH and district PGI
observations and the illustrative district map. It includes a single-indicator
district table and separate state-only context. No new external dataset was imported.
Lint and the source-verified production build passed; manual UI review is
pending. See the [equity planning module](./Modules/equity-planning.md).

**Inclusion and Finance (DEC-036 to DEC-038):** Equity Planning shows 12
state-only branching report cards, one full-width report per row, with exact
report names from the corresponding workbook index. Finance includes all five
CMS reports and their published residence, education-level, gender, school-type
and expenditure-item breakdowns. The Open report links and expandable
chart/filter interface are removed. Each section has a Download XLSX action
for all published UP observations in its displayed source tables, retaining
raw units, periods, markers, provenance, omissions and the disclaimer.
Legacy analytics URLs redirect to the corresponding section. District
factsheet and comparison coverage is unchanged; owner manual UI review remains
pending.

**AWP&B 2027–28 equity evidence (DEC-039):** The owner-supplied December 2026
analysis adds a top-15 district frequency table (explicitly a count, not a
composite score), nine condensed recommendation themes and selected reported
PAB allocation/utilisation context to Equity Planning. The existing published
indicator explorer, state reports, observation partitions and XLSX exports are
unchanged at the time. Primary-source budget verification, redistribution rights and owner
manual UI review remain open.

**Equity card and map presentation:** The district indicator explorer keeps
district names and map focus/hover values on the page rather than linking to
factsheets. The explorer aligns the map and district-values cards in the same
grid row, with the map hint inside the map card. Inclusion and Finance reports
use tables with source-reported totals in the final columns; gender metrics use
blue and pink surfaces, and CMS expenditure averages are labelled as averages.
The map licence texts are in a collapsible footer section rather
than a separate notice page. The indicator-unavailability section is removed;
individual missing values remain explicit. Owner manual UI review remains pending.

## Phase Three audit and completed follow-up

| Area | Implemented |
|---|---|
| Navigation | Home and Comparison in the top bar and mobile dialog. Home has no breadcrumb; other pages have Back-to-Home and one combined Uttar Pradesh-to-current-page arrow pill. Ten solid theme-colour topic buttons follow Explore indicators (click to open). |
| Overview | Seven source/year pills beneath the hero heading, with UDISE+ 2025-26 first and published State/District/both availability. School-count cards have distinct light-blue/light-green surfaces and bars for All schools/State Government Schools, bold category/value labels and image-copy icons after the year. No numeric Y-axis labels, gridlines or subtitles. |
| District discovery | Full-card-width illustrative SVG, with 75 keyboard-focusable district factsheet links and hover/focus values. The map heading/year, selectors, legend, value list, district count and explanatory paragraph are removed; accessible map labels and observation periods remain. |
| Factsheets | Summary highlight cards and the All available indicators heading are removed. Three-column desktop topic cards have count-free titles, used-source pills and Explore Indicators dialogs with every published topic/source table. Embedded school-level/PGI summaries remain removed; district-specific school/PGI content, matching reference tables and full PDF/CSV downloads remain. |
| Analytics | Deduplicated Indicators without workbook suffixes; geographic Report Type selects a supported source (State prefers WB-IN, District WB-UP; valid explicit source links remain). Source-specific Report Year precedes District-only Select District. Table is default; selected tabs are filled, downloads inline. Hierarchical breakdown columns preserve location/period/dimension/estimate tuples; repeated source/status/cell/inferred-unit annotations are removed, not inline units, missing markers or export provenance. Grouped charts omit UP from titles and X-axis labels, retain value/category labels and use light blue for All schools/light green for State Government Schools. All chart cards, including histories and comparison, have PNG-copy icons after their year pills. Nonempty Data notes open from an information icon before PDF; no standalone/empty notes panel remains. Location sorting and District-only factsheet Actions remain. |
| Home cleanup | Technical source/transformation, boundary, dataset-identity, omission-ledger and indicator-definition sections, plus the duplicate disclaimer section, are removed. The footer has a theme-filled background, centered content and the required disclaimer/attribution. |
| Provenance | Source metadata, raw markers, inferred-unit statuses, withholding rules and export omission reasons remain. Boundary limitations remain in canonical documentation/approval records; both licence notices appear in the collapsible footer. |
| Files and documentation | The three phase plans and supplementary discussion notes are retired. Application tests, Vitest configuration/dependency, browser test results and Memory Bank Testing documents are removed at the owner's request. Pipeline integrity checks and their source-validation evidence are retained. |

These changes supersede earlier presentation requirements under [DEC-030](./DECISIONS.md#dec-030-chart-image-copy-and-compact-map-factsheet-and-table-presentation), with earlier decisions retained in the register.

## Implemented data and export scope

- DEC-031 follow-up: source workbooks live directly in `memory-bank`, with unchanged filenames and hashes. Indicator pages and category dialogs share management-split tables (All Schools / State Government Schools where reported), with matching source percentages in parentheses beside counts. Other management records and tables without management splits remain available; absent splits are explicit. Dialogs have no Categories column. Source/year/action pills have black outlines. Every indicator page links the UDISE+ portal below its heading; Home uses "A Closer view of Uttar Pradesh School Education" without the old eyebrow.
- The [publisher](../pipeline/build_dashboard_data.py) produces 124,755 UP-only observations across 104 source-table partitions, with schema, source-integrity and reproducibility guards. Both workbooks remain immutable.
- The registry contains 3,847 bindings and 2,142 source-defined indicator IDs. 274 withheld bindings remain excluded, not replaced with zeros.
- Eight analytics topics plus the two Equity Planning reports show all published breakdowns/categories for the selected table, geographic report type and source period, retaining signed numeric charts, categorical PGI labels and matching history with missing gaps. Workbook series remain separate; Report Type denotes geography, not workbook provenance.
- Comparison supports up to four districts and an optional matching UP reference, showing all published breakdowns for one source table/year with separate management tables and homogeneous chart groups. Invalid/incompatible selections produce visible feedback.
- Shared CSV exports preserve source cells, units/statuses, periods, omissions and the disclaimer. PDF templates remain, but all PDF download controls are temporarily disabled pending owner design finalisation (DEC-032). Dictionary download functionality is removed; the internal integrity-checked dictionary remains. Full bespoke PDF/chart fidelity is not accepted.
- The map is illustrative local use under DEC-024. Its 75 joins include 74 exact names and a name-only Faizabad/Ayodhya crosswalk; this is not official-boundary certification.

## Remaining work within and after Phase Three

| Pending gate | Required action |
|---|---|
| Owner UI review | Review the simplified layout, responsive behavior, keyboard operation and exports manually. Lint/build are not UI acceptance. |
| DATA-004.2 source conflicts | Resolve 72 Tab-4-6 header/value conflicts, 24 digital-infrastructure workbook aggregate conflicts and two Tab-40a denominators with the source owner. |
| PARAKH definitions | Obtain authoritative scale/formula interpretations for 72 Tab-45 and 104 Tab-45a/45c bindings. They remain withheld. |
| Units and category meanings | Header-inferred units remain labelled inferred. Other/unspecified and PGI label meanings remain source-specific; see [open questions](./OPEN_QUESTIONS.md). |
| DATA-007.2 and reconciliation | Full partition acceptance, payload assessment and reconciliation beyond the certified subsets remain In Review. Source-table partitions are a recorded deviation from the original directory hierarchy. |
| Map certification/public rights | Original CRS provenance, administrative vintage, official equivalence and public-release rights remain unverified. Local approval does not close these gates. |
| PDF acceptance | Complete content/pagination/chart-fidelity review. Existing table-oriented exports do not establish exhaustive report acceptance. |
| Deployment | Rights approval, Docker tooling, hosting access and release approval remain deferred. No deployment works by implication. |

No separate new implementation phase is authorized by retiring the plans. Continue only the relevant existing task IDs, preserve blocked gates, and do not invent source interpretations.

## Verification policy

The owner performs manual UI testing. There is no application test suite or UI-testing documentation. Existing pipeline and task-register integrity checks remain because static source data still requires validation.

Use `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build` and `py -3.11 tasks\render_tasks.py --check` as engineering gates. The local build's prebuild checks immutable source hashes and reproducible generated data; it is not a browser test. Vercel separately uses `npm run build:vercel`, which verifies committed content-addressed payloads without Python or private inputs; `node --test pipeline/test_dashboard_deployment.mjs` covers that deployment gate.

Current results are recorded in the [changelog](./ChangeLog.md). Retained [publication](../data/reports/dashboard-publication.json), [boundary](../data/reports/boundary-readiness.json), registry, period and unit reports describe data evidence, not UI acceptance. Historical UI/preparation reports and browser output files have been removed.
