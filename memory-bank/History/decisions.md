# Historical decisions

Historical record. For current behavior and open gates, start at the [index](../index.md).

## Decision register (consolidated)

This historical register preserves the decision IDs, approval states, alternatives and consequences recorded in the former standalone decisions document. The entries are historical records; current implementation and acceptance status are maintained in the PRD.

### DEC-001: Phase One scope is documentation (milestone M0) only

- **Decision:** Phase One is the initial documentation stage (milestone M0). It produces discovery, the Memory Bank, and the task register. It contains no application code.
- **Alternatives considered:** Starting dashboard code in parallel with documentation. Rejected: the plan's approval boundary gates implementation on documentation acceptance.
- **Consequences:** At the time of this Phase One decision, no `package.json` or application source existed. DEC-021 later authorized the full local Phase Two implementation run; task statuses change only when their evidence is verified.
- **Status:** Accepted for Phase One.

### DEC-002: English first; Hindi deferred

- **Decision:** The interface and documents are in English. Hindi is deferred.
- **Alternatives considered:** Bilingual interface from the start. Deferred to keep the first milestone scoped (plan §2, NFR-014).
- **Consequences:** Text is written in English. Non-ASCII district and source text must still render correctly in exports (see [TRD](../TRD.md)).
- **Status:** Accepted for Phase One.

### DEC-003: UP-only UI scope; verified UP observations eligible from both workbooks

- **Decision:** The dashboard covers Uttar Pradesh and its districts only. Inventory both workbooks; verified UP observations from either workbook are eligible. No national or other-state dashboard, filter entity or comparison is in scope.
- **Alternatives considered:** A national dashboard using the state workbook. Rejected by the confirmed scope (plan §2). The presence of India and other-state rows does not authorise national comparisons.
- **Consequences:** The earlier blanket exclusion of all 57 WB-IN tables is corrected. Verify grain, period, unit, definition and source precedence before using their UP rows; do not relabel state values as district data.
- **Status:** Accepted direction; explicitly confirmed for the next Phase Two run on 2026-12-03 (DEC-021). Catalogue/mapping corrections remain to implement.

### DEC-004: One-click PDF via browser-side lazily loaded `@react-pdf/renderer`, pending a spike

- **Decision:** One-click PDF downloads use a browser-side, lazily loaded `@react-pdf/renderer` with dedicated A4-landscape templates and a direct Blob download. A print dialog is not acceptable. The approach must be validated in a focused spike before production work (OQ-005).
- **Alternatives considered:** Print / "Save as PDF" (rejected: the confirmed requirement excludes it). A screenshot of the dashboard (rejected: the plan prefers vector text, tables and pagination). A server-side renderer (deferred by DEC-005).
- **Consequences:** Pagination, chart fidelity, font embedding and bundle size are unverified (RISK-002). Chart DOM output from Recharts cannot be assumed to render inside a PDF document, so chart series must be prepared as semantic data.
- **Status:** Pending spike. Pass criteria are owned by OQ-005.

### DEC-005: Client-only exports initially (no runtime browser or server service)

- **Decision:** CSV and PDF exports run in the browser at first. There is no runtime browser-automation or export server.
- **Alternatives considered:** A server-side PDF service or headless-browser rendering. Deferred because it would diverge the hosted and Docker runtimes and adds a service.
- **Consequences:** Export size and performance limits must be measured in the spike. If the spike fails, an alternative must be recorded as an approved ADR, not a print-dialog fallback (plan §7).
- **Status:** Proposed.

### DEC-006: Unsupported sections hidden with an availability summary; never silently removed

- **Decision:** Sections that the data cannot support are hidden, and an availability summary explains each omission. Context is never removed without a visible explanation.
- **Alternatives considered:** Showing empty charts for unsupported sections (rejected: misleading). Removing sections silently (rejected: confirmed requirement).
- **Consequences:** Every factsheet needs an omissions summary (FR-021). The coverage matrix must drive these decisions (FR-025).
- **Status:** Accepted for Phase One.

### DEC-007: Stack direction

