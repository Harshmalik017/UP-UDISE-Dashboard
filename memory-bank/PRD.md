# Product Requirements: UP Education Department UDISE+ Dashboard

Status: **Requirements with partial implementation.** See [PROJECT_STATUS](./PROJECT_STATUS.md) for the implemented local scope and remaining acceptance gates. The owner-approved complete local Phase Two target and localhost stopping procedure are in [current status and verification policy](PROJECT_STATUS.md) and DEC-021. Requirements below are not claims of full implementation.

Requirement IDs (FR, NFR) and decision IDs (DEC) are the shared contract IDs. Acceptance criteria are defined in [ACCEPTANCE_CRITERIA](./ACCEPTANCE_CRITERIA.md) under the same ID with a sub-number (for example FR-004.1). Evidence is in [PROJECT_DISCOVERY](./PROJECT_DISCOVERY.md) and the catalogues in [Data](./Data/). Scope and decisions come from [current status and verification policy](PROJECT_STATUS.md) sections 1, 2 and 4.

## 1. Product summary

A local analytics dashboard for school education indicators in **Uttar Pradesh**, built from two supplied UDISE+ workbooks (2025-26 core tables plus PGI, PARAKH, CAMS, finance and CMS supplementary tables). Home contains hero source/year pills, Explore indicators, Overview, a district map and State factsheet content. It retains 75 district factsheets, ten analytics categories, comparisons, PDF and CSV outputs. Public release remains gated.

**Current scope override (DEC-026):** The owner removed on-screen Source/definition actions, technical Home sections, availability/omission/source-coverage disclosures, the duplicate district-list panel and the overview chart-equivalent table. Definitions, withholding reasons and provenance remain in canonical metadata, documentation and exports. The two overview charts use verified all-management and state-government counts. Footer disclaimer/attribution and concise map limitations/licence notices remain. Application tests and UI-testing documents are retired; owner manual review and lint/type/build/source-integrity checks replace the earlier testing-workflow proposals below.

**Latest presentation override (DEC-027):** Source/year pills are compact and inside the hero beneath its heading. Preview badge, hero introduction and Home breadcrumbs are removed; other pages have Back-to-Home and pill navigation. Buttons use solid theme fills and white text. Cards omit repeated source/inferred-unit notes and Number labels; non-count units appear inline. Graphs omit gridlines/subtitles and bars have distinct colours and numeric labels. District discovery is a full-width map with keyboard-focusable factsheet links, without dropdowns, legend, value list or explanatory paragraph. Licence notices remain in the footer and boundary limitations in canonical documentation/approval records. Embedded state highlights use six desktop columns; standalone school-level/PGI summary panels are removed only from the embedded view. Source metadata, missing-value handling, district content, published topic tables and exports are unchanged. This supersedes conflicting presentation criteria below, not data/map/public-release acceptance.

**Subsequent presentation override (DEC-028):** UDISE+ 2025-26 is the first source pill; all source pills identify published State/District/both availability. Headings/icons and period pills share a wrapping row. Factsheets use four desktop highlight columns and three topic cards with used-source pills and modal indicator tables. Breadcrumb context is one location-to-page arrow pill beside Back. Numeric chart Y-axis labels are hidden; categories and bar value labels are bold. Analytics use separate Category, geographic Report Type (State/District), source-specific Report Year and District-only Select District controls. All breakdowns/categories appear in tables and three-column desktop charts; numeric values carry non-count units inline, locations are unlinked and District reports alone have final factsheet Actions. PDF/CSV buttons remain without the old heading panel; dictionary downloads are retired while metadata and exports retain provenance. Workbook series are never merged. This supersedes conflicting earlier presentation, not source/map/export/manual acceptance.

**Subsequent presentation override (DEC-029):** Factsheet highlights no longer have Explore indicator buttons; topic-card dialogs remain. Analytics uses a deduplicated Indicators selector without workbook suffixes, followed by geographic Report Type and source-specific periods. State prefers an eligible WB-IN source, District WB-UP, and valid explicit source links retain their source. Table is the default, with PDF/CSV inline beside Table/Chart and only the active view filled. Breakdowns become hierarchical columns with shared headers, distinct dimension/estimate rows and always-visible source/status/cell/unit details. Categories, the source checkbox and rounding caption are removed. Screen and PDF charts group sibling measures only within matching source, unit, type, period and dimensions; raw CSV and provenance remain unchanged. Earlier conflicting presentation is superseded, not manual/source/map/export acceptance.

**Latest presentation override (DEC-030):** Remove map heading/year, factsheet summary cards, topic-card value counts and the All available indicators heading. Tables omit repeated source/status/cell/inferred-unit annotations, retaining inline units, estimate qualifiers and missing markers. Chart-grid titles omit UP, management titles use State Government Schools, and X-axis labels are hidden. All schools uses light blue and State Government Schools light green; the overview card surfaces also differ. Every chart card has an icon-only PNG-copy action after its year pill, with disclaimer/attribution, complete scrollable chart content and explicit clipboard/rendering failure feedback. Existing nonempty Data notes move to an information dialog before Download PDF; empty notes show no icon. Metadata, PDF/CSV provenance, source periods and inherited acceptance gates are unchanged.

