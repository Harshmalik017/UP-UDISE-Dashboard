# Product Requirements: UP Education Department UDISE+ Dashboard

Status: partial implementation and acceptance. See [implementation status](#implementation-status-and-verification),
[design](./DESIGN.md) for current UI guidance, and [acceptance criteria](#acceptance-criteria)
for verification. The requirement tables below retain the original FR/NFR
baseline; current presentation decisions supersede conflicting historical UI
descriptions.

## 1. Product summary

A dashboard for identifying education equity gaps in Uttar Pradesh and using
them to guide district planning. Equity Planning is the primary experience.
UDISE+, PGI, PARAKH, finance and CMS are evidence sources; the separate UDISE+
page and 75 district factsheets are supporting references. CSV exports
remain available; Equity Planning no longer exposes section XLSX downloads
(DEC-053). PDF downloads are not exposed and PDF acceptance remains deferred.
Public-release and owner UI-review gates remain open.

Current navigation has no shared breadcrumbs or Back controls. Standalone
Indicators category pages and their navigation link have been removed; district
factsheet topic reports remain. Source provenance, withholding rules and
missing-value handling remain intact. Earlier presentation decisions are recorded in the
[ChangeLog](./ChangeLog.md#decision-register-consolidated).

The standalone Compare District page and its navigation link are removed.
Existing same-measure UP references on district factsheets remain.

Disclaimer (exact text, to appear in the UI and documentation): "This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department."

Attribution: `© 2026 Developer Details (Data Consultant). All Rights Reserved.` Developer profile: [Harsh Malik](https://www.linkedin.com/in/harshmalik017). UDISE+ portal: [udiseplus.gov.in](https://udiseplus.gov.in/). The dashboard must not imply official government ownership or unverified public redistribution rights.

## 2. Scope and exclusions

In scope: Uttar Pradesh state and its 75 canonical districts; English UI; static data; client-side exports.

Out of scope (Phase One and the initial product):

- Any India-level or other-state dashboard, map or general comparison. The India/states workbook is state/UT grain; its UP rows are eligible for state-level use only after binding, period, unit, definition and source-precedence verification (DEC-003). They are never district observations. The sole exception is a clearly labelled UP-versus-India benchmark in Equity Planning for the identical measure, and only after source semantics, period, unit, source precedence, reconciliation and release rights are verified. It is not an India dashboard or a substitute for missing district data (DEC-063, OQ-013).
- Hindi or any other language (DEC-002, NFR-014).
- Individual school records or school-level identifiers (FR-006).
- Database server, live ingestion or runtime data ingestion services (DEC-005, DEC-008). The owner subsequently requested Supabase authentication for dashboard access.
- LGD or UDISE official-code joins (DEC-009, OQ-003).
- Estimates, imputation, state values or other-year values in place of missing district observations (FR-022).
- Dashboard implementation in Phase One (DEC-001).

## 3. Users and journeys

The approved plan requires personas and journeys (DOC-001) but does not name them. The roles below are a **proposal** for review, derived from the confirmed scope.

| Proposed user | Need | Primary pages |
|---|---|---|
| State planner or department officer | Compare districts with UP; see where indicators are weak or missing | Overview, district map, comparison, state factsheet |
| District education officer | Review one district against UP; print or share a factsheet | District factsheet, PDF |
| Researcher or analyst | Obtain data with source, period and status for their own analysis | Analytics categories, CSV, methodology |
| Public reader | Understand what the figures mean and what they do not cover | Overview, methodology |

Journeys (each must end in a visible result or an explained omission):

- **J1 State overview:** Home KPIs → state factsheet → supported categories and coverage summary → PDF (FR-001, FR-003, FR-018, FR-021).
- **J2 District lookup:** Search or click a district on the map (or pick it from a list) → district factsheet → supported KPIs, UP comparison, omissions summary (FR-004, FR-005, FR-015, FR-021).
- **J3 Comparison:** Choose district vs district, or district vs UP → aligned period and definition → side-by-side view or blocked message with reason (FR-017, FR-023).
- **J4 Analytics category:** Choose one of ten categories → source period shown per indicator → unsupported dimension or grain explained (FR-011, FR-016, FR-023, FR-025).
- **J5 Export:** Download CSV with source, period and status columns, or a PDF of the current view (FR-018, FR-019, NFR-008).
- **J6 Read the method:** Open methodology before using a figure; check definitions, limitations and attribution (FR-020).

## 4. Pages and navigation (FR-002)

Home, district factsheets, Comparison and Equity Planning are
separate page types; see [design](./DESIGN.md). Inclusion and Finance reports
are shown on Equity Planning. The original ten analytics categories remain
documented in the requirement baseline below.

## 5. Functional requirements

| ID | Requirement | Testable statement | Acceptance |
|---|---|---|---|
| FR-001 | Dashboard home | Home renders UP KPIs and charts only from generated JSON; each KPI shows indicator ID, source family and period; a KPI without a registry binding is not rendered. | FR-001.1, FR-001.2 |
| FR-002 | Global navigation | The top bar exposes Home and Comparison only; Home's first section links to ten analytics categories. District discovery and State factsheet content are mounted on Home without section-switching controls; individual district routes remain accessible. | FR-002.1 |
| FR-003 | State factsheet | Home's State section after district discovery shows UP overview, supported categories, source period per category, coverage summary and PDF/CSV controls; unsupported categories appear in the omissions summary (FR-021). | FR-003.1 |
| FR-004 | District routes | Exactly 75 district routes, one per canonical ID in the alias table; an unknown slug shows a not-found state, never another district's data. | FR-004.1, FR-004.2 |
| FR-005 | District factsheet | Shows profile; only KPIs marked supported at district grain in the coverage matrix; UP comparison for the same period and definition; history only where supported; omissions summary; PDF control. | FR-005.1 |
| FR-006 | School profile | Aggregate school statistics only; no generated JSON, CSV, PDF or screen contains a school name, school code or per-school row. | FR-006.1 |
| FR-007 | Infrastructure (incl. digital facilities) | Every infrastructure and digital-facility value shows its registry binding and management grouping as in source; a missing cell is not derived; "Other/unspecified" rows keep source labels until OQ-007 is resolved. | FR-007.1 |
| FR-008 | Teachers and PTR | Tab-13 and Tab-14 render as separate series with their own definitions; Tab-13 displays its pre-primary exclusion note; the two are never merged by title. | FR-008.1 |
| FR-009 | Enrolment | Enrolment by management, level and gender from Tab-15 where the registry supports it; Lalitpur's absent "Other schools" block renders as no-data and generates no zero rows. | FR-009.1 |
| FR-010 | Inclusion | GER, age-specific enrolment rate and GPI are shown at UP state grain only (Tab-25, 26, 27); GER above 100 is displayed as reported; social-group breakdowns appear only where bound for the selected grain. | FR-010.1 |
| FR-011 | Progression | Promotion, repetition, dropout and transition render at district grain where Tab-28 to Tab-31 support them; retention (Tab-32 to Tab-34) renders at UP state grain only and is listed as omitted at district grain. | FR-011.1 |
| FR-012 | PGI (categorical) | PGI shows category grade labels for 2022-23 to 2025-26; no numeric score, rank, average or grade-order sort unless the source defines it. | FR-012.1 |
| FR-013 | PARAKH | Every PARAKH value is labelled "Assessment 2024"; six spelling variants map to canonical IDs through reviewed aliases; no PARAKH value appears under a 2025-26 label. | FR-013.1, FR-013.2 |
| FR-014 | Finance | Tab-37 percentage series (2005-06 to 2025-26; RE/BE qualifiers kept; percent, not currency); Tab-38 to Tab-40 history (2014-15 to 2022-23; qualifiers kept); Tab-40a per-child expenditure is a single 2022-23 WB-IN state-level period and is not shown until its unit/denominator is verified; CMS supplementary (survey 2025, state-level, WB-IN only) labelled state-level. | FR-014.1 |
| FR-015 | District map | Map renders one polygon per canonical ID after the boundary asset is verified; hover, click and search select the same district; keyboard focus and selection work; legend; no-data style and legend entry where no observation exists. | FR-015.1, FR-015.2 |
| FR-016 | Global filters | Filters list only combinations the registry and coverage matrix mark as supported; invalid URL parameters show a visible message and a documented fallback, never a silent correction. | FR-016.1 |
| FR-017 | Comparison | Up to four districts plus optional UP reference; pairs with differing units, periods or definitions are blocked with a reason; no India or other-state entity. OQ-001 decision approved in DEC-021. | FR-017.1 |
| FR-018 | One-click PDF | One activation downloads a .pdf file for state, district and comparison outputs; no print dialog is invoked. Approach is subject to the spike (RISK-002, OQ-005). | FR-018.1 |
| FR-019 | CSV export | UTF-8 CSV with source, period, status and indicator-ID columns; text cells starting with =, +, @, tab or CR are neutralised; numeric values, including legitimate negatives, are written unchanged. | FR-019.1, FR-019.2 |
| FR-020 | Source context | Home lists source/year pills; canonical documentation and exports retain definitions, periods, limitations and transformations. Footer/exports retain disclaimer and attribution; no Home definition anchors or Source buttons (DEC-026). | FR-020.1 |
| FR-021 | Export omissions | Withheld/unsupported data retains reasons and coverage provenance in metadata and export summaries, not on-screen omission disclosures (DEC-026). | FR-021.1 |
| FR-022 | Missing district values | A missing observation displays as no-data; it is never replaced by a state value, zero, estimate or another year. | FR-022.1 |
| FR-023 | Source-aware periods | Each indicator shows its own period; no global 2025-26 filter; PARAKH, CAMS, CMS, finance and PGI periods are never relabelled or combined. | FR-023.1 |
| FR-024 | Build-time extraction | A Python/openpyxl pipeline reads both workbooks read-only, checks SHA-256 before and after, and writes static JSON with the indicator registry and source bindings; repeated runs on unchanged inputs produce identical bytes. | FR-024.1, FR-024.2 |
| FR-025 | Coverage drives UI | Show/hide, filter options, history display and district availability are derived from the coverage matrix; a test fails if a section appears for an unsupported coverage row. | FR-025.1 |

## 6. Module, interaction and export behaviour

Source coverage below uses verified table numbers from the district and state workbooks. Measure-to-table mappings beyond these are in the planned INDICATOR_INVENTORY.

| Module | Requirement | Verified source basis | District grain | Period label |
|---|---|---|---|---|
| School profile | FR-006 | UDISE+ core aggregates | To be mapped | 2025-26 |
| Infrastructure | FR-007 | Tab-3 family | Yes (district tables) | 2025-26 |
| Teachers and PTR | FR-008 | Tab-13, Tab-14; Tab-46, Tab-47 | Yes | 2025-26 |
| Enrolment | FR-009 | Tab-15 (Lalitpur gap) | Yes | 2025-26 |
| Inclusion | FR-010 | Tab-25, 26, 27 | No (UP state) | 2025-26 |
| Progression | FR-011 | Tab-28 to 31 (district); Tab-32 to 34 (UP state) | Partly | 2025-26 |
| PGI | FR-012 | Tab-35 grade labels | Yes | 2022-23 to 2025-26 |
| PARAKH | FR-013 | Tab-41 to 45 with aliases | Yes | Assessment 2024 |
| Finance | FR-014 | Tab-37 (UP state); Tab-38 to 40 (UP state); Tab-40a (WB-IN state-level candidate, 2022-23); CMS in WB-IN only | No | Series-specific |
| State overview | FR-003 | Tab-36 CAMS background (UP state) | No | 2022-23 for CAMS |

Interaction and export rules:

- Map: listed in FR-015. Blocked until the boundary asset and licence are verified (RISK-001, OQ-002, OQ-004).
- Filters: FR-016. Comparison: FR-017 (OQ-001).
- PDF: A4 landscape, attribution, active filters and page numbers (NFR-008); no print dialog (FR-018).
- CSV: FR-019 columns and formula-injection rule.
- Unsupported sections are hidden, and the omission reason is listed (DEC-006, FR-021). They are never removed without trace.

## 7. Non-functional requirements

| ID | Requirement | Testable statement | Acceptance |
|---|---|---|---|
| NFR-001 | WCAG 2.2 AA target | Automated scan reports no serious or critical violations per page; manual audit results are recorded. Intended target until audited. | NFR-001.1 |
| NFR-002 | Keyboard and focus | Every interactive element is reachable and operable by keyboard; a visible focus indicator appears in every state. | NFR-002.1 |
| NFR-003 | Reduced motion | With reduced-motion preference set, non-essential motion is removed or reduced; verified by emulation. | NFR-003.1 |
| NFR-004 | No colour-only meaning | Each grade, status, map class and comparison result has a text, label or pattern in addition to colour. | NFR-004.1 |
| NFR-005 | Responsive layouts | Layouts are verified at test widths that are not yet defined (see OPEN_QUESTIONS planned gap; responsive-design.md planned). No horizontal scrolling at each defined width. | NFR-005.1 |
| NFR-006 | Zero TS/lint errors | Type check and lint report zero errors at each future merge gate. | NFR-006.1 |
| NFR-007 | Reconciliation tolerances | Each reconciliation declares tolerance by unit and precision; undeclared tolerance fails. The 0.5 value used in the evidence run is not an approved tolerance. | NFR-007.1 |
| NFR-008 | A4-landscape exports | Each PDF page is A4 landscape (842 × 595 pt) with attribution, active filters and "Page X of Y". | NFR-008.1 |
| NFR-009 | Performance method | No threshold is stated or enforced until metrics, device and network profiles and per-route payload sizes are documented and approved. | NFR-009.1 |
| NFR-010 | Docker image (future) | Dockerfile uses at least two stages and runs as a non-root user; verifiable only when Docker is available (RISK-009). | NFR-010.1 |
| NFR-011 | Cloudflare Workers deployment (future) | A smoke test passes on the deployed URL once Workers compatibility and hosting access are verified (RISK-012). | NFR-011.1 |
| NFR-012 | Workbook immutability | Both workbook SHA-256 values match the recorded values before and after each generation run; a mismatch fails the run. | NFR-012.1, AC-007 |
| NFR-013 | No secrets | A secret scan finds no credentials, tokens or keys; environment files are excluded from version control. | NFR-013.1 |
| NFR-014 | English first | All UI, export and documentation text is English; no Hindi content or language switcher in scope (DEC-002). | NFR-014.1 |
| NFR-015 | Traceability | Every FR and NFR maps to at least one task and one verification criterion; a check fails on any gap. | NFR-015.1, AC-005 |
| NFR-016 | Honest status | Every feature is labelled Planned or Implemented; "Implemented" requires a recorded passing verification. | NFR-016.1 |

**NFR-015 current scope:** Task-register mapping and its automated check were
retired with the task-tracking folder. Requirement-to-acceptance-criterion
traceability remains documented here.

## 8. Open items affecting these requirements

OQ-001 comparison selection limit (FR-017). OQ-002 boundary source, licence and vintage (FR-015). OQ-003 official codes (DEC-009). OQ-004 map library (FR-015). OQ-005 PDF spike criteria (FR-018). OQ-006 public redistribution rights (NFR-013 context; hosting). OQ-007 meaning of Other/unspecified rows (FR-007). OQ-008 meaning of Tab-45a and Tab-45c formula results (out of UI scope until resolved). OQ-009 "Akanshi-1" PGI label (FR-012). OQ-010 unit scale for flagged bindings (FR-007, FR-014). OQ-013 authoritative equity-attachment revision, evidence and release clearance.

The full risk, issue and question registers are consolidated under [Open gates](#open-gates) below.

## Implementation status and verification

### Current implementation

Finance is available separately at `/finance`, linked above UDISE+ in the sidebar.
It covers the financial tables and derived values from all 11 PAB sheets and `Equity_PAB_Linkage`
in the hash-verified 23 December workbook: both years' overviews, component
and sub-component tables, equity activities, spill-over/progress, key issues,
75 district allocation rows with rank workings, and all 16 linkage chains.
Major component and total details for both reporting periods are available from
the comparison's View buttons rather than the financial report picker.
The comparison also opens the sub-components report in a separate dialog,
without implying a mapping to individual major components. Its 2025-26
table shows only approved total, expenditure total and unspent; omitted
fields remain in the publication. Its 2026-27 table shows only the source's
Proposed total and Recommended total; omitted fields remain in the publication.
Rows whose displayed total fields are all numeric zero are highlighted red in
both tables; unavailable values are not treated as zero.
The sub-components dialog omits redundant explanatory copy and hides source
annexure page references from its section headings; the source data remains
unchanged in the publication.
The detail dialog presents Recommended, Proposed, Approved, Expenditure and
Utilisation Percentage in separate cards, grouping recurring, non-recurring and
total figures by source report. Standalone measures remain separate with
omissions identified; table column headers are available to screen readers.
The page provides source-bound summaries and compact period/report navigation, preserves
raw markers, cached formulas, formats and conflicting totals,
and labels quantities separately from currency. All narrative recommendations
remain workbook-author analysis, not new government approvals.
The separate introductory caveat panel is removed at the owner's request.
Worksheet names, source row/column addresses and formula text are not displayed;
embedded references use readable report labels. Their original provenance
remains in the underlying publication, while financial figures and tables remain.
The UI uses a compact navy header and five paired metric cards retaining all
twelve original summary figures and their periods/bases. Expenditure and
utilisation share one card. All five cards occupy one row from 1200px,
with three, two and one columns at narrower breakpoints. The hero background
uses a panel-qualified selector so the shared panel fill cannot hide its text.
The PAB reporting period appears in a pill and the separate unit subtitle is
removed; amounts and table headings retain units. Source notes appear as
yellow warning pills, except redundant standalone printed-crore notes where
the corresponding amounts are already shown in lakh. Discrepancy/reconciliation notes use red
warning-triangle alerts. The 2025-26 scheme-total and spill-over discrepancies
are called out near the top of the page; the 2026-27 key-issues report has red
issue styling. Fresh non-recurring, fresh recurring and total fresh amounts
are grouped, with spill-over and the approved total including spill-over shown
separately. Printed-total and check-only fields are hidden from the display;
all source values, notes, formulas and diagnostics remain unchanged in the
publication. Section headings and supplementary numeric rows remain visible.
Report navigation stays beside the cards on wide screens and wraps on smaller
screens. The in-page quick links are removed. Snapshot cards explain their
budget terms in tinted headers and show separate period/date-pill figures with
their source qualifiers and centered View more buttons; the explorer labels period
and report selection as two steps. Each snapshot card opens its relevant overview section
in a dialog with separate 2025-26 and 2026-27 controls; the Budget overview
entry is therefore omitted from the report explorer. Period changes retain a
matching report where available. Comparison cards appear above the report
explorer; major-component cards group matching recurring, non-recurring and total figures, and
supplementary cards preserve
source descriptions and denominators. Fresh and recommended comparison cards
use different tints and contextual icons, with a separate, unit-labeled
sub-card for each year. Recommended-component cards show source-reported
changes when their comparison bases match; missing or mismatched values are
explicit. The standalone recommended-component Total card is omitted from the
comparison; totals remain available in the education-level view and source
reports. Equity activity records are not duplicated in the comparison section.
One section above the explorer contains Equity activity, Progress on earlier
works and red Key issues and directions cards opening source-labeled tables in
dialogs. Key issues has a 2026-27 button only. The
2025-26 progress-card button opens the distinctly labeled spill-over and
surrender report, whose basis differs from the 2026-27 progress report.
Info dialogs retain notes and supplementary figures where available, and these reports are
omitted from the explorer. Long tables initially show 12 records and allow
the remaining rows to be shown. Other long lists have a
mixed-state-aware expand/collapse switch. District rank workings remain
separate and expandable.
Search,
row/column counts and the repeated explanatory paragraphs are removed.
The workbook provenance and source/definition accordions are also removed at
the owner's request; original source metadata remains in the publication
and project documentation, not the page.
This owner-requested secondary-source display does not close primary PAB
reconciliation, redistribution or manual UI acceptance gates. Existing UDISE+
Finance reports are unchanged. See [source contract](./Data/source-files.md#pab-finance-publication).

The application is implemented locally with partial data acceptance: the
default route sends unauthenticated visitors to sign in and authenticated
visitors to the UDISE+ dashboard at `/udise-plus`. District-wise Gaps is at
`/district-wise-gaps` and District Ranking is at `/district-ranking`;
`/indicator-wise` redirects to District Ranking and `/equity-planning`
redirects to District-wise Gaps. Dashboard dialogs serve factsheets for the 75 canonical
districts, with inline district topic reports; separate district routes are
removed. The standalone
Comparison route and navigation link are removed. The UDISE+ dashboard retains
state Inclusion and Finance reports; the separate Data Sources section is removed.
The UDISE+ district selector uses the shared Base UI Select, and observed
school-count districts use a uniform map fill with a matching legend. No-data
hatching and district values in accessible labels and focus/hover text remain;
lint, type checking, formatting, the focused district-dialog suite, publication
integrity verification and the production build passed. Three of 80 pipeline
data tests remain blocked by absent source workbooks; owner manual UI review
remains open.

Dashboard routes now require a verified Supabase session. Existing users sign
in with email and password through a responsive navy-themed page; successful
sign-in goes to `/district-wise-gaps` even when another protected page was
requested. The equity-planning introduction, theme carousel and exclusion
note appear in a navy panel beside the sign-in card (below it on narrow
screens); the
district-frequency map is the first visible section after login.
Supabase authentication requests use a 10-second network timeout; failures
are reported instead of granting access. A reload link appears if sign-in
remains pending. Hosted authentication latency and availability remain
unverified.
An automated browser check with a local authentication fixture confirms the
dashboard uses the available content width after client-side sign-in and at
400, 768, 1440 and 1920 CSS-pixel viewport widths. Owner manual review remains
open.
For this change, 26 focused tests, lint, type checking, formatting and the
publication-verified production build passed. Three of 80 data tests and the
source-verified build require the absent original workbooks.
For the sign-in wait and District Ranking changes, 31 focused tests, lint,
type checking, formatting and a publication-verified production build passed.
An isolated browser fixture checked the redirect, filters, factsheet dialog and
table scrolling at desktop and compact widths. Source verification and owner
manual review remain open.
The admin shell uses shadcn/ui: a navy sidebar (collapsible to icons from
1024px, a drawer below), a sticky header with the Menu button, page title and
account menu, and the disclaimer footer on every page. Manual sign-out
requires confirmation; inactivity sign-out occurs after one hour without
pointer, keyboard, touch or scrolling activity. Page changes, sign-in and
sign-out show centered loading feedback.
The dashboard dialog and navigation changes passed focused tests, lint,
type checking, formatting and the publication-verified build. Three source
pipeline tests and the source-gated build remain blocked by missing original
workbooks; owner visual, keyboard and responsive review remains open.
The sign-in introduction places a non-interactive illustrative district map
above the heading, with source-labelled pills.
The compact form is headed "Sign in"; the shared header and dark footer extend
wider than the content, and the footer retains the disclaimer and links.
The login panel fills the available main content area with compact vertical
spacing and stacks on narrow screens. There is no public registration UI or role-based
access. Sign-in, sign-out, route gating and refresh passed local mock-service
tests; the configured real Supabase project and hosted operation remain
unverified. Authentication does not restrict access to data committed in the
repository.

District-wise Gaps provides a district-frequency map and supporting evidence;
District Ranking provides the indicator selector and district list. Numeric
values receive consecutive worse-first ranks beyond 15, with alphabetical
tie-breaking; missing values remain unranked. These are derived from cached
secondary-source values; primary reconciliation remains open and the requested
spreadsheet remains deferred. The frequency map counts each district's membership in the 120
source Bottom 10 lists; its tooltip labels the count `vulnerable out of 120
indicators`. Its legend shows bands of 0–12, 13–25 and 26+ memberships, with
26+ red. Both equity maps share three colors; the indicator map retains
direction-aware relative bands rather than these membership thresholds.
The map legend is followed by a scrollable dialog listing all 120 indicators
with their source, UP value and source-specific direction. Its
parameter-coloured cards show sources in their headings, with individual
source labels retained for mixed-source groups. Until a district is
selected, a notice prompts selection in place of its evidence. Selecting a district
displays the parameter groups in which the source lists name it and the
matching Bottom 10 indicators with district values and corresponding UP
references, without source-rank labels. Each parameter group presents its
indicators as centered, equal-height cards in three columns on wide screens
and one column on narrow screens. Full indicator titles wrap without
truncation; the labelled district value sits beside UP and India pills, with
consistent spacing between each label and its value, and a centered
source-direction pill and up/down arrow below. The View all 120 indicators
dialog uses five columns on wide screens and also keeps full titles, an inline
UP value and a direction arrow. District factsheet cards retain their
responsive grid, with complete titles, an inline UP-value pill and the same
source-direction arrow. Selected-district parameter rows start collapsed; a
keyboard-operable header toggle left-aligns the parameter and right-aligns
the indicator count and source(s), followed by a downward chevron inside a
red-bordered circle. Activating it reveals or hides that parameter's card
cell.
The selected-district evidence panel has a themed header with its membership count
out of 120; at wide widths it starts alongside the map toolbar and uses half
the available space beyond the map canvas to widen the card. It grows with its
content up to the map-height limit, then scrolls beneath a sticky heading. A
solid, tapered arrow matches the selected district's map colour and border and connects its box to
the top of the visible evidence area without moving as the table scrolls.
A pill near the arrow shows the selected district's count; its duplicate map
tooltip is suppressed while selected. On narrow
screens the panel stacks below the map, the arrow points down, and the table
retains a capped scroll area. The all-district parameter membership breakdown
has been removed. The district-frequency map and priority pills precede the
district explorer; the 15 priority names appear at the bottom of the
frequency-map layout, where selecting one shows its source-listed evidence.
Aspirational districts have visible flags; priority-pill frequency counts are
omitted.
This remains a secondary-source planning summary, not a new observation feed.
These changes do not alter source observations or resolve data acceptance.

The map-selection change passed 10 focused Node tests, lint, typecheck,
formatting and the publication-verified production build. Initial browser checks
confirmed click and keyboard selection. The current evidence shows matched
values and sources without source-rank labels; browser checks confirmed that
the count matches displayed indicators, the heading and border are themed, and
the table scrolls within the map-height panel at wide widths. At 320px the
evidence stacks below the map, the table scrolls within its cap and the page
has no horizontal overflow. Owner manual visual, responsive, keyboard and
accessibility review remains open.

The district-discovery map legend sits beside its red italic selection notice.
The frequency-map legend sits above its map without a separate selection prompt.
The frequency-map heading omits the former indicator/source context line, and
selected-district evidence omits its separate rank/unit context note. The
priority summary follows the district-frequency map. Selected-district groups use
tinted indicator cards and the matching hero-pill parameter icons, show
district membership counts over total indicators in each display category and list one source per
parameter without the derived suffix or repeated per-indicator references;
source-rank labels are omitted. A wider, red-bordered evidence panel shows
the selected district's bold name, factsheet-dialog button, "Most vulnerable"
subtitle and overall membership count out of 120. At wide widths it starts
beside the map toolbar, grows to the map-height limit and then scrolls table
content beneath a sticky heading. On narrower screens it stacks below the map
with a capped scroll area. Every indicator shows its source-specific direction in a
red-bordered "Worse when" pill. Page and evidence-table scrollbars use warm
colours. Lint, typecheck, formatting, 20 focused Node tests and the
publication-verified production build passed. Automated browser checks covered
1440px and 320px layouts, keyboard selection, counts and mixed-source
references. The source-verified build and three data tests remain blocked
by missing original workbooks. Owner manual UI acceptance and source
regeneration remain open.

The category-count refinement passed 17 focused equity tests, lint, type
checking, formatting and a publication-verified production build. Three source
data tests remain blocked by missing workbooks; manual UI acceptance remains open.

The latest evidence-presentation refinements use red priority pills and a
light-red heading, thicker borders on the two Home cards, and a wider evidence
panel. The selected district appears in bold beside a pulsing "Open Factsheet"
button that opens a dialog; its subtitle and count share a row, values are
inline, and each parameter group shows one source label without a derived
suffix or numbered per-indicator references.
Lint, typecheck, formatting, 10 focused map/equity tests, and the
publication-verified production build passed. Browser checks at 1440px and
320px confirmed the layout, removed prompts, link destination, inline values,
red styling and reduced-motion behavior. A broader test run also exposed one
unrelated stale assertion expecting source ranks from the evidence helper;
the helper's current type does not include ranks. Owner manual UI acceptance
remains open.

Selected-district cards use three columns on wide screens and one on narrow
screens. Full headings wrap without ellipses; labelled district, UP and India
values share a wrapping row, with the source-direction arrow pill below and reduced
vertical spacing. The dialog displays five cards per row on wide screens;
district factsheets keep their responsive card grid. Lint, typecheck,
formatting and the publication-verified production build passed. Browser
checks confirmed full titles, inline UP values and direction arrows across
the evidence panel, 120-indicator dialog and factsheets at desktop and phone
widths. Owner manual UI acceptance remains open.

The factsheet action now opens the existing dialog instead of navigating to a
district page. The evidence panel begins beside the map toolbar, the map is
shifted below the toolbar, and the panel's table scrolling remains enabled.
Each parameter source is displayed once without the "(derived)" suffix.
Every indicator shows its source-specific "Worse when" direction in a
red-bordered pill beside the value.
The factsheet action aligns right within the evidence heading; bold parameter
headers display source labels in green pills inline. Both Home maps use larger,
high-contrast SVG district labels with improved multi-line spacing.

The selected-indicator map uses a direction-aware relative-value legend; the
frequency map labels its red end `More frequent`. Other indicator maps show an
appropriate numeric or categorical legend.
The footer places the Official portal and Licences action in one paragraph;
Licences opens both boundary notices in a dialog. The `/licences` route remains
available for direct access.
The direction-aware maps, fitted matrix and Home factsheet dialog passed lint,
typecheck, formatting, 20 focused Node tests and a publication-verified
production build. Automated browser checks covered both source directions,
matching map/table shades, modal scrolling and focus, reduced motion and
matrix widths from 320 to 1920 CSS pixels. Owner manual acceptance and source
regeneration remain open.
Home no longer renders the separate reported-district-indicator explorer.
Lint, typecheck, source formatting, 16 focused equity/map tests and the
publication-verified production build passed after its removal. Prerendered
Home output confirms the explorer is absent and the district overview,
district-frequency map and matrix remain. The data suite ran 77 tests with three
errors caused by the absent original workbooks; source regeneration and
owner manual UI acceptance remain open.

Home places a labeled, linked 75-district map in the indicator panel immediately
after its introduction. The selected indicator determines direction-aware
three direction-aware light-yellow, orange and red value bands shared with the
district table inside the map card;
missing values are hatched. The UP reference appears in the table heading.
Source-flagged aspirational districts have blue flags centered above their names,
legend keys and
hover/focus identification on both Home maps. Home has no district selector;
the map links open factsheets in a scrollable dialog capped at 1120px wide with a fixed close control;
direct district routes remain available. The compact ranking appears in reserved space at
the map canvas's upper right; on narrow screens it stacks below the map.
The red italic notice above the map gives selection guidance; its blink
respects reduced motion. The boundary caveat remains accessible in the legend,
while source, unit and ranking qualifications remain with the source pill.
The three-band and flag update passed lint, typecheck, formatting, 17 focused
equity/map tests and the publication-verified production build. Prerendered
output confirms the flag positions, both legends and removal of the visible
boundary label. Owner manual UI review and source regeneration remain open.
The legend and matrix follow-up passed lint, typecheck, formatting, 18 focused
equity/map tests and the publication-verified production build. Prerendered
matrix checks covered all districts, matching column accents and source flags.
The matrix uses the map's three colours across the observed range of
named-parameter counts, without column-colour overlays on its body. Both Home
maps share light district outlines and matching hover/focus outlines. These
counts are not severity scores.
Lint, typecheck, formatting, 19 focused equity tests and the
publication-verified production build passed. Prerendered output checks
confirmed all 75 focus-map districts and count bands for all 75 matrix rows.
The data suite still reports three errors because the original workbooks are
absent. Owner manual UI review and source regeneration remain open.
Both Home maps place district names on the map and show an on-map hover/focus
tooltip. The frequency map shows list counts out of 120; the linked indicator
map shows the selected indicator's formatted value and unit, with its source
direction and secondary-data qualifications.
Automated browser checks
covered all 75 labels and links, hover and keyboard focus, percentage,
percentage-point, ratio and missing values, and local scrolling at 320px.
Owner manual visual and accessibility acceptance remains open.
Each district factsheet uses the Home light-orange theme, beginning with
its large district name, individual map outline, aspirational status and
source school-count subdetails. The status pill sits opposite the hero label.
All 13 equity parameters and 120 non-ST indicators appear as cards, each
retaining the district value and source, `Worse when` and UP-value pills.
Indicator codes remain internal identifiers and are omitted from visible
headings and selector labels. Parameter links use the same icon-led pills as
the Home hero. Ratios, percentage points and percentages remain distinct. The
complete 9,000-cell district matrix is a read-only, hash-verified extraction
from the secondary equity workbook, not new primary numeric reconciliation.
The factsheet dialog renders selected district content on the dashboard
without an iframe or separate district route. Existing published topic reports and CSV exports
remain below the equity cards. Manual UI acceptance remains owner-led.
The combined discovery and indicator panel passed lint, typecheck, source
formatting, 15 focused district/equity/map regressions and the
publication-verified 83-route build. Browser checks exercised the default
indicator, a higher-is-worse indicator and a six-missing-district indicator;
they confirmed 75 linked districts, 15 table rows, missing-data hatching,
the side-by-side layout at 1024px and local map scrolling at 320px.
These checks do not replace owner manual UI acceptance or source regeneration.
The district switcher is an inline, immediately navigating dropdown above
the hero, without a submit button. Indicator cards use a compact 2/4/6-column
mobile/tablet/desktop grid (640px and 1200px breakpoints), smaller responsive
text and green source, blue UP-reference and red direction pills. Home and
factsheets share orange-yellow gradients and matching parameter accents
across hero pills, district anchors/cards and Home map headers. The shared
site header/footer have rounded glass styling with opaque fallbacks. The
profile source note omits the technical table name without removing provenance.
This presentation follow-up passed lint, typecheck, source formatting, 13 Node
data/comparison/map-label regressions and the publication-verified 84-route
production build. A static CSS check confirmed 2/4/6 columns at 320, 639, 640,
768, 1199, 1200 and 1440px. No browser/UI testing was performed; manual review
and existing source/release gates remain open.
Verification for this change: lint, typecheck, source formatting, 11 focused
Python extraction/integrity tests, 13 Node data/comparison/map-label tests and
the publication-verified 84-route production build passed. A fresh equity
extraction `--check` matched all 9,000 district values with the source hash
unchanged. No UI testing was performed at the owner's request. The original
core workbooks remain absent; primary source regeneration was not performed.

The owner has not completed manual visual, responsive, keyboard or accessibility review. Data-semantic, source-conflict, map-boundary, PDF, redistribution-rights and hosting gates remain open; see [Open gates](#open-gates). No public deployment or official-boundary certification is claimed.

The former implementation plan (removed) prioritized district
education gaps and allows past funding evidence only when it documents a
verified gap in targeting, spending or delivery. Recommendations, proposed
actions and 2027–28 targets are excluded. The light-orange Home redesign is
implemented locally. An evidence-only Funding gaps section remains gated.
The Home introduction presents 15 icon-led display pills, while the analysis
retains 13 source parameters and 120 indicators, excluding the eight
limited-coverage ST indicators.
Learning, Learning Gen Loc Mgmt, Learning Social, Transition, Dropout Retention,
Gender, SC, Muslim Minority, CWSN, Infrastructure, Digital, Teachers and
Access ECCE Poverty remain the source-frequency parameter headings in the
analysis, rather than the hero pill labels. The R14 source group is split for
display into Access (A1-A3), ECCE (A4-A6) and Poverty Indicators (A7, a
source-labelled poverty proxy). These display categories do not alter source
IDs. The section sidebar/mobile tabs and District priorities heading are removed. The
selected-district evidence table shows the labelled district value alongside
UP and India benchmark pills for each matching indicator.
The All 120 indicators dialog uses the same pills regardless of district
selection, with an India flag and explicit unavailable state for unmatched
benchmarks.
The district factsheet and its dialog retain the district's own value, with UP
and flag-marked INDIA pills inline after it; the same 61 matched national
benchmarks and 59 explicit unavailable states apply.
The Parameter/Indicator panel reads
all 120 non-ST lists from the hash-verified 23 Dec `Bottom10_Lists` snapshot.
District Ranking and District-wise Gaps use its corrected Access ratios,
shares without internet, and Bottom 10 memberships. Its map
shades reported district values and its right-hand table ranks up to 15
districts using the source direction; equal values sort by district name.
Missing values are excluded from ranking. These are computed rankings of
cached secondary-source values, not newly reconciled primary observations.
The benchmark-pill follow-up passed 12 focused Node tests, lint, typecheck,
source formatting and the publication-verified 159-page production build.
Earlier automated browser checks found 120 UP pills, 120 India pills and 120
flags in the dialog, both without a selected district and with Agra selected.
Owner manual UI acceptance remains open.
The district-value restoration passed 13 focused Node tests, lint, typecheck,
formatting and the publication-verified production build. Browser checks
confirmed source-matched district values after selecting Bahraich and Sitapur,
and no district values in the 120-indicator dialog. Source regeneration and
owner manual UI acceptance remain open.
The table includes district values from the exact code column of each referenced
ranking sheet; its heading shows the UP reference checked against both sheets. Source/period
pills retain unit inference in their tooltip, without the former visible
unit suffix. Percentages, percentage-point gaps and ratios remain distinct
in the values. The source and yellow `Worse when` caution pills sit inline,
wrapping on narrow screens within the indicator header. Main, indicator,
priority and frequency-map headings have edge-to-edge peach fills. The
selected-indicator map and district table share three direction-aware
light-yellow, orange and red bands, with red at the worse end of the source
direction, not a composite severity score. The repeated Direction column is
removed; the caution pill retains source direction. Home selectors use
rounded, warm-themed Base UI Select popups and preserve independent selections.
The hero shows all 15 display-group pills in two continuously moving
horizontal rows. The rows move in opposite directions; reduced-motion mode
disables the animation and preserves manual horizontal scrolling. The factsheet parameter
links remain static.
The hero's short exclusion note is red, italic and bottom-right aligned.
All district names remain labelled and linked to factsheets. On the
selected-indicator map, the visible legend marks the red, worse end as `Poor`;
on the frequency map, it says `More frequent` and labels the fixed membership
ranges. The indicator legend omits numeric endpoints; both show the no-data
key only when needed.
The 15 priority district names appear as clickable pills at the bottom of the
frequency-map layout. Aspirational districts have blue flags; priority-pill
frequency counts and separate priority cards are omitted. The separate reported-district-indicator
explorer is removed from Home. The
75-district list describes memberships in source parameters and their
display-only subgroups, not the 120-indicator frequency. Its search bar is
removed.
Interpretation notes appear beside the relevant
evidence, without a standalone About the data section or links to it.
The former section navigation and its Go to Top control are not mounted.
The uncommitted analytics, district PGI and UDISE+ finance
history additions were rolled back without changing the existing committed
experience. The owner explicitly requested local display of fetched,
same-measure India values on 2026-12-22. The heading now uses 61 source-matched
entries; other attachment-derived additions and public release remain gated
on evidence and permission under OQ-013 and OQ-006.

The district-frequency map shows each of the 75 districts' counts across the
120 source Bottom 10 lists, with a `More frequent` red end and hover/focus
count out of 120. Home parameter labels match the hero pills; original keys
remain intact.
The 120-row source-list
view is separate from the [numerically reconciled subset](./Data/equity-coverage.md);
matching cached values/rank order does not independently verify every
underlying numeric claim.

Home does not yet implement full attachment coverage, per-parameter frequency
contributions, primary numeric reconciliation of the remaining indicators, or
the reporting-gap/history journey. Its heading now displays fetched India
values for 47 PARAKH entries (Assessment 2024, including repeated measures)
and 14 UDISE+ transition/dropout entries (2025-26). Every matched entry's UP
references and all 75 district values reconcile to the source workbooks.
The other 59 indicators explicitly show India as unavailable rather than a
substitute measure. Cells, subtraction order and inferred units remain in
provenance. This is the owner's requested local inspection, not a general
India comparison or public-release permission; redistribution rights remain
open under OQ-006. Home no longer shows PAB funding summaries or
proposed implementation actions. Apart from district benchmark pills, supporting
routes (including the existing UDISE+ Finance reports), source observations
and export contracts are unchanged.

Card/matrix refresh verification (2026-12-17): lint, typecheck, seven
extraction tests, six comparison regressions, four map-label tests and the
publication-verified 84-route production build passed. Label tests exercise
all 120 lists and 13 parameter unions. The browser matrix checksum matches
all 975 source-derived membership cells (481 ticks); 75 original breakdown
rows remain. Automated checks verified keyboard row toggling, single selection,
clear-on-page-scroll, rounded popup styling, header edges, two-map/four-hero
wide-screen columns, unclipped parameter labels and no page overflow at
320, 768 or 1440 px. Owner manual UI acceptance remains open.

Earlier parameter refresh verification (2026-12-17): lint, typecheck, seven
extraction tests, six comparison regressions and the publication-verified
84-route production build passed. A fresh source `--check` confirms all 120
lists, values and 13 parameter assignments, with the workbook SHA-256 unchanged.
All 975 district/parameter memberships matched `Vulnerability_Frequency`.
Browser checks exercised all 120 choices with ten rows, highlights and labels;
confirmed 13 hero/map cards, all 75 breakdown rows, removed map selection/name
callout/search, heading and priority fills, inline pills, themed dropdown
colours and no page overflow at 320, 768 and 1440 px. Manual UI acceptance and
source/release gates remain open.

Earlier bottom-ten selector verification (2026-12-17): lint, typecheck, seven
focused extraction/contract tests, six existing equity comparison tests and
the publication-verified 84-route production build passed. A fresh source
`--check` matched all 120 lists and their cached district/UP values with the
workbook hash unchanged. Automated
browser checks exercised all 120 indicator choices, confirming exactly ten
matching map highlights/table rows and ten unclipped, non-overlapping labels.
Explicit percentage, negative percentage-point and ratio examples matched
the snapshot, including the source/period and both arrow directions.
Checks confirmed hero-note placement/styles, the two 9/6 priority groups,
red-on-white count pills, and the requested hint/legend removals.
Hover, persistent click/Enter/Space names, keyboard focus with a parked pointer,
and reduced motion passed. No page overflow occurred at 320, 768 or 1440 px;
the table sits to the map's right on the wide layout.
Formatting and patch whitespace checks passed.
Owner manual UI acceptance remains
open. The engineering results below describe earlier iterations, not a new
acceptance claim for removed interactions.

First-slice engineering verification: lint, typecheck, formatting, five new
comparison tests and four publication tests pass. The publication-verified
production build generates 84 routes and verifies 124,755 observations across
104 partitions. Production smoke checks pass on seven routes. Automated
browser checks cover shared selection, named/unnamed districts, all 19
indicators, categorical PGI, district search, native anchor history and
no-script static content. Width/Go to Top checks pass at 320, 768, 1280 and
1440 px with reduced motion. The root loading boundary was scoped to the
supporting routes so it no longer hides static Home behind a JavaScript-only
streaming reveal. Owner acceptance remains open. Of 70 data tests, 67 pass
and three remain blocked by missing original workbooks.

Home redesign verification: lint, typecheck, formatting, ten focused
regressions and the publication-verified 84-route production build passed.
The built Home HTML contains three valid section links, 38 indicator choices
and nine focus maps without collapsed or unverified funding sections. The
22 matched measures, including L1 Grade 3 Language, were checked against all
75 district values and their UP references. No browser UI testing was run for
the redesign; owner acceptance remains open.

Home orientation and selection follow-up: lint, touched-file formatting and
the publication-verified 84-route build passed. Prerendered Home HTML confirms
the nine theme-name cards, the 120-indicator context, two section links and
nine read-only focus maps. Manual UI review remains with the owner.

Home table and theme refresh: lint, touched-file formatting and the
publication-verified 84-route build passed. Automated browser checks covered
75 unique districts in two read-only tables, search, the UP reference, PGI's
unavailable reference, and the 320px layout. The source-verified build remains
blocked by the absent original workbooks. Owner UI review remains open.

### Task tracking

At the owner's request, the entire `tasks/` directory was removed, including
the canonical register, generated master view, renderer and tests. Task IDs and
task-area labels in earlier records are historical only. The task-mapping
portions of AC-005, AC-006 and NFR-015 are retired; the project's current
requirements and verification guidance remain in this PRD.

### Source availability

The owner removed the original state and district workbooks from this workspace. Source-verified data generation and `npm run build:source` require the original, hash-matching inputs to be restored. The revised equity-analysis workbook is verified separately against its [documented hash](./Data/source-files.md#additional-equity-analysis-source). The previously supplied Word recommendation note did not match its recorded hash. The platform-independent `npm run build` verifies the committed publication payload but does not prove source reproducibility, source rights or a successful hosted deployment. Cloudflare Workers integration is configured with OpenNext and private compressed data modules; hosted operation and live free-plan CPU/memory capacity remain unverified.

### Verification policy

The owner handles manual UI review. Use `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run data:test`, and the relevant pipeline integrity checks. The source-verified local `npm run build:source` also requires the original workbooks and staging data; do not treat the default publication-only `npm run build` as source validation. Preserve pipeline source-integrity checks. Engineering checks do not imply visual, accessibility, semantic-data, or release acceptance.

The hosting cleanup's default `npm run build` and all four deployment integrity
regressions passed. These checks do not verify Cloudflare Workers compatibility
or a hosted deployment.

The subsequent OpenNext Worker build and Wrangler no-upload check passed.
All 76 focused Node regressions passed, including seven local Worker HTTP
checks covering form-action sign-in, session protection, rendered dashboards,
CSV export, private data paths, authentication outages and static assets.
Lint, type checking and touched-file formatting passed; full formatting still
reports the pre-existing unrelated stylesheet warning. Worker and static asset
sizes fit documented free limits, but hosted startup, CPU and memory acceptance
remain open. Dependency installation reports npm advisories, not resolved by
these checks.

The pre-publication gates were rerun: lint, type checking and the standard
production build passed. Full formatting retains the unrelated stylesheet
warning; the Python suite ran 84 tests, with 81 passing and three errors caused
only by the absent original UDISE+ workbooks.

The first GitHub-connected Cloudflare Next.js build passed, but its deployment
failed because OpenNext's compiled configuration had not been built. The
Cloudflare Build command is now documented as `npm run build:cloudflare`, with
`npx wrangler deploy` unchanged; Wrangler's custom build was removed because
OpenNext delegation happens first. The corrected Worker build, adapter
deployment preflight, all 13 deployment/Worker regressions, lint, type checking
and touched-code formatting passed locally. The dashboard setting must be
updated and deployment retried; hosted success remains unverified.

The Finance navigation and budget explanation update passed 18 focused Node
tests, three contrast tests, targeted lint and formatting, type checking and
the publication-only production build. The local browser redirected to
sign-in; owner visual review remains open.

For Finance (2026-12-24), the full 12-sheet publication exactly reproduces
the hash-verified workbook. Financial values, notes, totals and working columns
remain in the publication; display-only cleanup hides technical coordinates,
worksheet names and printed/check diagnostics without changing that source.
All 26 focused Node
tests and four Finance extraction tests passed, as did lint, type checking,
formatting of changed source files, publication integrity and the production
build. The full pipeline suite passes 81 of 84 tests; the same three tests
require missing original UDISE+ workbooks. Repository-wide formatting flags
the unchanged equity-planning stylesheet; it was not modified for Finance.
Owner manual UI review and independent primary PAB reconciliation remain open.
The finance report clarity refresh adds contextual icons, education-level
tints, full-width inline notices, and source-field groupings for both overview
periods without changing the publication. Finance rendering regressions,
contrast tests, lint, type checking, publication verification and the
publication-only production build passed. Owner manual UI review remains open.
The comparison and component-card refresh passed sixteen Finance regressions,
three contrast tests, lint, type checking, changed-file formatting, publication
verification and a publication-only production build. The local browser
redirected to sign-in; owner manual UI review remains open.
The comparison card refinement passed the same focused Finance, contrast,
lint, type-checking, formatting, publication and production-build checks;
owner visual review remains open.
The subsequent notice cleanup passed seventeen Finance regressions, lint,
type checking, changed-file formatting, publication verification and a
publication-only production build. Owner UI review remains open.
The source-reported component change pills passed eighteen Finance regressions
and three contrast tests. Lint and build are deferred during the owner's UI
iteration; manual UI review remains open.
The Finance presentation cleanup separately passed all six Finance regressions,
lint, type checking, changed-source formatting, publication integrity and a
production build; figures remain visible without technical worksheet labels
or cell/column addresses.
The subsequent layout refresh also passed six Finance regressions covering
all report groups and retained financial values, seven focused
extraction/contrast tests, lint, type checking, changed-source formatting,
publication integrity and a production build. Search and repeated guidance
are removed; owner manual UI review remains open.
The paired-snapshot/report refinement and removal of the provenance/source
accordions passed eight Finance regressions, three contrast tests, lint,
type checking, changed-source formatting, publication integrity and a
production build. All twelve summary values remain represented, and the
district allocation table retains its rank workings in an expandable table.
The subsequent hero-visibility and five-card-row fix passed nine Finance
regressions (including the panel cascade, responsive column counts and all
twelve retained snapshot values), three contrast tests, lint, type checking,
changed-source formatting, publication integrity and the production build.
Owner manual visual and responsive acceptance remains open.
The navigation/pill/note cleanup passed eleven Finance/navigation regressions,
three contrast tests, lint, type checking, changed-source formatting,
publication integrity and the production build. The regressions verify the
requested menu order and header pill, removal of standalone commentary boxes,
and retention of table values, derived figures and missing markers. The
publication is unchanged; owner manual UI review remains open.
The Finance comparison refresh adds side-by-side fresh approvals by education
level and recommended component totals, plus an expandable year-labelled equity
activity list. It does not calculate new year-on-year changes or combine
spill-over reports with different bases. Twelve Finance Node tests and four
Finance extraction tests passed, as did focused lint, type checking, formatting,
publication integrity and the production build. Owner manual UI review remains
open.
The Finance report-card refresh replaces horizontally scrolling worksheet
tables with responsive cards, preserving labeled values, raw-value tooltips,
totals and separate district-ranking details. Long record lists use expandable
cards with previews. Twelve Finance Node tests and three color-contrast tests
passed, along with focused lint, type checking, formatting, publication
integrity and the production build. Owner manual UI review remains open.
The Finance alert and amount-group refinement adds red discrepancy notices,
yellow note pills, red key-issue cards, and separate fresh/spill-over/approved
total groups. Printed-total and check-only diagnostics remain in the source
publication but are omitted from the page. Twelve Finance Node tests, four
Finance extraction tests and all 57 color-contrast pairs passed. Lint,
typechecking, changed-file formatting, publication verification and the
publication-only production build passed. `npm run data:test` reports 81 of 84
tests passing; its three failures require the absent original UDISE+ workbooks.
Repository-wide formatting still flags only the unchanged Equity Planning CSS.
Owner manual UI review and independent primary PAB reconciliation remain open.

For the revised equity snapshot, the read-only source check, district equity
integration tests, lint, type checking, formatting and publication-only build
passed. Three data tests could not run successfully because the original UDISE+
workbooks are absent: registry header paths, indicator units and Tab-1 partitions.


## Acceptance criteria

**Current scope override:** Standalone Indicators category routes, Comparison
and their navigation links are retired. Earlier analytics-page and comparison
criteria and overlays below are historical; retained district factsheet reports
and Equity Planning remain subject to their own acceptance gates.

Status key: **Verified** = checked with recorded evidence. **Partially verified** = some checks are recorded; others remain. **Planned** = acceptance has not been verified. **Retired** = no longer applicable under the current owner-approved scope. A partial application exists; Planned does not imply absence of code. The latest full local execution and stopping requirements are in [current status and verification policy](PRD.md#implementation-status-and-verification).

**DEC-042 overlay:** No shared breadcrumbs or Back controls remain on any page.
Analytics has Category immediately before Indicators, with the current topic selected,
and no topic-tab row or data-source header paragraph. Shared downloads retain CSV
without a PDF action or disabled-PDF notice. Analytics awaits both URL promises
inside Suspense rather than disabling instant-navigation validation. Owner manual
UI review remains required; removing PDF controls does not accept FR-018.

**DEC-046 overlay:** School Profile orders filters as Report Type, conditional
Select District, Category, Indicators and Report Year. The district selector is
present only for District reports. Other analytics topics retain the DEC-028
order. Owner manual UI review remains required.

**DEC-047 overlay:** Select controls and supported native picker popovers use
the dashboard palette and themed scrollbars while preserving native selection
and keyboard behavior. Unsupported browsers retain platform select controls.
Owner visual and keyboard review remains required.

**DEC-048 overlay:** No page or factsheet header renders an eyebrow paragraph,
including analytics loading fallbacks. Page titles and substantive header
content remain. Owner visual review remains required.

**DEC-049 overlay:** Comparison omits the portal-source and explanatory
paragraphs, places CSV controls beside the period pill, and centers the
empty/blocked notice. Export provenance and comparison behavior remain
unchanged. Owner visual review remains required.

**DEC-050 overlay:** Comparison always includes the UP reference without a
checkbox, places Report Year after Indicators, and preserves both when district
selections are submitted. Results remain gated on selecting at least one
district. Owner visual review remains required.

**DEC-051 overlay:** Inclusion report cards render two columns at widths of
57rem and above, one column below that breakpoint, and no Inclusion XLSX
action. Finance layout follows DEC-052; current XLSX availability follows
DEC-053. Owner visual review remains required.

**DEC-052 overlay:** Finance cards render three columns at widths of 80rem and
above, two columns from 57rem, and one column below. DEC-053 removes its XLSX
action. Owner visual review remains required.

**DEC-053 overlay:** Neither Inclusion nor Finance exposes a Download XLSX
action. Report cards and source observations remain unchanged. Owner visual
review remains required.

**DEC-054 overlay:** Finance omits the CMS report cards for Tables 10a and 10b;
other Finance cards and the published observations remain. Owner visual review
remains required.

**DEC-055 overlay:** The Equity Planning district-values table has a responsive
maximum height of `min(40rem, 75vh)`, remains internally scrollable, and keeps
its sticky header. Owner visual review remains required.

**DEC-056 overlay:** Equity Planning omits the Table 27 gender parity in
enrolment card from Inclusion. Published observations and other routes remain
unchanged. Owner visual review remains required.

**DEC-057 overlay:** Finance keeps its existing responsive first-row card grid.
Additional CMS cards are a keyboard-scrollable horizontal row with one card
visible at a time. Their content remains unchanged. Owner visual review remains
required.

**DEC-058 overlay:** The eight PAB allocation and execution signal cards follow
the evidence introduction in one horizontal, keyboard-scrollable row. Their
labels and values remain unchanged. Owner visual review remains required.

**DEC-059 overlay:** This supersedes DEC-058's horizontal layout. The eight PAB
signals use a responsive grid with six cards per row at widths of 80rem and
above, three from 57rem, two from 40rem, and one below. The final two cards wrap
to a second row on wide screens; horizontal scrolling is absent. Owner visual
review remains required.

Every criterion below uses the same ID as the requirement it verifies, with a sub-number (for example FR-004.1 verifies FR-004). Requirements are in the [PRD](./PRD.md). Evidence is in [PROJECT_DISCOVERY](./Data/PROJECT_DISCOVERY.md). Current progress is in [PROJECT_STATUS](./PRD.md#implementation-status-and-verification).

**DEC-026 scope override:** Older component/browser/unit-test methods below are historical acceptance proposals, not active test tasks. Application test runners, UI-testing documents and historical UI/preparation outputs have been removed at the owner's request. The owner performs manual UI review; engineering checks are lint, types, formatting, build and source/task integrity. Source/definition buttons, technical Home sections, on-screen availability/coverage/omission disclosures and the overview table are intentionally removed. Export omission reasons and metadata remain. Historical criteria involving retired files are not current deliverable requirements.

**DEC-027 presentation override:** No Home breadcrumbs, preview badge or introduction. Compact source/year pills sit beneath the hero heading; non-Home pages have Back-to-Home and pill navigation. Controls use theme fills/white text; card units appear inline without repeated Number/source/inferred-unit notes. Charts have no gridlines or repeated subtitles; bars have palette colours and numeric labels. Home district discovery uses only the full-width map's 75 keyboard-focusable factsheet links, without dropdowns/legend/value list/count/explanatory paragraph. Footer licence notices and canonical boundary documentation remain. Embedded state highlights use one/two/three/six columns at base/480/768/1200 px, without standalone school-level/PGI summaries; district content, published topic tables and complete exports remain. These changes supersede conflicting map search/legend/list, card-disclosure and embedded-summary presentation criteria below. Manual UI acceptance and inherited source/map/export/release gates remain open.

**Current verification overlay:** The tables below retain the original criterion-level baseline where a full criterion has not been re-audited. Phase One acceptance is complete as recorded in [ChangeLog](./ChangeLog.md); task-tracking criteria are retired as described above. The new local dashboard's route, filter, download, data, keyboard and automated accessibility evidence is in [current status and verification policy](PRD.md#implementation-status-and-verification). Do not interpret that scoped evidence as full acceptance of map, source semantics, manual accessibility, exhaustive factsheet content or all original visualization requirements.

**DEC-028 follow-up overlay:** Four desktop factsheet highlights replace six; period pills share heading/icon rows. Three-column topic cards open complete tables in labelled Base UI dialogs with used-source pills. Source pills show State/District/both availability, with UDISE+ first. Breadcrumb context is one arrow pill. Numeric chart Y-axis labels are hidden and category/bar labels bold. Analytics separate Category, State/District geographic Report Type, source-specific Report Year and District-only Select District. All breakdowns/dimensions appear in tables and three-column charts; non-count units sit with values and only District reports have a final Open Factsheet Actions column. Location sorting remains compact; location cells are plain text. PDF/CSV are the only download actions, without the old analytics heading panel. Internal dictionary metadata remains, but dictionary downloads are retired. These overrides do not certify rendered/keyboard/manual UI behavior or close inherited source/map/export gates.

**DEC-030 follow-up overlay:** Map heading/year, factsheet summary cards, topic value counts and All available indicators heading are absent. Tables retain values, inline units, estimate qualifiers and raw missing markers without repeated source/status/cell/unit-status notes. Chart-grid titles omit UP and X-axis labels are hidden; management names and blue/green fills match the owner direction. Each chart card has icon-only PNG copy after its year; images include complete chart content, title/year, disclaimer/attribution but no copy control/feedback. Clipboard/rendering failures are visible and logged. Nonempty Data notes open from an information icon immediately before PDF; no empty notes icon or standalone notes panel. Engineering checks do not certify owner manual clipboard, keyboard or rendered UI acceptance.

### 1. Phase One acceptance criteria (AC-001..AC-007)

**DEC-032 follow-up overlay:** Home statistics have exactly three responsive cards and no Indicator topics card; the first chart heading reads All Schools in Uttar Pradesh. All chart-copy icons are black/unfilled/borderless and dialog closes white on red. The three attached standalone district summary/reference panels are absent while their observations remain in dialogs/CSV. Shared management tables have blue All Schools and green State Government Schools fills. Comparison opens Table, uses the same paired source count/percentage tables and all source-year breakdowns, retains four-district/UP compatibility rules and blocks duplicate/excess/invalid-period selections. PDF controls are disabled everywhere with a visible design-pending explanation and no PDF generation handler; valid CSV downloads remain enabled. Engineering/server-rendered assertions do not establish owner visual/keyboard/responsive acceptance or PDF acceptance.

**DEC-031 follow-up overlay:** Indicator pages and topic dialogs share management-split hierarchical tables without a Categories column. Source-matching percentages render beside counts in parentheses; percentage-only measures, raw markers, periods, estimates and all other source categories remain. Missing management splits are explicit, not fabricated. Source/year/topic-action pills have black outlines; every indicator page has a data-source portal link beneath its heading. Home has the exact requested heading and no eyebrow. Both relocated Memory Bank workbooks must retain their original SHA-256 values, and pipeline checks must resolve the new paths. Owner manual UI acceptance remains separate from engineering validation.

**DEC-029 follow-up overlay:** Highlight cards have no Explore indicator buttons; topic dialogs remain. Analytics opens Table by default. Indicators has one choice per supported sheet without workbook suffixes; Report Type resolves eligible sources while preserving explicit valid source links. Table/Chart and PDF/CSV share a wrapping row, with only the active tab filled. Hierarchical breakdown columns share parent headers, retain distinct dimension/estimate rows and always show source/status/cell/unit details. No Categories column, source checkbox or rounding caption remains. Screen/PDF chart groups preserve source, unit, type, period and dimensions; CSV retains all raw observations. Engineering/static-output checks are not owner manual UI acceptance.

| ID | Criterion | How it is verified | Status |
|---|---|---|---|
| AC-001 | Manifest: all 110 planned outputs exist with meaningful content. | Script that lists the planned files from [current status and verification policy](PRD.md#implementation-status-and-verification) section 5 and checks each exists and is non-empty. Not yet run; the manifest is not complete. | Planned |
| AC-002 | CSV catalogues parse; IDs are unique and non-empty. | Parse each catalogue in `Data\` with a CSV reader and check the ID column. Recorded: `table-inventory.csv` has 104 rows with unique IDs; `coverage-matrix.csv` has 104 rows with unique `coverage_id` values; `indicator-registry.csv` has 3,847 unique binding keys. Repeatable parser check for all four files is planned. | Partially verified |
| AC-003 | All 106 worksheets and 104 data tables are classified. | Compare the worksheet list of both workbooks with the inventory. Recorded: 104 data tables (57 WB-IN, 47 WB-UP) are in `table-inventory.csv`. The worksheet-to-classification comparison (including the 2 Table Index sheets) is not yet automated. | Partially verified |
| AC-004 | All 75 canonical districts are accounted for; 6 aliases are explicit; UP aggregate rows are not counted as districts. | Check `district-aliases.csv`: 81 rows = 75 canonical + 6 aliases. Recorded. Check that Tab-10 UP and India rows (1 UP, 1 India) are excluded from district counts is planned. | Partially verified |
| AC-005 | Every FR and NFR maps to at least one task and one verification criterion. | Retired with the task-tracking workflow; requirement-to-acceptance-criterion traceability remains in this PRD. | Retired |
| AC-006 | Dependencies are valid: no missing target, self-edge or cycle. | Retired with the task-tracking workflow. | Retired |
| AC-007 | Source workbook SHA-256 is unchanged after documentation generation. | Compare SHA-256 with the recorded values: WB-IN `7E96D51E…095780F`, WB-UP `BE88959F…206722`. Recorded as matching at the start of Phase One. The end-of-phase check is still to run. | Partially verified |

### 2. Functional requirement criteria

| ID | Criterion | How it is verified | Status |
|---|---|---|---|
| FR-001.1 | Home KPIs and charts come only from generated JSON. A KPI without a registry binding is not rendered. | Unit test on the home data loader; a fixture KPI with no binding must not render. Build check that no literal values appear in the home component. | Planned |
| FR-001.2 | Each home KPI shows its indicator ID, source family and period. | Component test on the rendered KPI label; checks the three fields are present for every KPI. | Planned |
| FR-002.1 | Top navigation has Home and Comparison only; Home's first section links to ten analytics categories. Overview, district filters/map/list and State factsheet render continuously in that order, with no section-switching buttons. Individual district factsheets remain reachable. | Owner manual review against PRD section 4 and DEC-025; no automated UI testing in Phase Three. Lint/build do not verify this criterion. | Planned |
| FR-003.1 | State factsheet shows UP overview, supported categories, source period per category, coverage summary and PDF control; unsupported categories appear only in the omissions summary. | Component test driven by the coverage matrix fixture; manual review. | Planned |
| FR-004.1 | Exactly 75 district routes, one per canonical ID in the alias table. | Route generation test: count = 75 and IDs match `district-aliases.csv` canonical rows. | Planned |
| FR-004.2 | An unknown district slug shows a not-found state and no other district's data. | Route test with an invalid slug; checks not-found state and absence of any district's values. | Planned |
| FR-005.1 | District factsheet shows only KPIs marked supported at district grain; UP comparison uses the same period and definition; history only where supported; omissions summary and PDF control present. | Test against the coverage matrix for a sample of districts; checks no unsupported KPI is rendered. | Planned |
| FR-006.1 | No generated JSON, CSV, PDF or screen contains a school name, school code or per-school row. | Build-time scan of all generated outputs for school-level fields; fails on any match. | Planned |
| FR-007.1 | Each infrastructure and digital-facility value shows its registry binding and management grouping; missing cells are not derived; "Other/unspecified" rows keep source labels. | Data test on sampled bindings; check that a blank source cell produces no value. | Planned |
| FR-008.1 | Tab-13 and Tab-14 render as separate series with their own definitions; the Tab-13 pre-primary exclusion note is displayed; the two are never merged by title. | Test that the two table IDs produce separate series; check the note text appears. | Planned |
| FR-009.1 | Enrolment comes from Tab-15 where the registry supports it; Lalitpur's absent "Other schools" block renders as no-data and creates no zero rows. | Data test: Lalitpur has no "Other schools" rows in JSON; UI test shows no-data. | Planned |
| FR-010.1 | GER, age-specific enrolment rate and GPI are shown at UP state grain only (Tab-25, 26, 27); GER above 100 is displayed as reported. | Data test on the grain flags; test that a value of 100+ is not capped. | Planned |
| FR-011.1 | Progression at district grain only where Tab-28 to Tab-31 support it; retention (Tab-32 to Tab-34) is UP state grain only and listed as omitted at district grain. | Coverage-matrix driven test across district routes; check omission entries. | Planned |
| FR-012.1 | PGI shows category grade labels for 2022-23 to 2025-26; no numeric score, rank, average or grade-order sort. | Data test that PGI JSON has no numeric value field; UI test on sort controls. | Planned |
| FR-013.1 | Every PARAKH value is labelled "Assessment 2024"; no PARAKH value appears under a 2025-26 label. | Build-time check on the PARAKH period label; fails on any 2025-26 label for Tab-41 to 45. | Planned |
| FR-013.2 | Six spelling variants map to canonical IDs through reviewed aliases (DEC-010). | Check that the six alias pairs in `district-aliases.csv` match the PRD and the workbook names; each resolves to one canonical ID. Mapping text was verified in the evidence run; the automated check is planned. | Partially verified |
| FR-014.1 | Tab-37 is a percent series (2005-06 to 2025-26) with RE/BE qualifiers kept; Tab-38 to 40 history (2014-15 to 2022-23) keeps qualifiers; Tab-40a is labelled as a single 2022-23 WB-IN state-level table and is not shown until unit/denominator verification; CMS survey 2025 is labelled state-level and WB-IN only. | Data test on period range, unit and qualifier fields; check Tab-40a period/grain and CMS label. | Planned |
| FR-015.1 | The map renders one polygon per canonical ID after the boundary asset is verified; hover, click and search select the same district. | Blocked until a boundary asset exists (RISK-001, OQ-002). Test on the selection state once it does. | Planned |
| FR-015.2 | Keyboard focus and selection work on the map; a legend and a no-data style and legend entry exist. | Keyboard end-to-end test; manual review of the legend. | Planned |
| FR-016.1 | Filters list only registry- and coverage-supported combinations; invalid URL parameters show a visible message and a documented fallback. | Test with valid and invalid URL parameters; checks the visible message and that no silent correction occurs. | Planned |
| FR-017.1 | Comparison allows up to four districts plus optional UP reference; differing units, periods or definitions are blocked with a reason; no India or other-state entity. | Test compatible/mismatched definitions, duplicate/invalid IDs, maximum and excess selections, responsive retention and URL reload. Limit approved under OQ-001/DEC-021. | Planned |
| FR-018.1 | One activation downloads a .pdf for state, district and comparison outputs; no print dialog is invoked. | Spike test (OQ-005) and end-to-end download test; check that `window.print` is not called. | Planned |
| FR-019.1 | CSV is UTF-8 with source, period, status and indicator-ID columns. | Unit test on the CSV writer header and encoding. | Planned |
| FR-019.2 | Text cells starting with =, +, @, tab or CR are neutralised; numeric values, including legitimate negatives, are written unchanged. | Unit test with formula-like strings and negative numbers in the writer. | Planned |
| FR-020.1 | Home shows source/year pills; documentation/exports preserve definitions, limitations and transformations. Disclaimer/attribution remain in the footer and exports. No removed-section anchors remain (DEC-026). | Reference checks and owner manual review; Methodology remains a legacy redirect only. | Planned |
| FR-021.1 | Withheld data stays excluded with explicit reasons in metadata/export summaries; on-screen omission disclosures are absent (DEC-026). | Source/publication integrity checks and owner export review. No fabricated zero/fallback values. | Planned |
| FR-022.1 | A missing district observation displays as no-data and is never replaced by a state value, zero, estimate or another year. | Data test on a missing cell (for example Lalitpur Tab-15); UI test for no-data text. | Planned |
| FR-023.1 | Each indicator shows its own period; there is no global 2025-26 filter; PARAKH, CAMS, CMS, finance and PGI periods are never relabelled or combined. | Test that the period field is set per indicator; grep-style build check for a global period filter. | Planned |
| FR-024.1 | The Python/openpyxl pipeline reads both workbooks read-only, checks SHA-256 before and after, and writes static JSON with the registry and source bindings. | Pipeline run test that checks SHA-256 before and after (AC-007); code review of read-only open mode. | Planned |
| FR-024.2 | Repeated runs on unchanged inputs produce identical JSON bytes. | Run the pipeline twice and compare SHA-256 of each output. | Planned |
| FR-025.1 | Show/hide, filter options, history display and district availability are derived from the coverage matrix; a test fails if a section appears for an unsupported coverage row. | Coverage-driven test over all 104 coverage rows. | Planned |

### 3. Non-functional requirement criteria

| ID | Criterion | How it is verified | Status |
|---|---|---|---|
| NFR-001.1 | Automated accessibility scan reports no serious or critical violations per page; manual audit results are recorded. | Automated scan per route (for example axe) plus a recorded manual audit. Target is WCAG 2.2 AA until audited. | Planned |
| NFR-002.1 | Every interactive element is keyboard reachable and operable; a visible focus indicator appears in every state. | Keyboard-only end-to-end test; visual check of focus styles. | Planned |
| NFR-003.1 | With reduced-motion preference set, non-essential motion is removed or reduced. | Browser test with reduced-motion emulation. | Planned |
| NFR-004.1 | Each grade, status, map class and comparison result has a text, label or pattern in addition to colour. | Component test that each class has a text label; manual review. | Planned |
| NFR-005.1 | Layouts have no horizontal scrolling at each defined test width. Test widths are not yet defined (see [PRD](./PRD.md) section 7 and the planned responsive-design doc). | Cannot run until widths are approved. No OQ ID in the shared contract covers test widths; a new OQ item is needed (see [PRD](./PRD.md) section 8). | Planned |
| NFR-006.1 | Type check and lint report zero errors at each future merge gate. | Run the type checker and linter in CI. Current limited app lint and production build passed; full-route and CI coverage remain planned. | Partially verified |
| NFR-007.1 | Each reconciliation declares its tolerance by unit and precision; undeclared tolerance fails. The 0.5 value used in the evidence run is not an approved tolerance. | Reconciliation script that fails when no tolerance is declared; review of the declared tolerances. | Planned |
| NFR-008.1 | Each PDF page is A4 landscape (842 × 595 pt) with attribution, active filters and "Page X of Y". | PDF inspection test on page size and footer text once the PDF spike passes (OQ-005). | Planned |
| NFR-009.1 | No performance threshold is stated or enforced until metrics, device and network profiles and per-route payload sizes are documented and approved. | Document review; confirm that no threshold exists in the build config. | Planned |
| NFR-010.1 | Dockerfile uses at least two stages and runs as a non-root user. | Static Dockerfile review now; container build and run test when Docker is available (RISK-009). | Planned |
| NFR-011.1 | A smoke test passes on the deployed URL once hosting access is verified. | Smoke test in the deployment pipeline (RISK-012). | Planned |
| NFR-012.1 | Both workbook SHA-256 values match the recorded values before and after each generation run; a mismatch fails the run. | Pipeline check (see AC-007). Start-of-phase check matched the recorded values. | Partially verified |
| NFR-013.1 | A secret scan finds no credentials, tokens or keys; environment files are excluded from version control. | Secret-scanning step in CI (proposed) and a `.gitignore` check. Not yet configured. | Planned |
| NFR-014.1 | All UI, export and documentation text is English; no language switcher exists. | Text review and grep-style check for Hindi strings in the UI and exports. | Planned |
| NFR-015.1 | Every FR and NFR maps to at least one task and one verification criterion; a check fails on any gap. | Retired with the task-tracking workflow. Requirement-to-acceptance-criterion mapping remains documented in the PRD. | Retired |
| NFR-016.1 | Every feature is labelled Planned or Implemented; "Implemented" requires a recorded passing verification. | Review of current status documents against verification records. The limited Tab-1 app and pipeline are distinguished from planned or blocked features. | Partially verified |

### 4. Gaps in these criteria

- NFR-005 test widths are not defined; no pass/fail criterion can be set yet (see [PRD](./PRD.md) section 7). No contract OQ ID covers this gap.
- District-sum additivity is not established (RISK-008). No acceptance criterion can pass until a study is designed.
- The reconciliation tolerance has no approved value (NFR-007).
- Verification of unit scales for flagged bindings depends on OQ-010 and RISK-007.

## Open gates

The following registers retain the existing risk, issue and question records. Their historic evidence and status are preserved; resolve or update an item only when its acceptance evidence is verified.

**Authentication gate:** The owner must verify real-project email/password
sign-in and decide Supabase sign-up policy and account provisioning. All
authenticated project users currently have the same access; hosted session
handling and production abuse controls remain unverified. Repository access
still grants access to committed generated data.

**UI theme gate:** The navy theme, shadcn/ui admin shell, login page and
text-on-shade colours are unreviewed until the owner checks them at phone,
tablet and desktop widths.

**Map test gate:** Three tests in `pipeline/test_district_equity.mjs` expect
three map colour bands while the code uses five.

**Page-speed gate:** Server loaders are memoised per process and the login page no
longer parses the 1.1 MB equity JSON. No before/after measurement has been taken,
and `getUser()` in the proxy still makes one Supabase call per request.

### Risk and issue register

This register lists the 15 contract risks (RISK-001 to RISK-015), then the issues found during Phase One verification that have no contract ID.

**Rating note.** Impact and likelihood ratings are the documentation author's assessment, not measured values. They are given so that owners can prioritise. Evidence for each risk is cited from verified catalogue or workbook facts.

**Owner values:** `AI Agent`, `Developer`, `External` (plan §8).

**Task area** is a historical classification from the retired task register.

Related: [OPEN_QUESTIONS](./PRD.md#open-gates), [DECISIONS](./ChangeLog.md#decision-register-consolidated), [INDICATOR_INVENTORY](./Data/INDICATOR_INVENTORY.md), [DATA_COVERAGE_MATRIX](./Data/DATA_COVERAGE_MATRIX.md).

---

#### RISK-001: District boundary candidate not yet fully verified

- **Description:** DEC-024 approves the unchanged NFHS candidate for illustrative local use with both notices, unknown administrative vintage/original CRS and the name-only Faizabad/Ayodhya crosswalk explicitly disclosed. This is not official-boundary certification or permission for public deployment.
- **Evidence:** [boundary-source.md](./Data/boundary-source.md) and [boundary-readiness.json](../data/reports/boundary-readiness.json) record 75 valid geometries, 79 structurally valid rings, zero positive-area overlaps, 74 exact joins plus one proposed name-only crosswalk, and the unresolved 2022 upstream/2021 derivative notice discrepancy. CRS provenance and administrative vintage are not certified.
- **Impact:** High for official-boundary/public-release acceptance; the illustrative local map is enabled.
- **Likelihood:** High (the gap is present now).
- **Mitigation:** Retain hash-bound diagnostics, 75 unique joins and approval gates. DEC-027 removes map-card explanatory text; canonical boundary documentation and approval records retain the limitations, with unchanged public licence notices linked in the footer. Preserve unresolved CRS/vintage/public-rights gates and owner manual acceptance; do not mark original map tasks Done based on local approval.
- **Owner:** AI Agent (evidence gathering and validation); External only for an unresolved permission.
- **Task area:** MAP.

#### RISK-002: One-click PDF prototype demonstrated; broader fidelity acceptance incomplete

- **Description:** The lazy browser-side `@react-pdf/renderer` prototype downloads actual state, district and four-district comparison reports. Full chart-image fidelity and exhaustive content/overlap verification remain incomplete.
- **Evidence:** [current status and verification policy](PRD.md#implementation-status-and-verification) records real download size/time/pages, A4 dimensions, repeated headers/page numbers and page-bound text checks. Reports currently use source tables, not chart screenshots.
- **Impact:** High (FR-018 and NFR-008 depend on it).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Retain OQ-005 and complete remaining spike criteria before full export acceptance. Failures are visibly logged/announced; CSV remains independent. A print-dialog fallback is excluded.
- **Owner:** Developer.
- **Task area:** EXPORT.

#### RISK-003: PARAKH assessment year 2024 differs from 2025-26 core period

- **Description:** The PARAKH (Rashtriya Sarvekshan) tables describe assessment year 2024. The core UDISE+ tables describe 2025-26. Mixing them in one view creates a false comparison.
- **Evidence:** The registry has 486 PARAKH bindings with reference period "Assessment 2024 (not 2025-26; 2026 technical report is a publication date)". The inventory has 13 PARAKH tables (WB-IN 8, WB-UP 5).
- **Impact:** High (FR-013, FR-023).
- **Likelihood:** High (the difference is inherent to the source).
- **Mitigation:** Each PARAKH indicator keeps its own period label. No silent relabelling (DEC-018). Cross-period comparison is blocked.
- **Owner:** AI Agent.
- **Task area:** PARAKH, FILTER.

#### RISK-004: Lalitpur Tab-15 lacks "Other schools" block

- **Description:** Lalitpur's Tab-15 has fewer rows than the comparable Agra table and no "Other schools" management block. A district-level value for that block is therefore not present.
- **Evidence:** Tab-15 has 50 rows for Lalitpur against 60 for Agra. The "Other schools" block is absent (direct inspection).
- **Impact:** Medium (affects one district's management breakdown).
- **Likelihood:** High (present in the source).
- **Mitigation:** Do not generate zero rows. Show the Lalitpur value as no data with an omission note (FR-022, DEC-012).
- **Owner:** AI Agent.
- **Task area:** DIST, SCHOOL.

#### RISK-005: Tab-10 district-titled sheet contains India/state/UT rows

- **Description:** Tab-10 is titled as a district table but its body contains India, state and UT rows. Treating it as district data would be wrong.
- **Evidence:** Coverage record: `No: body is India/state/UT rows`. The geographic grain is "India/state/UT rows (not district data)" with 27 such rows.
- **Impact:** High (a false district series would appear if used).
- **Likelihood:** High (present in the source).
- **Mitigation:** Tab-10 is excluded from district support. Its UP row is only a candidate UP-level reference and must pass binding, period, unit and semantic verification before use.
- **Owner:** AI Agent.
- **Task area:** DATA, DIST, COMP.

#### RISK-006: Duplicate header paths require explicit source context

- **Description:** Duplicate paths previously affected 96 source bindings. The current registry resolves all of them using explicit subheader and adjacent-year context.
- **Evidence:** The [indicator registry](./Data/indicator-registry.csv) has 3,847 unique binding keys and no unresolved duplicate-header statuses. The source-guarded parser adds row-3 categories for Tab-46/47 and year/estimate headers for Tab-39/40.
- **Impact:** Medium if a future change loses this context and collapses distinct measures.
- **Likelihood:** Low (assessed; current regression tests exercise both layouts).
- **Mitigation:** Keep the source-backed header extraction and unique-path validation; block any repeated path that lacks explicit source context (plan §10).
- **Owner:** Developer.
- **Task area:** DATA.

#### RISK-007: Unit scale and source mapping errors can misstate data

- **Description:** A wrong unit, scale or source binding can misstate values. The audit verified outcomes for all 293 original unit flags, but 72 Tab-4–6 percentage mappings have a header/value conflict and two Tab-40a percentage denominators remain unresolved.
- **Evidence:** The [unit validation report](../data/reports/indicator-unit-validation.json) records 27 corrected count bindings, 38 verified percentages, 228 verified currency bindings, 72 header/value mismatches, 24 WB-IN/WB-UP aggregate conflicts and two unresolved denominators. No original "verify" unit flag remains.
- **Impact:** High (a wrong scale misstates values).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Keep the 72 conflicting mappings, 24 aggregate mismatches and two unresolved denominators blocked; publish only source-verified bindings. Keep source and display precision separate. OQ-010 is resolved for the original unit-scale question.
- **Owner:** AI Agent.
- **Task area:** DATA, FIN.

#### RISK-008: District-sum additivity is verified only for a narrow subset

- **Description:** The earlier audit verified 72 Tab-4–6 WB-UP digital-infrastructure count columns; the dashboard publisher additionally verifies ten Tab-1 count bindings. No general additivity claim is established for other tables or units.
- **Evidence:** [Publication evidence](../data/reports/dashboard-publication.json) records ten exact Tab-1 additive checks and 28 categorical PGI distribution checks. The earlier 72-column result remains in the unit audit. Separately, 24 WB-IN UP values differ from WB-UP and remain blocked.
- **Impact:** High (affects any UP-from-district aggregation or reconciliation claim).
- **Likelihood:** High (the gap is present now).
- **Mitigation:** Do not generalize the 72-column result. Extend reconciliation only to columns with a verified additive basis and stated tolerance per unit and precision (NFR-007); retain conflicting WB-IN aggregates as blocked.
- **Owner:** AI Agent.
- **Task area:** DATA, TEST.

#### RISK-009: Docker unavailable in the current environment

- **Description:** Docker is not available on PATH, so the container image cannot be built or tested here.
- **Evidence:** Environment check: Docker is not on PATH.
- **Impact:** Medium (NFR-010 cannot be verified now).
- **Likelihood:** High (present now).
- **Mitigation:** Document Docker commands as planned. Verify in an environment with Docker.
- **Owner:** Developer.
- **Task area:** DEPLOY.

#### RISK-010: Source redistribution and licence rights not verified

- **Description:** The rights to publish the supplied workbooks and any boundary files publicly are not verified.
- **Evidence:** No licence or permission document is in the project.
- **Impact:** High (public hosting may need permission or attribution).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Record a rights check (OQ-006). Do not infer a licence from public accessibility. Attribution text comes from the supplied brief.
- **Owner:** External.
- **Task area:** RELEASE, DEPLOY.

#### RISK-011: Root `python` alias fails on Windows

- **Description:** The `python` command resolves to a Windows Store alias and fails.
- **Evidence:** Verified in this environment. The working launcher is `py -3.11` (3.11.9, openpyxl 3.1.5).
- **Impact:** Low to medium (copy-pasted pipeline commands would fail).
- **Likelihood:** High (present now).
- **Mitigation:** Document `py -3.11` now. Add a portable venv-based setup later (plan §10).
- **Owner:** Developer.
- **Task area:** DATA, FOUND.

#### RISK-012: Hosting account/access not verified

- **Description:** Cloudflare account access and live free-plan startup, CPU and memory capacity are not verified. Production deployment cannot be claimed; OpenNext reports experimental Node.js proxy support and incomplete Cache Components support.
- **Evidence:** The first GitHub-connected Cloudflare Next.js build passed, but deployment failed before upload because the compiled OpenNext configuration was missing. The corrected Build command is `npm run build:cloudflare`; adapter deployment preflight and 13 deployment/Worker regressions pass locally. The bundle and static assets fit documented size limits. The dashboard setting and hosted retry, real-service authentication and live metrics remain unverified. npm installation also reports dependency advisories requiring review before public release.
- **Impact:** Medium (deployment tasks cannot be verified).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Preserve the local mock-authentication Worker checks, then verify a hosted deployment, real-service authentication and startup/CPU/memory metrics against the free plan. Never store credentials in documents or the repository (NFR-013).
- **Owner:** External.
- **Task area:** DEPLOY.

#### RISK-013: Formula cells in Tab-45a and Tab-45c

- **Description:** The formula cells in WB-IN Tab-45a and Tab-45c have cached values. A cached value is not proof that the formula is correct.
- **Evidence:** 27 formula cells in WB-IN: Tab-45a 14, Tab-45c 13. None in WB-UP. No error cells.
- **Impact:** Medium (the WB-IN UP state observations are eligible in principle, but these formula values are not publishable until resolved).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Do not use these values in the UI until their meaning is resolved. WB-IN UP rows are eligible under DEC-003 only after source-backed verification; OQ-008 remains open.
- **Owner:** AI Agent.
- **Task area:** DATA.

#### RISK-014: Mixed source families and reference periods risk false comparisons

- **Description:** Source families have different periods (2025-26; assessment 2024; survey 2025; finance 2014-15 to 2022-23; percentage series 2005-06 to 2025-26; PGI grades 2022-23 to 2025-26). Mixing them produces false comparisons.
- **Evidence:** Seven distinct `reference_period` values in the registry; the live period-validation report reconciles every binding to the inventory and coverage matrix (see [DATA_DICTIONARY](./DATA_DICTIONARY.md)).
- **Impact:** High (misleading analysis).
- **Likelihood:** High (inherent to the sources).
- **Mitigation:** Source-aware period selection (DEC-018). Comparison blocks incompatible units and periods (DEC-014).
- **Owner:** AI Agent.
- **Task area:** FILTER, COMP, ANALYTICS.

#### RISK-015: PGI grades are categorical; numeric ranking would misrepresent them

- **Description:** PGI grades are category labels. Ranking them numerically would invent an order that the data does not support.
- **Evidence:** 4 categorical bindings in WB-UP Tab-35 (`IND-T35-PGI-BY-YEAR-2022-23` through `2025-26`), with 75 grade cells and no numeric cells.
- **Impact:** Medium (misleading charts or rankings).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Show grades as categorical strings. No arbitrary numeric ranking. Comparison excludes PGI ranking (FR-012, DEC-014).
- **Owner:** AI Agent.
- **Task area:** PGI, COMP.

---

#### Issues without a contract ID

These were found during verification. They have no contract ID, so none has been invented. They are listed here for transparency and need an owner decision.

##### ISSUE-A: Alias table has duplicate `district_id` values

- **Description:** 81 alias rows share 75 unique `district_id` values. Six alias rows reuse their canonical district's ID.
- **Evidence:** [district-aliases.csv](./Data/district-aliases.csv).
- **Impact:** Medium (a naive join on `district_id` would double-count).
- **Mitigation:** Use the composite key `district_id` + `source_label`. Document it in the data dictionary (done).
- **Owner:** AI Agent. **Task area:** DATA.

##### ISSUE-B: Tab-37 percentage-series typing correction

- **Description:** All 42 Tab-37 bindings were previously typed `currency`, although the source identifies a government education expenditure percentage series.
- **Evidence:** The current registry types these 42 bindings as `percent`; ChangeLog Entry 7 records the source-title check and ID migration.
- **Impact:** High if the obsolete classification were retained.
- **Mitigation:** Source-driven regression coverage and idempotent migration checks pass; DATA-004.1 is Done. Other unit outcomes and explicit binding blocks are recorded under DATA-004.2.
- **Owner:** AI Agent. **Task area:** DATA, FIN.

##### ISSUE-C: WB-IN Tab-35 PGI-titled sheet with state-level count bindings

- **Description:** The WB-IN Tab-35 sheet is titled as a PGI sheet, has a "State/UT list" grain, and carries 28 `count` bindings with 481 numeric cells. The project contract does not describe this.
- **Evidence:** Registry rows for WB-IN Tab-35 (28 count bindings); inventory row for WB-IN Tab-35.
- **Impact:** Medium (state-level candidate data must not be mistaken for district data).
- **Mitigation:** Keep it inventoried and do not map it to districts. Its UP row is a state-level candidate only; binding, period, unit and semantics must be verified before UI use (DEC-003).
- **Owner:** AI Agent. **Task area:** DATA.

##### ISSUE-D: Tab-35 summary block not described by the contract

- **Description:** WB-UP Tab-35 contains a summary block at rows 79 to 84. The label "Akanshi-1" appears there (C84). The contract describes a "single occurrence" of Akanshi-1, but it also appears as a district grade cell (D15, Balrampur, 2022-23).
- **Evidence:** Direct inspection of the workbook (see [OPEN_QUESTIONS](./PRD.md#open-gates), OQ-009).
- **Impact:** Low to medium (affects PGI label handling).
- **Mitigation:** Record the nuance in OQ-009. Do not treat the summary label as a district.
- **Owner:** AI Agent. **Task area:** PGI.

##### ISSUE-E: Sheet title mismatches in the workbook index

- **Description:** Four WB-IN sheets have a title that does not match their index entry: Tab-10a, Tab-37, Tab-40a, Tab-44.
- **Evidence:** [table-inventory.csv](./Data/table-inventory.csv), `title_matches_index = No`.
- **Impact:** Low (classification relies on sheet content, not title).
- **Mitigation:** Classify by content and record the mismatch. Title disagreement does not exclude an otherwise eligible UP state row, but that row requires binding-level verification before UI use (DEC-003).
- **Owner:** AI Agent. **Task area:** DATA.

##### ISSUE-F: Tab-4–6 source binding and aggregate conflicts

- **Description:** In 72 Tab-4–6 proportion bindings, the numeric values match a different facility's available-count column than the source header identifies. In addition, 24 WB-IN UP aggregate values differ from the WB-UP UP aggregate for digital-projector/internet availability pairs.
- **Evidence:** The source-hash-guarded [unit validation report](../data/reports/indicator-unit-validation.json) records both mismatch sets and verifies that the WB-UP district sums match the WB-UP aggregate for 72 digital-infrastructure count columns.
- **Impact:** High (incorrectly relabelled values or substituted aggregates would be misleading).
- **Mitigation:** Keep all affected bindings blocked. Do not infer the intended header from matching values or replace WB-IN values with WB-UP values; resolve with authoritative source evidence.
- **Owner:** AI Agent. **Task area:** DATA.

### Open questions

This register tracks 13 questions: OQ-001 to OQ-010 from the Phase One contract, OQ-011 and OQ-012 from the data documentation pass, and OQ-013 for the equity attachments. OQ-001, OQ-010, OQ-011 and OQ-012 are resolved; OQ-005 has approved execution/pass criteria but an outstanding feasibility result. Other source/licence questions remain unresolved unless explicitly stated below.

**Resolution owner values:** `AI Agent`, `Developer`, `External` (plan §8). Where the question is a product decision, the owner is the Developer (project owner) unless an external party holds the answer.

Related: [RISKS_AND_ISSUES](./PRD.md#open-gates), [DECISIONS](./ChangeLog.md#decision-register-consolidated), [TRD](./TRD.md).

---

#### OQ-001: Multi-district comparison selection limit

- **Question:** What is the maximum number of districts a user may select in one comparison?
- **Why it matters:** The limit affects chart/table layout, export size and performance checks.
- **Blocked task area:** COMP (comparison UX and performance tests), EXPORT (comparison export).
- **Resolution owner:** Developer.
- **Resolution:** On 2026-12-03 the owner approved four selected districts plus optional UP reference, with selections retained on small screens (DEC-021).
- **Status:** Resolved product decision. COMP-002 implementation and tests remain outstanding.

#### OQ-002: Boundary source, licence and administrative vintage for district GeoJSON

- **Question:** Which source, licence and administrative vintage should the district boundaries use, and does it match the 75 canonical districts?
- **Why it matters:** The owner-selected NFHS candidate is staged with 75 features. Its upstream source revision and MIT licence are traced, but the NFHS notice prints a conflicting copyright year; file-specific vintage, CRS, topology and the Faizabad/Ayodhya crosswalk still need verification. Names alone are not boundary compatibility.
- **Blocked task area:** MAP (all map tasks), TEST (map join verification).
- **Resolution owner:** External (boundary source and licence), then Developer (vintage approval).
- **Status:** Open.

**Candidate evidence:** [boundary-source.md](./Data/boundary-source.md). Git history locates the upstream geometry and licence in the same 2022 commit; the optimized NFHS derivative's notice conflict and suitability remain open. The owner need not provide another file before evidence review proceeds.

**Engineering update:** [boundary-readiness.json](../data/reports/boundary-readiness.json) records valid geometry/rings and zero positive-area overlaps, with 74 exact joins and the name-only Faizabad/Ayodhya crosswalk. DEC-024 and [approval.json](../data/boundaries/approval.json) enable illustrative local SVG use with both notices and stated limitations. Source CRS, administrative vintage, official equivalence and public rights remain unresolved; local approval is not certification.

#### OQ-003: Availability of official LGD and UDISE district codes

- **Question:** Are official LGD or UDISE codes available for the 75 districts, and can they be reconciled with the internal `dist-<slug>` IDs?
- **Why it matters:** No official code is in the verified baseline. Code-based joins cannot be claimed until codes are confirmed (DEC-009).
- **Blocked task area:** DATA (any code-based join), MAP (boundary join by code).
- **Resolution owner:** External (official code source), with AI Agent reconciliation.
- **Status:** Open.

#### OQ-004: Map rendering library selection (ADR pending)

- **Question:** Which map rendering library should be used, given the boundary asset, server-side rendering and bundle size?
- **Why it matters:** DEC-024 approves native SVG for the fixed 75-feature illustrative local map. No new map dependency is needed; production payload measurement and original acceptance remain incomplete.
- **Blocked task area:** MAP (renderer and legend implementation), FOUND (dependency setup).
- **Resolution owner:** Developer (ADR).
- **Status:** Native SVG approved for illustrative local use by DEC-024; full runtime payload measurement and original map acceptance remain incomplete. No new map dependency.

#### OQ-005: PDF spike approval and pass criteria

- **Question:** Does the owner-approved PDF spike meet the measurable pass criteria in [current status and verification policy](PRD.md#implementation-status-and-verification)?
- **Why it matters:** The one-click PDF requirement (FR-018, NFR-008) depends on demonstrated feasibility (DEC-004, RISK-002). The owner approved execution and the plan's pass criteria on 2026-12-03 (DEC-021); approval is not a spike result.
- **Blocked task area:** EXPORT (all PDF tasks), RELEASE (report downloads).
- **Resolution owner:** AI Agent (execute and record measurements); Developer only for a necessary alternative approach.
- **Status:** Partially demonstrated. Direct state/district/four-district downloads, A4 landscape, repeated headers/page numbers and page bounds pass automated checks. See [current status and verification policy](PRD.md#implementation-status-and-verification). Full chart fidelity and exhaustive spike acceptance remain open; do not re-ask the already granted execution approval.

#### OQ-006: Public redistribution permission for supplied workbooks and boundaries

- **Question:** Is the project allowed to publish the supplied workbooks and any boundary files publicly, and what attribution is required?
- **Why it matters:** Public hosting may need permission or attribution. Accessibility of the file on the internet does not establish a licence (RISK-010, plan §10).
- **Blocked task area:** DEPLOY (public hosting), RELEASE (release notes and attribution).
- **Resolution owner:** External (data owner or rights holder), with Developer confirmation.
- **Status:** Open.

#### OQ-007: Semantics of "Other/unspecified" category rows

- **Question:** What do the rows labelled "Other" or "unspecified" in source tables represent, and should they be included in totals?
- **Why it matters:** Including or excluding them changes shares and totals. Without a definition, the UI cannot label them correctly. The plan requires that unknown interpretations create questions, not invented definitions (plan §9).
- **Blocked task area:** ANALYTICS (category breakdowns for the affected modules), DATA (totals and reconciliation).
- **Resolution owner:** External (source publication definitions), with AI Agent extraction of the rows.
- **Status:** Open.

#### OQ-008: Meaning and currency of Tab-45a and Tab-45c formula results

- **Question:** What do the formula results in WB-IN Tab-45a (14 formula cells) and Tab-45c (13 formula cells) mean, and in what currency or unit?
- **Why it matters:** Cached formula values are not proof of correctness (RISK-013). WB-IN UP state rows are eligible under DEC-003 only after the formula meaning and binding are verified.
- **Blocked task area:** DATA (provenance record only).
- **Resolution owner:** AI Agent (formula inspection), External if the publication definition is needed.
- **Status:** Open.

The local publisher withholds all 104 Tab-45a/45c bindings. Verified currency titles do not prove formula semantics. The separate 72 Tab-45 proficiency-distribution bindings are also omitted until their scale is certified. Official average-performance percentage evidence for Tabs 41-43 is recorded in [parakh-scale-evidence.json](../data/reports/parakh-scale-evidence.json); it does not close this question.

#### OQ-009: Meaning of the Akanshi-1 PGI grade label

- **Question:** What does the label "Akanshi-1" represent in the PGI table? The contract describes a single occurrence, but the workbook shows two.
- **Why it matters:** Two occurrences in different roles (a district grade cell at D15 for Balrampur, 2022-23, and a label in a summary block at C84, rows 79 to 84) could be mistaken for one. The label must not be treated as a district.
- **Blocked task area:** PGI (categorical mapping and labels).
- **Resolution owner:** AI Agent (verify cell roles), Developer (confirm the label's meaning).
- **Status:** Open.

The preview preserves the literal categorical label without an invented numeric rank or statewide grade. All 28 state grade-distribution/year counts reconcile against the 75 district histories where the source provides a numeric count; source blanks remain blank. This verifies cell roles and transcription, not the policy meaning of the grade.

#### OQ-010: Exact unit scale for currency and rate bindings flagged for verification

- **Question:** What is the exact unit scale for the currency and rate bindings originally flagged for verification?
- **Why it matters:** Wrong scale or unit misstates values (RISK-007). Tab-37's 42 bindings are typed as percent and verified against the source table title; the original flagged population also included bindings whose correct type was count.
- **Blocked task area:** None for the original unit-scale question; separate source mapping and denominator conflicts remain blocked under DATA-004.2.
- **Resolution:** The source-hash-guarded [unit validation report](../data/reports/indicator-unit-validation.json) audited all 293 original flags: 27 were corrected to counts, 38 percentage units were verified, and 228 currency units were verified against source titles, headers or values. Applicable denominators and percent scales were checked.
- **Status:** Resolved for unit and scale. The 72 Tab-4–6 header/value mapping conflicts, 24 WB-IN/WB-UP aggregate conflicts, and two Tab-40a percentage denominators remain explicitly blocked under DATA-004.2; they are not unverified currency scales.

#### OQ-011: Regression verification for the Tab-37 percentage correction

- **Question:** Is the source-driven Tab-37 percentage correction covered by sufficient regression checks to close its A2 task?
- **Why it matters:** A future migration must not reintroduce the previous currency classification or lose the corrected indicator IDs.
- **Blocked task area:** FIN (finance module), DATA (indicator registry).
- **Resolution owner:** AI Agent (verify source-driven tests).
- **Status:** Resolved. All 42 bindings type `percent` and carry the source-title verification status; `pipeline.test_indicator_id_migration` covers the source-driven correction and idempotent rerun. Other units are tracked under OQ-010.

#### OQ-012: Tab-40a period label

- **Question:** Which period does Tab-40a cover? Its sheet title says 2022-23, while the registry period range previously read 2014-15 to 2022-23.
- **Why it matters:** A wrong period would misplace the series in history views.
- **Blocked task area:** DATA (historical data), FIN (finance module).
- **Resolution owner:** AI Agent (verify against the sheet), External (if the header is ambiguous).
- **Resolution:** Read-only inspection confirmed the title and year-bearing table headers identify 2022-23. The source note's 2020-21 to 2022-23 publication range is not the table's observation period. The registry, inventory and coverage matrix now record 2022-23; coverage is single-period, with Budget Estimate retained in the relevant header paths.
- **Status:** Resolved on 2026-12-04. Unit-scale checks are complete; the two Tab-40a percentage denominators remain unresolved under DATA-004.2.

#### OQ-013: Equity attachment revision, evidence and release clearance

- **Question:** Which supplied equity-analysis workbook and AWP&B recommendation-note revisions are authoritative, and which of their claims have primary-source support and permission for the intended display?
- **Why it matters:** The workbook and note are not source-of-record UDISE+ observations. The supplied workbook matches its documented hash; the note does not. The note revision still needs confirmation, and PAB figures require primary-source checks.
- **Resolution owner:** Developer (confirm the authoritative note revision and intended use); AI Agent (verify claims against primary sources and record provenance); External (rights holder, if permission is needed).
- **Status:** Open. Do not add or revise attachment-derived claims until the authoritative revision, primary-source reconciliation and display/release clearance are recorded. Show no Funding gaps section unless at least one past gap is verified and cleared. Recommendations and targets remain out of scope.
- **Local Finance exception (2026-12-24):** The owner explicitly requested all
  PAB sheets and `Equity_PAB_Linkage` from the registered 23 December workbook.
  `/finance` presents the published figures and author recommendations as
  labelled secondary-source analysis. The source publication retains every
  cached value, formula and coordinate; printed-total and check-only diagnostics
  are omitted from the page, while source discrepancies are called out. It does
  not assert primary PAB verification, endorse targets or create government
  approvals. The source workbook remains unchanged and is not offered for
  download; primary-source reconciliation, public release and owner manual UI
  review remain open.
- **Local source-list exception (2026-12-17):** The owner explicitly requested
  all 120 non-ST `Bottom10_Lists` rows. The supplied original workbook matched
  its registered hash before/after extraction; source codes, indicator titles,
  `Worse when` and ordered district names are displayed as secondary-source
  analysis, not newly verified primary observations. Exact nine-theme display
  grouping is recorded in [equity coverage](./Data/equity-coverage.md).
  Public redistribution, remaining primary numeric verification and the
  authoritative Word revision remain open.
- **Local benchmark request (2026-12-22):** The owner explicitly requested
  displaying fetched India values beside UP in the selected indicator's
  heading. The 61 entries in the [benchmark snapshot](../src/data/generated/equity-india-benchmarks.json)
  reconcile by registered measure, period, both UP aggregates and all 75
  district values; derived differences retain their national operands.
  Units inferred from headings remain qualified. This local display does
  not establish rights-holder permission for public hosting or close OQ-006.