- **Decision:** Next.js App Router, React, TypeScript, Tailwind, shadcn/ui, Lucide, Recharts, Python/openpyxl for build-time extraction, static JSON, GeoJSON, managed hosting and Docker.
- **Alternatives considered:** Other frameworks were not analysed in the Phase One record. The direction was confirmed by the user (plan §2).
- **Consequences:** The Next.js/React application and Python/openpyxl Tab-1 pipeline are implemented in a limited scope. Other stack components and the map/PDF library choices remain open as tracked separately (OQ-004, DEC-004).
- **Status:** Accepted direction; current partial implementation is recorded in [PROJECT_STATUS](../PRD.md#implementation-status-and-verification).

### DEC-008: Static JSON from a build-time pipeline; no database, auth or live ingestion

- **Decision:** A build-time Python/openpyxl pipeline writes static JSON. There is no database server, authentication service, live ingestion, or external API.
- **Alternatives considered:** A database-backed API. Rejected by the current scope (plan §7). Static JSON with partitioning (see [TRD](../TRD.md)).
- **Consequences:** The pipeline must be rerun when sources change. The JSON partition threshold is not set and must be measured in Phase 2 (plan §7).
- **Status:** Proposed.

### DEC-009: Internal stable district IDs (`dist-<slug>`); no LGD or UDISE code joins claimed

- **Decision:** Each of the 75 canonical districts has an internal ID `dist-<slug>`. No official LGD or UDISE code is assigned or joined.
- **Alternatives considered:** Using official LGD codes. Not available in the verified baseline (OQ-003).
- **Consequences:** Map joins and external data joins must use the internal IDs and a reviewed crosswalk (see [OPEN_QUESTIONS](../PRD.md#open-gates)). Note: the alias CSV reuses these IDs for six alias rows, so uniqueness holds on the composite key (see [DATA_DICTIONARY](../DATA_DICTIONARY.md)).
- **Status:** Accepted for Phase One.

### DEC-010: Six PARAKH spelling aliases are explicit reviewed mappings

- **Decision:** Six PARAKH spelling variants (Tab-41 to Tab-44) are explicit mappings to canonical districts: Barabanki to Bara Banki; Kushi Nagar to Kushinagar; Maharajganj to Mahrajganj; Sant Kabeer Nagar to Sant Kabir Nagar; Shravasti to Shrawasti; Siddharth Nagar to Siddharthnagar.
- **Alternatives considered:** Fuzzy matching. Rejected: mappings must be explicit and reviewed.
- **Consequences:** These are variant spellings, not six missing districts. The six source labels have been checked against workbook cells and the mappings are approved; the alias CSV records this status. Canonical district rows have a separate human-review status.
- **Status:** Accepted for Phase One.

### DEC-011: Table-specific header paths; no global forward-fill of merged headers

- **Decision:** Header paths are built per table. Merged header cells are not forward-filled across the sheet.
- **Alternatives considered:** A global forward-fill rule. Rejected: merged headers differ by table, and a global rule can merge distinct indicators.
- **Consequences:** Duplicate header paths require explicit source context and are never silently resolved (RISK-006). The original 96 same-sheet duplicates now have source-backed subheader or year/estimate context; future unsupported duplicates remain blocked.
- **Status:** Accepted for Phase One.

### DEC-019: Earlier foundation-first implementation sequence (historical)

- **Decision:** The earlier run implemented task tooling, the UP Tab-1 pipeline and a minimal Next.js slice. Map and PDF were not implemented. This records the actual sequence, not an owner-approved reduction of the full scope.
- **Alternatives considered:** Building all pages and the map in one run. Rejected: no licensed boundary source was supplied, the PDF spike has not run, and the plan requires every topic to be backed by verified data.
- **Consequences:** Phase Two is incomplete. Only the Tab-1 slice is implemented. The plan's Section 15 completion rules still apply.
- **Status:** Historical interim sequence; superseded as execution guidance by DEC-021.
- **Reference correction (2026-12-03):** This continuation entry previously reused DEC-012, which belongs to raw-marker preservation. The claim that scope was unanswered is corrected: the full local dashboard had been requested. Preserve older changelog entries as historical records.

### DEC-020: A2 product-contract defaults for Phase Two

- **Decision:** Follow the [current status and verification policy](../PRD.md#implementation-status-and-verification): PGI state distributions remain separate from district categorical histories; verified WB-IN UP observations are eligible; ten topic routes are required.
- **Alternatives considered:** Treating the interim implementation sequence as a permanent scope cut, or excluding all WB-IN rows. Rejected by the owner-confirmed full local scope.
- **Consequences:** These defaults are not verified against the catalogues. The known catalogue defects (indicator IDs, type/unit errors, table extents) remain open, and no binding may be labelled verified until corrected.
- **Status:** Direction approved by the owner on 2026-12-03 (DEC-021); not a verification claim for any source binding.
- **Reference correction:** This entry previously reused DEC-013, which retains its original hosting meaning below.


### DEC-012: Marker tokens preserved raw; never coerced to zero

- **Decision:** Source markers (`-`, `NA`, `na`, `Not available`, `*`, blank) are kept as raw tokens. They are never coerced to zero.
- **Alternatives considered:** Converting markers to zero or null without record. Rejected: it would create false observations.
- **Consequences:** Value fields are `number | string | null`, with a value-status reason (see [TRD](../TRD.md)). Only numeric cells are measures (see [DATA_DICTIONARY](../DATA_DICTIONARY.md)).
- **Status:** Accepted for Phase One.

### DEC-013: Original managed hosting direction; standalone Next.js output in Docker

- **Decision:** The original primary target was managed Next.js hosting. Docker uses a standalone Next.js output in a multi-stage, non-root image. The hosting target was superseded by Cloudflare Workers on 2027-01-01; see [current deployment architecture](../Architecture/deployment-architecture.md).
- **Alternatives considered:** `output: export` static hosting. The plan states this does not follow from static data.
- **Consequences:** Hosting access is unverified (RISK-012). Docker is unavailable in the current environment (RISK-009). Deployment is documented as planned.
- **Status:** Proposed.

### DEC-014: Comparison scope limited to district vs district and district vs UP

- **Decision:** Comparison is limited to district against district, and district against UP. Incompatible units, definitions and periods are blocked. State-level and national comparisons are excluded.
- **Alternatives considered:** Open-ended multi-geography comparison. Excluded by scope (DEC-003).
- **Consequences:** The multi-district selection limit is an open decision (OQ-001). No limit is invented.
- **Status:** Accepted for Phase One.

**Phase Two update (2026-12-03):** OQ-001 is resolved by the owner's approval of four selected districts plus optional UP reference (DEC-021). Comparison implementation and tests remain outstanding.

### DEC-015: Claymorphism is a surface treatment; WCAG 2.2 AA governs readability and focus

- **Decision:** Claymorphism is applied only as a surface style. Readability, contrast, focus indicators and semantic controls follow WCAG 2.2 AA (NFR-001 to NFR-004).
- **Alternatives considered:** Style-first design with accessibility as a later check. Rejected by the plan (§7).
- **Consequences:** Visual treatments that conflict with contrast or focus requirements are not allowed. See the design documents under [Designs](../DESIGN.md).
- **Status:** Accepted for Phase One.

### DEC-016: Task register CSV is canonical; Markdown task sheets are rendered views

- **Decision:** The task register CSV, in the exact plan §8 schema, is the canonical record. Markdown task sheets and progress summaries are generated views.
- **Alternatives considered:** Maintaining Markdown task sheets as the primary record. Rejected: it creates two ledgers that can disagree.
- **Consequences:** No tooling exists yet that renders Markdown views from the CSV or checks them for consistency. Until it does, the rule is a documented convention, not an enforced control.
- **Status:** Accepted for Phase One.
- **Cleanup update:** The owner retired supplementary rendered sheets; the
  register and generated master view remain. Earlier sheet lists are historical.

### DEC-017: `Estimated_Effort` is "Not estimated - capacity not established" for all tasks

- **Decision:** Every task's `Estimated_Effort` value is `Not estimated - capacity not established`. No effort, dates, schedules or delivery commitments are invented.
- **Alternatives considered:** Numeric estimates. Rejected: capacity has not been established (plan §8).
- **Consequences:** No schedule or percentage completion estimate is claimed.
- **Status:** Accepted for Phase One.

### DEC-018: Source-aware period selection (no universal 2025-26 filter)

- **Decision:** Each indicator carries its own reference period. A universal 2025-26 filter is not applied. PARAKH (assessment year 2024), CAMS, CMS (survey 2025, state-level), finance (2014-15 to 2022-23 and percentage series 2005-06 to 2025-26) and PGI (grades 2022-23 to 2025-26) are kept under their own periods.
- **Alternatives considered:** A single global year filter. Rejected: it would silently relabel periods (FR-023).
- **Consequences:** Period selectors must be constrained to registry-supported combinations. Cross-period comparison is blocked (RISK-014).
- **Status:** Accepted for Phase One.

### DEC-021: Full local Phase Two execution and localhost handoff

- **Date / owner:** 2026-12-03; project owner.
- **Related tasks:** FOUND-000, COMP-001, EXPORT-001.1, MAP-001.1, DOC-006, TEST-002, RELEASE-005.
- **Context:** The owner is using another agent to implement the plan and wants explicit tasks/subtasks, no routine one-task stopping, and a final localhost endpoint without deployment.
- **Approval evidence:** The owner selected "Complete the full local Phase Two scope without pausing after each task; approve the PDF spike, verified UP rows from both workbooks, PGI distributions, ten topic routes and four-district comparison plus optional UP" and "Leave the verified production localhost server running for me, then stop the agent; no deployment".
- **Boundary input:** The owner then explicitly requested fetching the UP map from the local NFHS project. The staged candidate and remaining evidence checks are in [boundary-source.md](../Data/boundary-source.md). The owner has not granted third-party rights or certified boundary vintage by pointing to a folder.
- **Decision:** On the next implementation instruction, execute the entire local runbook, update task evidence/status after verified subtasks, continue to the next ready task without routine approval prompts, and pass all local acceptance gates. Use four districts maximum plus optional UP reference. The PDF spike execution and pass criteria in plan section 11 are approved; feasibility must still be demonstrated.
- **Final action:** Start and verify the production localhost app on a free loopback port, run the final route/interaction/download checks, leave that tracked server running, report URL/process/stop instructions, then stop the agent. Persistent execution uses the tool's supported mechanism and required permission.
- **Exclusions:** No Docker or hosted deployment, Git operations, raw-workbook publication, credentials collection or unrelated features. A genuine unresolved external blocker requires an honest specific request after independent work; it does not permit a false full-completion claim.
- **Alternatives considered:** Stop after each small task; show only the Tab-1 demo; shut down the final server; continue into deployment. Rejected by the owner-confirmed endpoint.
- **Consequences:** FOUND-000 references this approval after documentation prerequisites pass; do not ask the owner the same scope/pace/default questions again. This documentation/acquisition run does not implement the approved application work.
- **Status:** Approved execution direction for the next implementation run; all implementation tasks retain their evidence-based statuses.

### DEC-022: Source-series local preview, measured exports and retained acceptance gates

- **Related tasks:** FOUND-004, DATA-004.1/004.2, DATA-007.2/007.3, DATA-008, EXPORT-001 to EXPORT-006, FILTER-001.3, TEST-002.
- **Decision:** Implement the authorised local application using manifest-approved UP observations only. Keep WB-IN/WB-UP source bindings separate, preserve raw precision and markers, and publish an explicit omission ledger rather than guessing conflicting values. Header-inferred units remain labelled inferred; full semantic acceptance stays open.
- **Data layout:** Content-addressed source-table partitions are loaded and integrity-checked on the server; only selected observations enter client components. The manifest is promoted last after schema/coverage/reconciliation checks and two identical extraction runs. This differs from the original full domain/grain/period hierarchy; DATA-007.2 remains In Review, not silently waived.
- **PDF shortlist:** Browser-side React PDF was authorised for the spike by DEC-021. Alternatives are DOM/canvas capture (fidelity/accessibility and pagination trade-offs), a server renderer (outside DEC-005), and browser print (rejected by DEC-004). The implemented lazy React PDF path produces real multi-page A4 landscape table reports with repeated context, page numbers and direct downloads. Chart-image fidelity and complete spike acceptance are not implied. Measurements are in [current status and verification policy](../PRD.md#implementation-status-and-verification).
- **Map shortlist:** Native SVG for a small fixed dataset, Leaflet for a general interactive map, or MapLibre for a vector-tile map remain candidates. Bundle/licence assessment and final Developer-approved choice depend on the accepted boundary asset. No map dependency is added and no staged geometry is served.
- **Filtering:** Invalid URL state is visibly explained and replaced with canonical source filters through the installed Next.js native History API. Invalid comparison district selections are cleared rather than silently truncated into an output.
- **Consequences:** CSV and dictionaries remain independent of PDF readiness. Summaries and reports disclose omitted data, unsupported district content and source-specific periods. A working partial localhost preview is useful but is not full Phase Two or public-release acceptance.
- **Status:** Engineering implementation record under DEC-021. No new boundary/vintage approval, source definition, public rights or final Developer acceptance is asserted.

### DEC-023: Indicator-first language, owner-led UI review and gated SVG map

- **Related tasks:** FOUND-004, UI-002, UI-003.2, FILTER-001.3/001.4, FILTER-002, STATE-003, DIST-002 to DIST-006, MAP-001.1 to MAP-001.6, DATA-004.2, TEST-005 to TEST-008.
- **Owner direction:** Use indicator language instead of table codes, simplify upfront text and filters, use relevant icons, remove extra UI automation, leave UI testing to the owner, and defer deployment and test runs.
- **Interface decision:** Indicator names come from a presentation-only table-name catalogue; the observed registry still determines actual options and values. Codes remain in URLs, source details and exports. Separate category controls select only observed tuples and update dependent categories. UP and national report series retain their identities and source-specific periods.
- **Charts and factsheets:** Use the installed Recharts and Lucide packages. Charts have signed axes and table equivalents; source-supported matching histories have explicit missing gaps. PGI district histories use grade text, not scores. Factsheets/export include all currently published observations for the area, not withheld measures or invented state substitutions.
- **Map engineering proposal:** Native SVG instead of Leaflet/MapLibre: a fixed 75-feature local map needs neither tiles nor a new browser runtime dependency. Preserve polygon holes with even-odd paths and provide links, focus values, search, numeric bins, missing-data hatching and a list equivalent. This is an engineering choice awaiting Developer renderer approval, not a silently approved MAP-001.3 deliverable. Candidate raw size is 607,655 bytes; production bundle/payload measurement is deferred.
- **Map gate:** Shapely diagnostics verify 75 valid geometries, 79 structurally valid rings and no positive-area overlaps. Joins are 74 exact names plus one proposed Faizabad/Ayodhya crosswalk. Approval flags for notices, vintage limitation, source CRS, crosswalk and renderer remain false in [approval.json](../../data/boundaries/approval.json). Geometry is not read/served while any gate remains false. A documented decision and clean hash-bound diagnostics are also required before enabling.
- **Verification direction:** Remove browser test files/configuration and Playwright/axe/pdfjs dev dependencies. Keep pipeline/Vitest coverage for a later pass. Run no automated tests or deployment for this request; compilation and a single dev-server readiness request are permitted engineering checks, not owner UI acceptance.
- **Consequences:** No claim that all 274 withheld bindings or 1,780 header-inferred units are resolved. Named source owners must provide missing definitions or conflict decisions. No third-party rights, vintage or source CRS approval is inferred.
- **Status:** Owner-approved UX/testing direction implemented; manual UI, full source semantics and map approvals remain open.

### DEC-024: Local illustrative NFHS map and completion verification

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** MAP-001.1 to MAP-001.6, STATE-002, DIST-002, DIST-003, EXPORT-002, TEST-002, TEST-010, DOC-006.
- **Approval evidence:** After requesting completion of the pending work, the owner explicitly answered "Approve local illustrative use with these limitations" to a boundary decision describing unknown administrative vintage/original CRS provenance, upstream 2022 versus derivative 2021 notices, the proposed name-only Faizabad/Ayodhya crosswalk and native SVG renderer.
- **Decision:** Enable the unchanged NFHS-source candidate for the local illustrative application, retain both notices and show limitations with a methodology link. Approval means acceptance of the stated limitations for local use, not verification of CRS provenance, current administrative boundaries, file-specific vintage or legal rights for public deployment.
- **Presentation:** Match NFHS framing, sequential purple colours, district labels, indicator selection and floating values. Keep UDISE+ source units, periods, categorical grades, raw markers and no-data patterns; never import NFHS analytical values.
- **Verification:** The current completion request authorizes retained data/unit checks, lint, compilation, formatting and production-build verification. Do not reinstall the removed browser automation stack. Owner-led UI/assistive-technology review and public deployment remain separate.
- **Status:** Local illustrative use approved; source-definition and public-release gates are not waived.

### DEC-025: Continuous Home, top navigation and Phase Three cleanup

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** HOME-001, HOME-002, HOME-003, STATE-001.1, STATE-001.2, LAYOUT-001.1, LAYOUT-001.2, LAYOUT-002, UI-001.1, UI-002.1, UI-003.1, DOC-006, DOC-008, DOC-010, TASK-001, TASK-002, TEST-002.
- **Authorization:** "start Phase 3 plan changes", followed by "proceed" and the explicit direction to remove district switching buttons, show dropdown filters/map below Overview charts/table and then State factsheet content.
- **Decision:** One scrolling Home, no Overview/Districts/State selector. Top navigation contains Home and Comparison only; ten icon-labelled analytics buttons stay in the first Home section. District and State landing content move into Home; individual district factsheets and shared downloads remain.
- **Migration:** Standalone district/state landing, Methodology and Downloads page implementations are removed. Exact legacy paths use temporary 307 redirects to Home/section anchors. Do not redirect individual district paths. Contextual data notes and stable definition/boundary anchors remain on Home.
- **Presentation:** Use human-readable source labels, top-right source-period pills, icons, button-styled actions and deterministic soft card fills. Unknown nonempty source-family labels are preserved; blank labels fail explicitly. Colour choices remain working defaults for owner review.
- **Verification:** Existing non-UI checks only: types, lint, formatting, focused source/helper regressions, task/document consistency and production build. No UI tests, browser automation, dependency installs/upgrades or deployment. Owner manual acceptance and inherited source/map/export gates are not marked complete.
- **Status:** Owner-approved composition implemented locally; engineering results are recorded in the changelog. Manual review pending.

### DEC-026: Owner-requested static dashboard simplification

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** HOME-001, HOME-002, HOME-003, STATE-001.2, STATE-002, DIST-002, DIST-004, UI-002.1, UI-003.1, DOC-006, DOC-008, DOC-010, TASK-001, TASK-002, FOUND-002.2, TEST-002.
- **Authorization:** The owner requested the attached section removals, separate Data Sources/year pills above Explore indicators, two school-count graph cards, inline heading actions, no Source buttons, theme-filled centered footer, phase-plan and test/document cleanup, and lint/build checks. Manual UI testing belongs to the owner.
- **Decision:** Remove Home's technical sources/boundaries/identity/definitions/omissions/duplicate disclaimer sections, the duplicate district-list panel, factsheet availability/source-coverage disclosures, and Source/definition actions. Keep published observations, missing-value explanations, inferred units, source-specific periods and all exports. The two overview charts use verified all-management and state-government Tab-1 counts, without an overview table.
- **Provenance and legal context:** The dictionary, canonical registries, withheld-binding ledger and export omissions remain intact. Concise illustrative-map limitations stay beside the map; both unchanged licence notices are served in a public text asset. The exact disclaimer and attribution stay in the footer and exports.
- **Documentation and checks:** Retire the three phase plans and supplementary discussion notes after consolidating their outcome/pending gates in PROJECT_STATUS. Remove application test files, Vitest dependency/configuration, historical UI/preparation outputs and Memory Bank Testing documents. Keep pipeline/task integrity validators and their regressions. Use lint, types, formatting, task-register checks and the production build; do not introduce automated UI testing.
- **Supersedes:** DEC-006's mandatory on-screen availability ledger and DEC-025's Home technical/definition anchors, and the overview-only table-equivalent requirement. Export omissions and no-fabricated-data rules are unchanged. Historical decisions/acceptance criteria are not claims of current UI acceptance.
- **Status:** Owner-authorized follow-up. Manual UI acceptance and inherited source/map/export/release gates remain open.

### DEC-027: Compact cards, labelled charts and map-only district discovery

- **Owner direction:** The owner's attached UI review requests remove the preview badge, Home introduction/breadcrumbs, repeated card source notes and chart subtitles; move source/year pills beneath the hero heading; fill buttons with theme colour and white text; label Explore indicators "click to open"; enlarge the map and remove its selectors, legend, value list and explanatory paragraph; show six responsive state highlight cards per desktop row; remove the embedded school-level and PGI summary panels.
- **Related tasks:** HOME-001, HOME-002, HOME-003, STATE-001.2, STATE-002, UI-002.1, UI-003.1, UI-003.2, LAYOUT-002, DOC-006.
- **Decision:** Home has no breadcrumb. Other pages have a Back-to-Home action and pill navigation. Source pills retain dictionary-derived periods. Charts have no gridlines or repeated subtitles; bars have palette colours and numeric labels. KPI units appear inline (including `%`), without redundant Number labels. State highlights use one/two/three/six columns at base/480/768/1200 CSS px, with wrapping text and in-flow period pills.
- **District interaction:** All 75 keyboard-focusable map links remain. Home retains verified all-management school counts for fills and focus/hover values, without indicator/district selectors, legend or duplicate links. The SVG fills the card width without the previous width/height cap. Analytics maps retain their selected series.
- **Provenance:** This is a presentation override, not source verification. Inferred-unit statuses, periods, raw markers, withholding rules and complete exports stay unchanged. Boundary limitations remain in the canonical boundary documentation and approval record, not map-card copy; unchanged licence notices remain linked in the global footer. Disclaimer and attribution remain.
- **Supersedes:** DEC-024/026's map-card disclosure/selector/legend/list presentation and repeated on-card source/unit-status notes, plus the embedded state summary panels. Dedicated district school/PGI content and all published topic tables/exports remain.
- **Verification:** Engineering gates only; owner manual UI/keyboard/responsive acceptance and inherited data/map/export/public-release gates remain open.

### DEC-028: Dialog indicators, geographic reports and inline card headers

- **Owner direction:** Show source-level availability with UDISE+ 2025-26 first; bold chart categories/value labels and remove numeric Y-axis labels; align card headings/icons and periods; use four desktop factsheet highlights and three topic cards per row; open all-indicator tables in dialogs with used-source pills; combine breadcrumb context into an arrow pill; remove dictionary download and the analytics heading/export panel.
- **Related tasks:** HOME-001, UI-002.2, UI-002.3, UI-003.1, UI-003.2, STATE-002, DIST-002, FILTER-001.3, FILTER-001.4, FILTER-002, EXPORT-005, EXPORT-006, LAYOUT-002, DOC-006.
- **Filters:** Category identifies a published source table. Report Type selects State or District geography, never relabels a national/workbook series as district observations, and offers only supported grains. Workbook provenance remains visible in Category options and separate in exports. Source-specific Report Year precedes the conditional Select District control. All published breakdowns and dimension tuples are shown; old indicator/dimension links remain entry points rather than hidden filters. An old indicator link retains its source period when no explicit year is supplied.
- **Results:** Charts use one/two/three columns at base/768/1200 px. Tables include breakdown/category context and inline units, with no Number label; raw markers remain explicit. Locations are plain text; compact sorting remains. Only District reports have a final Actions column with Open Factsheet links. The analytics map retains one explicitly titled source breakdown, never mixes multiple values per district.
- **Factsheets and navigation:** Highlights use one/two/four columns at base/480/1200 px. Period pills sit in the heading/icon row with natural wrapping. Topic cards use the chart-grid breakpoints; Explore Indicators opens an installed Base UI modal with labelled close, Escape/focus management, scrolling tables and used-source pills. Home breadcrumbs remain absent; other pages retain Back-to-Home beside a combined Uttar Pradesh arrow current-page pill.
- **Exports and integrity:** Only PDF and CSV actions remain. Dictionary download code is retired, not the integrity-checked internal dictionary or registry. All observations, withheld-binding rules, marker tokens, source periods, provenance, inferred-unit metadata, disclaimers and export omission reasons remain. No workbook or generated data is edited.
- **Supersedes:** DEC-027's six-column highlights and earlier separate breadcrumb pills, expandable topic sections, single-breakdown analytics filters and dictionary download presentation. Original source/map/export/manual acceptance gates remain open; engineering checks are not owner UI acceptance.

### DEC-029: Indicator-first controls and grouped breakdown columns

- **Owner direction:** Remove Explore indicator actions from all highlight cards; default analytics to Table; simplify Indicators choices without workbook suffixes; align downloads with Table/Chart; fill only the active view; remove the rounding caption, Categories column and source-details checkbox; show source details by default and turn breakdowns into columns with common headings. Update charts accordingly.
- **Related tasks:** UI-003.1, UI-003.2, STATE-002, DIST-002, FILTER-001.3, FILTER-001.4, FILTER-002, EXPORT-005, EXPORT-006, DOC-006.
- **Selection:** List each supported sheet once. Prefer WB-IN for State and WB-UP for District, falling back only to a published eligible source. Explicit valid source-table links retain their source. A report-type change selects an eligible source for the same sheet when possible. Provenance is not removed from observations or exports, and source variants are never merged.
- **Presentation:** Analytics defaults to Table; comparison retains its existing default. View tabs and PDF/CSV share a wrapping toolbar. Active tabs have a theme fill and bold text; inactive tabs are outlined. Source-table header paths become multi-level column headings in source-column order. Location, period, observed dimension tuple and estimate qualifier remain distinct row identities; missing intersections explicitly say not reported. Source/status/cell/unit details accompany each value by default. Sorting and District-only factsheet actions remain.
- **Charts and exports:** Sibling breakdowns share charts only within the same workbook, sheet, parent header, unit, value type, period and observed dimension tuple. Labels identify each breakdown and location; long labels receive additional vertical spacing. Signed axes, categorical labels, raw markers and same-definition history gaps remain. Analytics PDFs use those same homogeneous groups, avoiding mixed-unit chart errors; CSV remains long-form at original precision.
- **Boundary:** Highlight actions are removed, not topic-card dialogs or their navigation. No source workbook, generated dataset, withholding rule, source period, inferred-unit status or disclaimer changes. Existing source/map/export/manual acceptance gates remain open.

### DEC-030: Chart image copy and compact map, factsheet and table presentation

- **Owner direction:** Remove the map heading/year, factsheet summary cards, indicator-card value counts and All available indicators heading. Remove repeated table observation/source/cell/inferred-unit notes. Use All schools in light blue and State Government Schools in light green; omit UP from chart-grid titles and X-axis labels. Add icon-only card image copy after each chart year. Replace the standalone Data notes panel with an information icon before PDF only when notes exist.
- **Related tasks:** HOME-002, HOME-003, STATE-002, DIST-002, UI-003.1, UI-003.2, EXPORT-005, EXPORT-006, DOC-006.
- **Implementation:** Both overview chart surfaces and bars distinguish management. Analytics bar colours use actual management labels/dimensions; unrelated series keep their palette. Grouping, signed domains, numeric/category labels, history gaps and raw missing markers remain. Comparison retains its numeric axis. Map accessible labels and per-observation periods remain despite removing its visible heading/year.
- **Copy contract:** Lazily loaded browser-side `html-to-image` captures the complete chart card, expanding scrollable charts in an off-screen clone, excluding copy controls/feedback and appending the exact disclaimer/attribution. Clipboard PNG uses the browser image-write API; unsupported access, permission and rendering failures are logged and visibly announced, with no text-only success fallback. No export server or external image service is used.
- **Notes and provenance:** Existing topic notes open in an accessible Base UI dialog from the conditional information icon immediately before PDF. Inline non-count units and estimate qualifiers remain in tables; provenance and inferred-unit statuses remain in canonical metadata, PDF/CSV and source integrity checks. Topic dialogs, district reference tables and complete downloads remain despite removing summary cards.
- **Boundary:** Supersedes earlier highlight grids, visible per-cell provenance and palette-by-category rules for the two specified managements. No workbook/generated-data edits or source/map/export/manual acceptance promotion.

### DEC-031: Relocate source workbooks and share compact management tables

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** DATA-001.1, DATA-001.2, UI-003.1, UI-003.2, HOME-001, STATE-002, DIST-002, DOC-006.
- **Decision:** Perform the explicitly requested one-time move of both root Excel files directly into `memory-bank`, retaining original filenames/bytes and verifying reference hashes before and after. All extraction entry points reuse the central source paths. Filename-only catalogue/provenance identities remain unchanged; no workbook is published.
- **Tables:** Reuse one management-split hierarchical table implementation on indicator routes and all category dialogs. Separate source-reported All Schools and State Government Schools; retain other management records and tables without a management dimension, explicitly identifying absent splits rather than inventing observations. Remove dialog Categories columns while preserving dimension tuples beside location labels.
- **Values:** Pair count/percentage bindings only within the same workbook, sheet, reference period and unambiguous corresponding source header; row matching retains location, observation period, estimate and dimensions. Known header variants (Number/Percent, percent distribution, facility availability and female/single-teacher shares) are normalized for presentation only. Never calculate percentages, fill missing values or merge unrelated rates; standalone percentages remain visible in parentheses. Exports retain raw observations.
- **Presentation:** Black borders on source/year/topic-action pills; each indicator page links the existing UDISE+ portal below its heading and labels the supplied workbooks' supplementary content. Home heading is "A Closer view of Uttar Pradesh School Education"; remove the "Uttar Pradesh Education" eyebrow.
- **Boundary:** Supersedes earlier combined-management/dialog layouts only. Source/map/export/release gates and owner manual UI review remain open; no new dependencies or application test tooling.

### DEC-032: Align factsheets and comparison, pause PDF downloads

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** HOME-002, UI-003.1, UI-003.2, STATE-002, DIST-002, COMP-002.2, COMP-002.3, COMP-003, EXPORT-006, DOC-006.
- **Decision:** Remove Indicator topics from Home's statistics; align three remaining cards with responsive headings and bottom-aligned counts. Rename the All schools overview chart to All Schools in Uttar Pradesh. Chart-copy actions have black icons and no fill/border. Every dialog close control uses white text and red fill.
- **Factsheets/tables:** Remove the standalone district school-level, PGI-history and district/UP-reference panels. Preserve all published observations in topic dialogs and CSV exports, and matching UP references in Comparison. Shared tables use blue All Schools and green State Government Schools fills without changing management identities or fabricating missing splits.
- **Comparison:** Reuse the factsheet/analytics management tables and source-matched count/percentage cells, default to Table, and align exports with the Table/Chart toolbar. Show all source-table breakdowns for a source-specific Report Year. Legacy indicator links retain their source year; valid old dimension links no longer hide other published categories, matching analytics. Charts group only matching source, unit, value type, period and observed dimensions. Preserve four-district limits, optional same-source UP references, categorical grades, raw markers and visible invalid-selection blocking.
- **PDF pause:** Disable every Download PDF button and remove its generation handler from shared controls until the owner finalises the PDF UI. Show the reason beside the controls; keep CSV enabled for nonempty valid data and preserve PDF templates for later work.
- **Publication:** The owner explicitly requested committing and pushing to main at the supplied GitHub repository. Initialize the previously unversioned workspace, keep source workbooks/raw staging/machine-local handoff records excluded, and preserve byte-verified generated data/GeoJSON through Git attributes (no line-ending conversion). Do not imply deployment, source redistribution rights or closure of inherited acceptance gates.
- **Verification:** Lint, types, formatting, source-verified build, task-register checks and targeted server-rendered assertions; no new application test tooling or browser automation. Owner manual UI/keyboard/responsive acceptance remains open.

### DEC-033: Verify committed publication on the host without Python inputs

- **Date / owner:** 2026-12-04; project owner.
- **Related tasks:** DEPLOY-002.1, FOUND-003, DOC-006.
- **Approval:** The owner supplied the former host's failed build log and requested fixing deployment issues, then committing and pushing to main.
- **Decision:** Configure the host to install with `npm ci` and run a Node-only deployment build. A Node-only check verifies all 104 committed content-addressed partitions, factsheets and dictionary before Next.js compilation. The normal local build kept its full Python source-hash and two-run reproducibility checks at the time; these now live in `npm run build:source`.
- **Alternatives:** Replacing `py` with `python3` alone cannot work because the source workbooks and raw staging are excluded from Git. Uploading private inputs, installing Python on the host, or silently skipping all validation is unnecessary and rejected.
- **Dependencies:** Use ESLint 9.x, the common supported peer range of the installed Next.js plugins, rather than suppressing ESLint 10 conflicts with install flags. Its upstream support notice is a separate tooling lifecycle limitation.
- **Boundary:** Commit regenerated outputs only after local source validation. Hosted payload integrity is not full source/semantic acceptance. No source inputs are published and no redistribution rights, account access or successful hosted deployment are implied.

### DEC-034: Official-inspired UP dashboard adaptation

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** DOC-003, UI-001.1, LAYOUT-002, HOME-001, HOME-003, STATE-002, DIST-002, COMP-002.3, TEST-002, DOC-006.
- **Decision:** Adapt the official UDISE+ Uttar Pradesh dashboard hierarchy with independent branding and verified data across Home (`/`), 75 canonical district pages (`/districts/[district_id]`), separate analytics topic routes (`/analytics/[topic]`), and the separate district comparison route (`/comparison`).
- **Home & District composition:** On Home, stack the enlarged SVG district map and canonical district selector full-width above the deep-navy summary band (Schools, Teachers, Students) and six cream/featured key education indicator cards using only verified bindings. Preserve the two school-count charts, shift the source/year pills to the bottom of Home, and link Indicators (`/analytics/school-profile`) and Compare districts (`/comparison`) from the white masthead pill navigation. District pages lock geography to their route, provide a district switcher, show explicit state-only notices for non-district indicators (such as GER), embed inline 10-topic tabs, and retain complete district CSV exports.
- **Boundary:** Retains all source-integrity, raw-marker, disabled-PDF, and owner manual UI review gates.

### DEC-035: Equity planning page

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** LAYOUT-002, DIST-005, DOC-006.
- **Decision:** Add a separate `/equity-planning` page and masthead entry using the existing publication and canonical district map. Show one indicator at a time without constructing an equity index, and keep state-only context separate.
- **Availability:** List unavailable indicators and concrete reasons at the bottom of this page. This is a page-specific exception to DEC-026; existing routes keep their presentation. Preserve raw missing-value markers and do not load newly verified external files while source-use and redistribution questions remain open.
- **Verification:** Lint and the source-verified production build only; the owner handles manual UI review.

### DEC-036: Inclusion and Finance move to Equity Planning

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, DOC-006.
- **Decision:** Share Home's indicator cards with Equity Planning, add state-only Inclusion and Finance cards, and move both complete reports from Indicators to the Equity Planning page. Old report links redirect with their filters, and district factsheets and comparison retain their existing topics and coverage.
- **Data:** Keep budget estimates, survey periods, source units and state grain explicit. No new sources, revisions to source values or changes to the bottom district availability section.
- **Verification:** Lint and source-verified production build only; owner manual UI review remains pending.

### DEC-037: Branching cards, chart-only reports and plain-language Equity Planning

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, DOC-006.
- **Decision:** Replace the eight Home-style cards with branching cards: one parent card per indicator, using the official indicator names already used in the Indicators selector, with filled sub-cards and icons by level, age group, year or rural/urban households (separate Rural, Urban and All households cards for household spending). Remove source sheet labels (`Tab-XX`) from visible text. The Inclusion and Finance reports on this page show charts only, with no table view and no CSV/PDF download; data notes remain. Remove the page intro and anchor-link paragraphs, put the source pill beside the indicator heading, shrink the status line, simplify map hint wording, and redesign the availability section with plain-language statuses.
- **Data:** Only published state-level columns are shown, with their own periods (estimate and actual labels spelled out). Budget amounts reported in ₹ thousand are shown in ₹ crore (÷ 10,000, exact, labelled on the card). No new sources, no source-value changes. Other routes keep their table views and downloads.
- **Verification:** Lint and source-verified production build only; owner manual UI review remains pending.

### DEC-038: Source-index report names, complete CMS cards and section Excel downloads

- **Date / owner:** 2026-12-06; project owner.
- **Related tasks:** INCL-001.3, FIN-001.3, EXPORT-004, EXPORT-006, LAYOUT-002, DOC-006.
- **Approval:** The owner confirmed all five CMS reports as branching cards, one full-width report per row, removal of the Open Inclusion/Finance links and expandable report interface, and modern `.xlsx` downloads.
- **Decision:** Show the exact report title from the index of the workbook actually used for each card. Remove the word "only" from the card's Uttar Pradesh metadata. Preserve source-defined CMS residence, education-level, gender, management and expense-item headings; restore repeated Total labels collapsed by the canonical parser in the three-level CMS hierarchy. Legacy analytics URLs target the matching static section.
- **Exports:** Inclusion and Finance each download all published UP observations for their displayed source tables, with original units/precision, source periods, raw markers, provenance, explicit omissions and the exact disclaimer/attribution. Do not download or alter the source workbook. Use lazy browser-side `write-excel-file` pinned to audit-clean 4.1.1; expose download failures.
- **Supersedes:** DEC-037's expandable chart-only report interface and its prohibition on downloads in these two sections. Other analytics, district factsheet and comparison behavior is unchanged.
- **Verification:** Source/index/header checks, actual XLSX round-trip, lint, types, formatting, task integrity and source-verified production build. Owner manual UI review and inherited acceptance gates remain open.

### DEC-039: Owner-supplied 2027–28 equity-planning evidence

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, DIST-005, DOC-006.
- **Context:** The owner supplied a December 2026 district-equity/PAB workbook and an AWP&B 2027–28 recommendation note, and requested that the Equity Planning page be updated from them.
- **Decision:** Add the workbook's top-15 district frequency count and the note's nine equity recommendation themes and reported PAB allocation/execution context to Equity Planning. Label the frequency as a count, not a score or composite index; retain the existing published-indicator explorer, Inclusion/Finance sections and availability disclosures unchanged.
- **Data and rights:** This is a page-level summary of the owner-supplied attachments, not a new dashboard observation feed or a source-workbook download. Attribute the source and disclose that the reported PAB figures should be checked against primary minutes before operational use. The owner authorization covers this local page update only; public redistribution rights remain unverified under OQ-006.
- **Verification:** Engineering checks and a production build; owner manual UI review remains pending.

### DEC-040: Equity card and district explorer presentation

- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, DIST-005, DOC-006.
- **Decision:** Keep the district indicator table and map on Equity Planning without district-factsheet navigation. Show gender-specific metrics in blue and pink, arrange the five parity levels in one desktop row, and label source-reported CMS expenditure averages. Remove the indicator-unavailability section; preserve individual missing values and export omissions.
- **Boundary notices:** At the owner's direction, remove the separate notice page and its footer link. Retain the copyright and permission notices in a collapsible footer section.
- **Boundary:** This changes presentation only, not source observations, exports or the existing public-rights and owner manual-review gates.

### DEC-041: Equity report tables and explorer layout

- **Related tasks:** LAYOUT-002, INCL-001.3, FIN-001.3, UI-002.3, DOC-006.
- **Decision:** Place the map explanation inside the map card, keep two responsive explorer cards, and present Inclusion and Finance card breakdowns as tables with reported totals last. Generalise the priority-count explanation and remove the requested explanatory copy.
- **Boundary:** Report values, periods, markers and exports are unchanged. The recommendation note remains a secondary source; primary PAB verification, redistribution rights and owner manual UI review remain open.

### DEC-042: Analytics Category dropdown and navigation cleanup

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-001.2, LAYOUT-002, FILTER-001.3, FILTER-001.4, EXPORT-003, DOC-006.
- **Decision:** Remove shared breadcrumbs and Back on every page. Replace analytics topic tabs with a Category dropdown immediately before Indicators; changing it navigates to that topic's defaults, matching the old links. Remove the analytics data-source header paragraph and the shared disabled PDF button/design-pending notice. CSV and nonempty Data notes remain; no PDF download handler is enabled.
- **Routing:** Read analytics `params` and `searchParams` beneath Suspense rather than opting out of instant navigations. Keep static topic generation and unknown-topic not-found behavior.
- **Boundary:** District inline topic tabs, observations, source metadata, footer attribution, CSV contents and XLSX exports are unchanged. Existing PDF/source/map gates and owner manual UI review remain open.

### DEC-043: Homepage map size and label readability

- **Related tasks:** HOME-003, LAYOUT-002, DOC-006.
- **Decision:** Increase the Home map height cap from 620px to 700px. Use bold Verdana labels without a white stroke or text shadow, choosing white text on the two darkest purple fills and navy elsewhere.
- **Boundary:** Scope sizing and typography to Home. Preserve district geometry, fills, data, factsheet links, keyboard/tooltip behavior and other map layouts. Owner manual UI review and inherited map/source/public-rights gates remain open.

### DEC-044: Simplify documentation entry points

- **Related tasks:** DOC-002, DOC-003, DOC-006, DIST-005.
- **Decision:** Use the index to navigate to the PRD, concise TRD including
  deployment, design overview and feature modules. Retire the separate equity
  plan after preserving page behavior and attachment provenance in its module.
- **Boundary:** Keep supporting acceptance, decisions, risks, source
  catalogues and required design/deployment records. No application or data
  acceptance is implied by documentation cleanup.

### DEC-045: Group source documentation

- **Related tasks:** DISC-001, DISC-004, DISC-005, DOC-006.
- **Decision:** Place the discovery, indicator inventory and coverage summaries
  under Data while retaining their historical evidence and task references.
- **Boundary:** No source catalogues, source workbooks or generated data change.

### DEC-046: Reorder School Profile filters

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FILTER-001.3, FILTER-001.4, DOC-006.
- **Decision:** On `/analytics/school-profile`, place Report Type first. For
  District reports, place Select District second, followed by Category,
  Indicators and Report Year. State reports omit the district selector.
- **Boundary:** Other analytics topics retain the DEC-028 filter order.
  Selection support, URL values, observations and exports are unchanged;
  owner manual UI review remains pending.

### DEC-047: Theme dropdowns and scrollbars

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FILTER-001.4, UI-002.1, DOC-006.
- **Decision:** Style select controls and customizable native select popovers
  with the dashboard palette, rounded surfaces, clear hover/selected states and
  themed scrollbars. Keep native select semantics and keyboard behavior, with
  native appearance as the fallback where customizable selects are unsupported.
- **Boundary:** Selection options, filter behavior and report data are
  unchanged. Owner manual visual, responsive and keyboard review remains open.

### DEC-048: Remove eyebrow paragraphs from pages

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Remove all `p.eyebrow` elements from page and factsheet headers,
  including loading fallbacks, while retaining page titles and substantive
  header content.
- **Boundary:** No page content beyond eyebrow paragraphs or page behavior
  changes. Owner visual and responsive review remains pending.

### DEC-049: Simplify Comparison result header

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** COMP-002.3, UI-002.1, DOC-006.
- **Decision:** Remove the Comparison header's portal-source and
  source-explanation paragraphs. Place CSV export controls beside the period
  pill, and center-align the no-selection/blocked notice.
- **Boundary:** Comparison rows, filter controls, source provenance in exports
  and matching behavior remain unchanged. Owner visual review remains open.

### DEC-050: Default Comparison to the UP reference

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** COMP-002.1, COMP-002.3, UI-002.1, DOC-006.
- **Decision:** Always include Uttar Pradesh as the Comparison reference and
  remove the Include Uttar Pradesh checkbox. Place Report Year immediately
  after Indicators; retain the selected year and UP reference when submitting
  district selections.
- **Boundary:** Users still select at least one and at most four districts
  before comparison results appear. Source compatibility and export provenance
  remain unchanged; owner visual review remains open.

### DEC-051: Two-column Inclusion cards without XLSX action

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** INCL-001.3, LAYOUT-002, DOC-006.
- **Decision:** Show Inclusion report cards in two columns at widths of 57rem
  and above, retaining one column on narrower screens. Remove the Inclusion
  section's Download XLSX action.
- **Boundary:** Finance layout and its XLSX action, report data, periods,
  markers and provenance remain unchanged. Owner visual review remains open.

### DEC-052: Three-column Finance card grid

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, DOC-006.
- **Decision:** Show Finance cards in three columns at widths of 80rem and
  above, two columns from 57rem, and one column on narrower screens. Retain the
  Finance XLSX action.
- **Supersedes:** DEC-051's statement that the Finance layout remained
  unchanged. Finance data, periods, markers and provenance remain unchanged;
  owner visual review remains open.

### DEC-053: Remove Finance XLSX action

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, DOC-006.
- **Decision:** Remove the Finance Download XLSX action from Equity Planning.
  Together with DEC-051, neither Inclusion nor Finance exposes a section XLSX
  action. Keep the Finance grid layout from DEC-052.
- **Supersedes:** DEC-038 and DEC-052 on user-visible XLSX availability only.
  Report cards, source data, periods, markers and provenance are unchanged;
  owner visual review remains open.

### DEC-054: Remove two Finance CMS cards

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, DOC-006.
- **Decision:** Remove the Finance cards for CMS Tables 10a and 10b from Equity
  Planning. Keep the remaining Finance and CMS report cards.
- **Boundary:** This changes only which cards appear on Equity Planning.
  Published observations and other routes remain unchanged; owner visual
  review remains open.

### DEC-055: Increase the district-values table height

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** DIST-005, LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Increase the district-values table's scroll viewport to a
  maximum of `min(40rem, 75vh)`, retaining its internal scrolling and sticky
  header.
- **Boundary:** District values, ordering and map behavior remain unchanged;
  owner visual review remains open.

### DEC-056: Remove the Inclusion gender-parity card

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** INCL-001.3, LAYOUT-002, DOC-006.
- **Decision:** Omit the Table 27 gender parity in enrolment card from the
  Equity Planning Inclusion section.
- **Boundary:** Published observations and other routes remain unchanged;
  owner visual review remains open.

### DEC-057: Horizontally scroll additional Finance cards

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** FIN-001.3, LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Preserve the existing responsive Finance first-row grid and
  show the additional CMS cards one at a time in a horizontal-scroll region.
- **Boundary:** Finance card content and published observations remain
  unchanged; owner visual review remains open.

### DEC-058: Place PAB signals in a horizontal row

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Place the eight PAB allocation and execution signal cards
  directly after the evidence introduction in one horizontally scrollable row.
- **Boundary:** Signal labels and values remain unchanged; owner visual review
  remains open.

### DEC-059: Wrap PAB signal cards into a grid

- **Date / owner:** 2026-12-10; project owner.
- **Related tasks:** LAYOUT-002, UI-002.1, DOC-006.
- **Decision:** Replace the PAB signals' horizontal scroller with a responsive
  grid showing six cards per row on wide screens; remaining cards wrap.
- **Supersedes:** DEC-058's horizontal presentation only.
- **Boundary:** Signal labels and values remain unchanged; owner visual review
  remains open.