Disclaimer (exact text, to appear in the UI and documentation): "This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department."

**DEC-031 follow-up:** Indicator pages and category dialogs use the same hierarchical tables split into All Schools and State Government Schools where the source reports those managements. Matching source counts/percentages share a cell as `count (percentage%)`; percentage-only measures remain visible in parentheses. Other management records and source tables without a management split remain intact, with absent splits explicitly identified. No Categories column remains in dialogs. Source/year/topic-action pills have black borders; indicator headings have a data-source portal link. Home reads "A Closer view of Uttar Pradesh School Education" without its former eyebrow. Source workbooks move directly to `memory-bank` with unchanged names/bytes/hashes. No source interpretation, generated data, chart grouping or export provenance changes.

Attribution: `© 2026 Developer Details (Data Consultant). All Rights Reserved.` Developer profile: [Harsh Malik](https://www.linkedin.com/in/harshmalik017). UDISE+ portal: [udiseplus.gov.in](https://udiseplus.gov.in/). The dashboard must not imply official government ownership or unverified public redistribution rights.

## 2. Scope and exclusions

**DEC-032 presentation/export override:** Home statistics have three responsive cards without Indicator topics, and the All schools chart is titled All Schools in Uttar Pradesh. Chart-copy icons are black without fill/border; dialog closes are white on red. Remove standalone district school-level, PGI-history and district/UP-reference panels, retaining observations in dialogs/CSV and UP references in Comparison. Shared All Schools tables use blue fills; State Government Schools tables use green. Comparison reuses these tables, paired source percentages, all published breakdowns, source-year selection and grouped charts, with Table default and inline downloads. Every PDF download control is temporarily disabled with an explicit design-pending reason until owner finalisation; FR-018 remains deferred, not accepted. CSV and all data/source acceptance rules remain unchanged.

In scope: Uttar Pradesh state and its 75 canonical districts; English UI; static data; client-side exports.

Out of scope (Phase One and the initial product):

- Any India-level or other-state dashboard, map or comparison. The India/states workbook is state/UT grain; its UP rows are eligible for state-level use only after binding, period, unit, definition and source-precedence verification (DEC-003). They are never district observations.
- Hindi or any other language (DEC-002, NFR-014).
- Individual school records or school-level identifiers (FR-006).
- Database server, authentication, live ingestion or runtime browser/server services (DEC-005, DEC-008).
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

Primary top-bar entries: Home and Comparison. Home is a single scrolling page: hero source/year pills; ten Explore indicators buttons; KPIs and two school-count graph cards; full-width district map; State highlights and published topic tables. No section-switching buttons, map dropdowns/legend/value list or technical notes/definitions section remains. Home district discovery opens factsheets directly through map links. Downloads remain with factsheets, comparison and analytics controls. DEC-026/027 supersede earlier disclosure requirements.

Analytics categories (from the plan's module list): School profile; Infrastructure; Digital facilities; Teachers and PTR; Enrolment; Inclusion; Progression; PGI; PARAKH; Finance.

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
| NFR-011 | Vercel deployment (future) | A smoke test passes on the deployed URL once hosting access is verified (RISK-012). | NFR-011.1 |
| NFR-012 | Workbook immutability | Both workbook SHA-256 values match the recorded values before and after each generation run; a mismatch fails the run. | NFR-012.1, AC-007 |
| NFR-013 | No secrets | A secret scan finds no credentials, tokens or keys; environment files are excluded from version control. | NFR-013.1 |
| NFR-014 | English first | All UI, export and documentation text is English; no Hindi content or language switcher in scope (DEC-002). | NFR-014.1 |
| NFR-015 | Traceability | Every FR and NFR maps to at least one task and one verification criterion; a check fails on any gap. | NFR-015.1, AC-005 |
| NFR-016 | Honest status | Every feature is labelled Planned or Implemented; "Implemented" requires a recorded passing verification. | NFR-016.1 |

## 8. Open items affecting these requirements

OQ-001 comparison selection limit (FR-017). OQ-002 boundary source, licence and vintage (FR-015). OQ-003 official codes (DEC-009). OQ-004 map library (FR-015). OQ-005 PDF spike criteria (FR-018). OQ-006 public redistribution rights (NFR-013 context; hosting). OQ-007 meaning of Other/unspecified rows (FR-007). OQ-008 meaning of Tab-45a and Tab-45c formula results (out of UI scope until resolved). OQ-009 "Akanshi-1" PGI label (FR-012). OQ-010 unit scale for flagged bindings (FR-007, FR-014).

Full register: OPEN_QUESTIONS (planned). Risks: RISKS_AND_ISSUES (planned).
