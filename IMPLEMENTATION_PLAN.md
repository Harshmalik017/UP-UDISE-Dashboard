# UP Equity Gaps & Planning: implementation plan

## Goal and scope

Help a non-technical reader find where education gaps are greatest, who is
affected and what the available data can establish.

- Keep Equity Planning on `/`. Start with 13 parameter-name cards and the 120-indicator context, then the Parameter/Indicator bottom-ten panel, focus summaries and Education gaps. The District priorities heading and section sidebar/mobile tabs are removed. Funding gaps remains gated on a verified finding. Preserve the existing main menu and `/equity-planning` redirect.
- Cover factual findings from both UNICEF files. Show past funding evidence only when it documents a gap in targeting, spending or delivery. Leave out recommendations, proposed actions, future spending and 2027–28 targets. Coverage means verified display, supporting reference or an explicit omission, not publishing raw worksheets.
- Treat UDISE+ as a supporting information page and data source, not a second design project. Keep its current UI, district factsheets, comparison rules, CSV behavior, disabled PDF state, and the absence of source workbook downloads. Add history only where it directly answers an equity planning question, and keep the new scrolling journey and styling on Equity Planning.
- Publish verified, rights-cleared content only. No internal preview, new global year filter, fabricated values, deployment claim, or unnecessary dependency. UP-versus-India is an educational benchmark for the same measure, not a nationwide dashboard.
- The baseline inventory and first local interactive Equity Planning slice are complete. The off-scope history implementation was rolled back to the committed baseline and saved separately for possible reuse. Attachment verification, full equity-gap coverage and eligible histories remain pending. Numbered work packages below are plan-local references, not a reinstatement of the retired `tasks/` system.

**Home follow-up (2026-12-16):** Work packages 5 and 8 now lead with a
four-measure transition/dropout brief. The explorer exposes registered girls' and boys' Grade 8
to 9 rates and PARAKH Language proficiency alongside Mathematics. This uses
the current dashboard payload only and does not complete the attachment
coverage work.

**Current vs. planned (2026-12-17):** Home now has the light-orange redesign,
visible focus maps, and a Parameter/Indicator panel covering all 120 non-ST
`Bottom10_Lists` rows in 13 source parameters. The supplied original equity
workbook was hash-verified before/after extraction; each list preserves its
source order and `Worse when` direction. A highlight map and table
replace the overview district picker and selected-district evidence.
The table now shows UP and district values from the same source code/sheet,
with source/period and header-inferred units retained in provenance. A caution
pill retains source direction without a repeated table column. The map is
read-only, with all ten names placed above/below their anchors using leader lines.
All 13 parameter maps have red highlights and on-map district labels, two cards
per wide-screen row; the hero cards show four per row. Rounded Base UI dropdowns
and edge-to-edge card headers match the warm theme. A complete district/parameter
matrix with red membership ticks, single-row selection and scroll clearing
appears above both retained breakdown tables.
The existing top-15 summary is split into stacked aspirational/other cards.
The numerically reconciled measures remain a separate verification subset;
61 matched selector entries now have fetched same-measure India values in
the heading for the owner's local inspection.
This current-status note supersedes the older navigation and subset-only
implementation descriptions below. The [coverage register](./memory-bank/Data/equity-coverage.md)
accounts for all 36 sheets and records what's displayed or still withheld.
Home Funding gaps awaits verified findings and clearance. Existing UDISE+
Finance reports are unchanged.

**Execution order:** Map and verify the findings from both files (2), starting
with why each district appears in bottom-ten lists. Build the new Home layout
and navigation using existing evidence (5 and 8), then add the verified gap
details and eligible funding findings (6). Add history or reporting-gap
details (3, 4 and 7) only where supported. Run release validation (9)
separately from owner UI acceptance.

## Repository findings

| Surface | Observed behavior and consequence |
| --- | --- |
| `src/app/page.tsx`, `src/app/equity-planning/page.tsx` | Home already renders the district selector, nine named-focus maps, top-15 evidence and a single-indicator explorer. The legacy route redirects to `/`. Extend these components; do not rebuild them. |
| `src/components/analytics-panel.tsx`, `src/components/history-chart.tsx` | The only `LineChart` implementation receives existing observations sorted by display string. It already breaks at explicit `null`, but never inserts absent expected periods, hides the x-axis, and discards marker/estimate details when mapping rows. It only renders a history with more than one row and a supported noncategorical selection. |
| `src/components/factsheet.tsx`, `inline-indicators.tsx`, `comparison-panel.tsx`, `series-views.tsx` | District topic reports share `AnalyticsPanel`. District PGI values are categorical; current factsheet code uses the partition, but no dedicated grade-history strip was found in the component trace. Comparison shows one source period at a time; it is not a trend and must remain a same-period comparison. |
| `src/app/udise-plus/page.tsx`, `equity-reports.tsx`, `equity-indicator-card.tsx` | State Inclusion/Finance are here, not on the Equity Planning page. Finance shows selected T37, T39 and T40 periods as cards; CMS tables are survey snapshots. Keep these supporting reports unchanged. |
| `src/lib/dashboard-types.ts`, `dashboard-data.ts`, `data/generated/dashboard/manifest.json` | The committed manifest marks T35 and T37–T40 as multiple-period families. District T35 has grades for 2022–23 through 2025–26; state T35 is a distribution of district grades, not one statewide grade. T37 covers 2005–06 through 2025–26; T38–T40 cover 2014–15 through 2022–23, with source-specific qualifiers. T40a is one 2022–23 period, CMS is Survey 2025, and PARAKH is Assessment 2024; none is an annual series. Keep `source_period`, `estimate_status`, raw marker, unit and geography distinct. |
| `src/app/layout.tsx`, `globals.css`, `app-navigation.tsx` | Reuse the current page shell, skip link, focus styles, reduced-motion support, responsive styles, Lucide icons, rounded surfaces and existing client/server split. Do not change global styles for other pages. |
| Source verification | Both UNICEF files are available outside the workspace. The workbook matches the hash in [equity-planning.md](./memory-bank/Modules/equity-planning.md); the Word file does not. The original core UDISE+ workbooks are absent. The committed publication payload can be checked independently, but this does not prove source reproducibility or publication rights. |

### Work package 1: baseline display inventory

| Surface | Verified baseline | Disposition |
| --- | --- | --- |
| Equity Planning (`/`) | District selector, nine named-focus maps, priority/PAB evidence and a single-indicator explorer; no linked section anchors or local About the data disclosure. | Preserve focus lists and caveats; follow the current layout in work packages 5 and 8. Do not add attachment-derived claims until work package 2 clears them. |
| Analytics history (`AnalyticsPanel`, `HistoryChart`) | Histories are formed by matching unit/type and a year-stripped header string, sorted by display period, and shown only for more than one row. The line chart hides its x-axis; mapped rows omit estimate and marker metadata, and absent expected periods are not inserted. | Leave supporting views unchanged. Use source-aware history only for an Equity Planning measure that needs it. |
| District PGI | The topic report offers source periods 2022-23 through 2025-26 as a selector. Values remain categorical; no chronological grade-history strip is present. | Keep the district factsheet unchanged. Any relevant PGI context shown in Equity Planning must keep categories as text and state distributions separate. |
| UDISE+ finance and CMS (`/udise-plus`) | T37, T39 and T40 cards show selected-period values; CMS cards are Survey 2025 snapshots. No T38 card is exposed. | Preserve cards and snapshots. The planned Home funding view has a different purpose: verified gaps in past approvals, spending or delivery. |
| Comparison (`/comparison`) | One source period is selected for a same-period comparison; Table/Chart views and CSV remain available. | Keep period matching, district limit, UP reference and exports unchanged; this is not a trend view. |
| District factsheets and exports | Factsheets expose topic Table/Chart tabs and CSV; PDF is unavailable. Raw source periods and no-data notices are visible. | Preserve factsheet behavior, CSV contract, source labels, disclaimer and the unavailable PDF state. No source workbook downloads. |
| Navigation and responsive shell | Main menu contains Home, UDISE+ and Compare districts. The mobile dialog opens and closes; global focus, forced-colour and reduced-motion styles already exist. | Keep the main menu and legacy redirect. Limit new journey styling to Equity Planning. |

Baseline checks on 2026-12-16: `npm run build:vercel` verified 124,755 observations across 104 partitions and built 84 routes. Production responses returned 200 for `/`, `/equity-planning`, `/udise-plus`, `/comparison`, `/districts/dist-bahraich` and `/districts/dist-ambedkar-nagar`. Browser checks confirmed the mobile menu and Table/Chart switching on a district PGI report. Source regeneration, owner manual review and release acceptance remain separate gates.

## Coverage map for the two attachments

Every listed sheet gets a row in the implementation coverage register, with the displayed destination, source/period, direct or derived status, and a reason for anything omitted. For the 128 ranked indicators, map every row to a verified result, supporting detail or an explicit omission. Do not put 128 choices in the initial selector.

| Destination | Workbook sheets and Word content |
| --- | --- |
| District overview | `State_Context` (comparable UP/India trends and group context); `PGI_2025-26` (district scores/grades and separate state context); `Bottom10_Lists`; `Vulnerability_Frequency`. Word: state context, recurring-priority districts and the main regional concentrations. |
| Equity gaps: learning and progression | `R01_Learning`, `R02_Learning_Gen_Loc_Mgmt`, `R03_Learning_Social`, `R04_Transition`, `R05_Dropout_Retention`, `R06_Gender`. Word: learning, secondary access, dropout/retention and gender equity. |
| Equity gaps: groups and school conditions | `R07_SC`, `R08_ST`, `R09_Muslim_Minority`, `R10_CWSN`, `R11_Infrastructure`, `R12_Digital`, `R13_Teachers`, `R14_Access_ECCE_Poverty`, `R15_KGBV_Girls`, `R16_IE_Teachers`. Word: social groups, disability, infrastructure/digital, teacher availability, and early childhood. Use only verified gap evidence, not programme allocations. |
| Funding gaps, if verified | `PAB_Overview`, `PAB_Components`, `PAB_Equity_Lines`, `PAB_Spillover_Key`, `PAB26_Overview`, `PAB26_Components`, `PAB26_SubComponents`, `PAB26_Equity_Lines`, `PAB26_Spillover_Progress`, `PAB26_Key_Issues`, `PAB26_District_Alloc`, `Equity_PAB_Linkage`. Word: factual evidence behind the funding findings only. Include a past funding figure only when it helps explain a documented gap. |
| Introduction and evidence notes | `Overview`, `Data_Gaps_Proxies`, `Master_Data`, `Sources`. Put methods, definitions, availability and references beside the relevant evidence; independently verify underlying values and keep raw working sheets out of public assets. |
| Outside Home scope | Word recommendations, cross-cutting actions and 2027–28 targets; workbook proposals that do not document a past gap. Record why these were omitted. |

## 1. Lock requirements and finish the display inventory

**Objective:** Establish an auditable baseline and preserve behavior. **Depends on:** implementation approval. **Status:** complete (2026-12-16); scope and inventory recorded above and in [PRD.md](./memory-bank/PRD.md) and [ChangeLog.md](./memory-bank/ChangeLog.md).

**Inspect:** `memory-bank/{PRD,TRD,DESIGN,ChangeLog}.md`, `memory-bank/Modules/{equity-planning,finance,pgi,district-factsheet,comparison,reports}.md`, `src/app/{page,layout}.tsx`, district route, navigation, analytics, finance and comparison components. Read the relevant installed Next.js App Router and server/client guides before changing code.

**Modify:** record the approved scope in [PRD.md](./memory-bank/PRD.md) and [ChangeLog.md](./memory-bank/ChangeLog.md) without calling it implemented.

1.1 Inventory pages, active links, CSS selectors, chart render paths, table alternatives, navigation/scroll behavior and dependencies. Include static snapshots and source-period filters in the inventory so they are not accidentally converted into time series. Verify which finance and PGI detail views are actually reachable in the existing UI.

1.2 Capture baseline outputs for `/`, `/equity-planning`, `/udise-plus`, `/comparison`, and at least one named priority district and one district not named in the focus summaries. Record current table/chart switching, mobile menu, source labels and export behavior.

1.3 Record intended changes to earlier presentation decisions. Transition comparisons are in scope; indicative targets are not. Keep methodology on Home rather than creating a standalone route. Add a verified India benchmark only as a narrow exception to the UP-only product scope, never an India map or substitute for missing district data.

**Output and acceptance:** every historical display has a disposition (change, keep categorical, or keep as a snapshot), and scope boundaries have a recorded decision. **Checks:** the publication build and six route responses passed; the mobile menu and district Table/Chart tabs were interacted with in the browser. No dependency changes.

## 2. Verify evidence and create the coverage register

**Objective:** Make all attachment content traceable while protecting the published observation contract. **Depends on:** 1. **Status:** sheet-level register and first matched subset complete; remaining findings await verification and release permission.

**Inspect:** `memory-bank/Data/{table-inventory.csv,indicator-registry.csv,source-files.md}`, `memory-bank/Modules/equity-planning.md`, `data/generated/coverage-support.json`, `pipeline/{source_integrity,build_dashboard_data,validate_indicator_periods}.py`, `src/lib/{dashboard-data,equity-data}.ts`, both supplied attachments and primary PAB/UDISE+/PARAKH/PGI evidence as appropriate.

**Create:** `memory-bank/Data/equity-coverage.md` for the register and provenance; a small, separate `src/data/equity-planning-evidence.json` only for cleared findings that cannot be represented by an existing observation. Validate this allowlisted payload and exclude raw attachments or unverified rows. **Modify:** `src/lib/equity-data.ts` only as needed for validated selection and evidence access; do not edit the existing generated partitions by hand.

2.1 Hash source files before and after read-only work. Reconfirm which Word revision is authoritative; do not overwrite the recorded hash or publish newly derived Word claims until the owner confirms the revision. Verify factual funding gaps against primary PAB minutes and relevant annexures, including Annexure IV for district approvals. Record distinct rights and release decisions.

2.2 For each of 36 sheets and every ranked indicator, track destination, registered binding or source locator, period, grain, dimensions, unit/denominator, direction of rank, coverage, verification and disposition. Reuse an existing canonical binding when the measure matches. For attachment-only measures without an accepted binding, record provenance and resolve registration or use approved explanatory evidence only; do not mint a dashboard indicator ID or treat the attachment as a new observation feed. Verify formula results against their inputs/primary source; do not trust cached rank results alone.

2.3 Preserve comparison restrictions: district SC/ST/Muslim transition and dropout proxies are not direct rates; show actual group rates at state level only. Document limited ranking coverage (17 districts for ST, 69 for Muslim/minority in this workbook), sample and anomaly flags, and the exclusion of ST indicators from the 120-indicator frequency count. Validate ties and denominators before reproducing rankings. Do not treat the public-school share proxy as measured poverty.

2.4 Label estimates of girls at risk of not entering Class 9 as estimates and KGBV vacancies as state-level where reported only for the state. Omit proposed teacher-training allocations. Do not publish district vacancy or training results that do not exist. Reconcile conflicting periods, definitions and counts; mark unresolved values explicitly.

**Read-only review (2026-12-16):** Confirmed 36 sheets and 128 ranked
indicators. Recounting cached bottom-ten appearances for the 120 indicators
excluding ST reproduced the frequency totals for all 75 districts. This
checks internal consistency, not formula inputs, rank eligibility or
publication rights. Both files remained unchanged. The workbook matches its
recorded digest; the supplied Word revision still does not. Prioritize a
verified frequency breakdown and the 2026–27 Annexure IV needs-to-approvals
comparison before expanding historical views.

**Output and acceptance:** all 36 sheets and factual findings from the Word note are accounted for; every displayed result is source-linked and cleared, and omissions have a reason. **Checks:** approved claims reconcile to their source; source hashes match; representative district join, cohort proxy, rank direction and finance denominator tests. Gate new content separately from working UI/engineering checks.

## 3. Build the timeline and coverage model

**Objective:** Distinguish a missing observation from a zero, a non-applicable period, an explicit incomplete report, and a period that was never expected. **Depends on:** 5 for selection of planning questions and 2 for new evidence. **Status:** pending for Equity Planning; the earlier supporting-page implementation was rolled back.

**Inspect:** `src/lib/{dashboard-types,catalogue,equity-data}.ts`, published period metadata and `pipeline/test_indicator_periods.py`. **Create if needed:** `src/lib/history-series.ts` and focused `pipeline/test_history_series.mjs`; adapt reviewed parts of the archived implementation only for selected equity measures. Do not change the supporting analytics call sites.

3.1 Group by confirmed source family/workbook, measure, geography, definition, unit and dimension tuple. Replace header-string stripping as the sole compatibility check with explicit mapping for supported series; normalize dimensions consistently. Use a numeric ordinal for genuine single-year or financial-year periods; keep the legal/source display label and qualify any estimate. Flag unknown formats, duplicates or unit/definition breaks; never guess or silently merge same-year actuals with estimates.

3.2 Use a reviewed expected period window and cadence for numeric annually published series and categorical PGI histories. Insert missing slots only when cadence and range are substantiated. Do not create annual dots for assessment, survey or irregular releases. Where cadence is unknown, show reported periods, state that coverage cannot be assessed, and do not invent a denominator.

3.3 Use separate availability and estimate metadata. Distinguish numeric reported zero from an absent row or an unresolved raw marker; classify a marker as not applicable or a period as incomplete only with authoritative evidence. Keep numeric incomplete or estimate values visible separately, not on the confirmed actual line. Keep raw tokens and canonical export rows unchanged; synthetic slots are view-only. A period pending verification is not a zero or an inferred reporting failure.

3.4 Compute summaries from the same slots: expected and reported counts, missing/incomplete counts, latest reported period, contiguous gap spans with the adjacent reported observations. Exclude confirmed non-applicable slots from applicable coverage; report incomplete separately. Use the exact counts and longest missing run to explain extent; only add low/moderate/significant labels if a documented and approved threshold exists. Do not rank districts by data gaps unless their denominators and scopes match.

**Output and acceptance:** one chronological, typed, source-aware view model for relevant equity figures. Test shuffled input, declared-range gaps, raw markers, zero, not-applicable and incomplete statuses, unknown cadence, duplicates and incompatible contexts.

## 4. Update historical displays

**Objective:** Make gaps in eligible Equity Planning histories legible without claiming unsupported change. **Depends on:** 3. **Status:** pending for Equity Planning; no supporting-page redesign is in scope.

**Inspect for reuse:** `src/components/{history-chart,copy-chart-button}.tsx`. **Create or adapt:** an Equity Planning history view only when the selected measure supports it, without changing how existing routes render.

4.1 Use a visible chronological axis, interval-aware ticks at narrow widths, an explicit unit, and `connectNulls={false}` with null placeholders on the confirmed series. Keep estimates as clearly distinct markers and incomplete reports out of the continuous actual line. Use a visible gap-span annotation, never a dashed bridge suggesting an interpolated value.

4.2 Make absent/partial years inspectable even when Recharts has no default payload. Use custom tooltip content keyed by selected slot with null filtering disabled where supported, and pair the chart with a keyboard-accessible history table/status controls so no information depends on SVG hover. Include year, value or status, estimate type, source note when evidenced, and last/next reported point across the gap. Handle all-missing or one-reported-point series with plain language rather than reading a nonexistent first row or making a trend claim.

4.3 Prioritize verified historical movement in outcomes such as transition and dropout when the geography, definition and unit match. Show a period comparison rather than an annual trend when only endpoints are available. Keep PGI grades categorical and separate from state scores. Leave supporting UDISE+ history, district factsheets and same-period comparison intact.

4.4 Preserve copy-chart output and attribution and keep the raw CSV unchanged. Ensure labels and gap cues survive chart image capture, and expose any existing capture failure through the current feedback path.

**Output and acceptance:** annual gaps are visible, years remain inspectable by keyboard, numeric zero plots at zero, no line crosses a missing/incomplete slot, and categorical grades are not converted to numbers. **Checks:** chart/history table parity, zero and estimate tooltips, multiple consecutive gaps, small-screen labels, and copy-chart/CSV regression.

## 5. Organize Equity Planning and improve the story

**Objective:** Deliver the primary interactive dashboard with existing verified data first. **Depends on:** 1; new attachment-derived results depend on 2, and eligible historical details can follow in 3 and 4. **Status:** expanded local slice implemented; full evidence coverage and owner acceptance pending.

Implemented: two native section anchors, separate district selections for
District priorities and the explorer, read-only focus maps, and a searchable
75-district breakdown of the nine focus lists. The explorer opens with Grade 8 to 9 transition, followed
by primary, upper-primary and secondary dropout. Numeric comparisons use the
same registered binding, dimensions, period and unit for district and UP;
percentage differences are percentage points. PGI stays categorical, without a
statewide district grade. Added 14 explorer measures and selected-district
results for 22 matched bottom-ten measures. Existing priority summaries are not newly verified
evidence; Home currently has no funding section.

Still pending: per-theme contributions to the 120-indicator count,
remaining bottom-ten lists, full attachment verification,
additional learning/group detail panels and India benchmarks beyond the 61
source-matched entries. The searchable
theme breakdown is not a substitute for the original frequency/ranking tables.

**Inspect/modify:** the Home route, its district planning, explorer and priority
evidence components, and the equity data loader. Keep existing main navigation
and the legacy redirect unchanged unless a regression requires a focused fix.

5.1 Use button-styled section links that stay visible during scroll (see 8). Keep `#district-overview` and `#equity-gaps` working; add `#funding-gaps` only when verified findings are shown. Keep all sections visible in the page; no accordions or content hidden behind tabs. Keep district selection local to its section, and do not allow selection from theme-map cards. Verify deep links, back/forward and no-script access. Do not ship raw workbooks to the browser.

5.2 Keep the nine focus maps, but identify them as selected focus lists, not complete district assessments. Make the top-15 frequency interpretable with a per-theme breakdown, counts and applicable denominators; expose a searchable all-district breakdown and indicator-wise bottom-ten details. A district not named in the summaries is not a district with no need.

5.3 Use short titles and put the main finding first. Label the measure, group, period, unit and comparable reference; skip generic explanatory subtitles. Cite a source once per group of cards that share it, and mark exceptions where a different source or period is used. Separate measured equity gaps from missing data. Compare UP with India only for verified same-period, same-definition measures, never as district fallback. Compare nonadjacent years only as endpoints, not as a continuous trend or a cause.

5.4 Group Education gaps in this order: Progression (start with Class 8→9 and dropout by stage); Learning; Gender and social groups; Disability access; Teachers; Facilities and digital access; Preschool. Show PARAKH Language and Mathematics separately, distinguish average scores from proficiency, and label grades as one assessment, not a trend. Put plain labels such as “Reported”, “Indirect measure”, “Estimate”, “Not available” or “Not applicable” next to the figure when needed. Keep definitions and coverage next to the relevant evidence.

**Output and acceptance:** opening view answers where/why a district is flagged; every topic has a clear destination; links and district selection remain coherent. **Checks:** named/unnamed district, unavailable subgroup, coverage denominator, same-definition benchmark and direct-vs-proxy labels.

## 6. Show verified funding gaps only

**Objective:** Show where past funding or delivery fell short, without showing recommendations. **Depends on:** 2 for evidence and 5 for section structure. **Status:** planned, gated on primary-source verification.

6.1 Organize by **Approvals vs. need**, **Spending vs. approved budget**, and **Completed vs. approved work**. Include carry-over or surrendered amounts where they explain a verified gap. Label the period, unit, and denominator for every comparison. Never present an approval as money spent or work completed, or a budget estimate as actual spending.

6.2 Reconcile 2026–27 district approvals against Annexure IV and show compatible need indicators alongside approved counts, with units per 100 State Government schools where supported. Label the period for the need measure as well as the approval. Distinguish zero approvals for a specific activity from unavailable evidence. If only state totals exist, label them as state totals. Do not infer why a district got an allocation or claim it received no funding based on one approval line.

6.3 Show each eligible finding as **Gap → supporting figures → period and source**. Omit proposed actions, targets and future allocations. If none of the findings is ready, omit both the section and its navigation link; keep the verification status in the coverage register.

**Output and acceptance:** every funding card identifies a documented gap;
its figures reconcile to official records and distinguish approved, spent
and completed. Check district joins, periods, amounts, denominators, and zero
versus unavailable. No recommendations or restored Funding & actions panel.

## 7. Build the vertical reporting-gap journey

**Objective:** Provide secondary reporting context for a reader exploring a specific equity gap, without making missing-data coverage the main dashboard story. **Depends on:** 3, 4 and 5. **Status:** pending; show simple availability notes first when no comparable history is available.

**Create:** `src/components/equity-coverage-journey.tsx`; if needed, a small client component for active-section observation. **Modify:** `src/app/page.tsx` and the Equity Planning section styles in `src/app/globals.css`.

7.1 Nest a connected ordered list in Equity gaps: **Data available → Timeline → Missing periods → How large are the reporting gaps? → Indicators/groups affected → What we can conclude → Coverage and sources**. Show a comparable area/category comparison only when definitions and expected coverage match; otherwise explain why it isn't shown.

7.2 Use semantic headings and anchor links. Keep all milestones visible without JavaScript; use IntersectionObserver only to enhance active styling and apply a subtle one-time transition. Do not move focus when scrolling or hide content pending animation. Use text/icons in addition to colour and distinguish extent from the seriousness of an equity outcome.

7.3 Use a narrow-screen vertical rail with single-column content and wrap labels. Disable animation under reduced motion; provide understandable forced-colour treatment. Reuse the normalized series view and its coverage metadata instead of creating a second independent coverage calculation.

**Output and acceptance:** the story is understandable without motion or hover, the same data powers chart and text, and missing cadence leads to an honest explanation. **Checks:** top-to-bottom reading, keyboard anchor navigation, no-script, reduced motion, narrow layout and no false gap grades.

## 8. Design the light-orange Home dashboard

**Objective:** Make Home easy to scan and navigate without changing supporting
pages. **Depends on:** 5 for section structure. **Status:** implemented
locally; manual UI acceptance pending.

The page-local wrapper scopes section links, comparison surfaces and selection
cues. Go to Top uses a real heading link in the sticky section navigation,
rather than a floating button. It appears at one
viewport of scroll, restores heading focus and respects reduced motion.
The reporting-gap journey is not yet implemented.

No-script verification exposed the inherited root loading boundary hiding the
page behind a streaming placeholder. Loading fallbacks now live at the
supporting route segments and reuse one component; the static home page has
no loading boundary. Supporting pages retain their loading message.

**Inspect/modify:** Home and its existing cards, controls and styles. Follow the
[Home design](./memory-bank/DESIGN.md#light-orange-home-design) and reuse
the existing UI patterns.

8.1 Use a light-orange palette: a warm off-white background, pale peach
accents, deep charcoal text and dark burnt-orange primary actions. Use
subtle clay-style rounded cards with soft shadows for key findings. Reserve
frosted glass for navigation, with a solid fallback. Keep charts, tables
and dense notes on opaque surfaces. Give related topics consistent accent
colours; use text, legends and icons so colour is never the only cue.

8.2 Use a side rail that stays visible as the main page scrolls on desktop.
On smaller screens, use a compact sticky section bar with the same order.
Clearly mark the current section. Style navigation links and action buttons
as labelled controls, not underlined actions; keep the appropriate keyboard
behavior for each. Keep focus maps, district breakdowns and evidence notes
visible in their sections. Preserve Go to Top only where it can coexist
without overlap, with heading focus restored after activation.

8.3 Use small, one-time SVG animations only to explain a relationship, such
as a diagram showing the move from Grade 8 to Grade 9. Keep the static
version fully readable; disable animation for reduced motion. Do not animate
reported values, change chart scales through motion, or require hover to
understand an indicator. Retain readable district names on phones and wrap
long names at word boundaries.

8.4 Verify at 320, 768, 1280 and 1440 CSS pixels and at zoom. Check that
navigation stays visible without covering headings or keyboard focus; touch
controls are at least 44 px high; the page has no horizontal overflow; and
wide tables scroll in a labelled region. Test keyboard, screen reader names,
forced colours, reduced motion, and contrast against both normal and fallback
surfaces (4.5:1 for normal text, 3:1 for essential non-text cues as applicable).

**Output and acceptance:** A first-time visitor can find a district, see why
it is flagged, open the related evidence, and tell what is missing without
instructions, hover, or expanding a section. Visual changes stay on Home.

## 9. Verify, document, and decide release readiness

**Objective:** Validate exact behavior and record any remaining blocker. **Depends on:** 2, 5 and 8, plus 4, 6 and 7 for any of their features included in the release. **Status:** local Home checks passed; full evidence, source and owner acceptance remain open.

**Inspect/modify:** `memory-bank/{PRD,TRD,DESIGN,ChangeLog}.md`, `memory-bank/Modules/{equity-planning,finance,pgi}.md`, `memory-bank/Data/equity-coverage.md`, and root `IMPLEMENTATION_PLAN.md`. **Create:** no additional tracking files; add only targeted regression fixtures/tests in the existing verification areas.

9.1 Run focused tests for the equity data and interactions changed in each slice, plus existing period, publication and contrast tests as applicable. Run `npm run lint`, `npm run typecheck`, `npm run format:check`, and `npm run data:test`. Fix issues introduced by the work and rerun affected checks. Record actual outputs, blockers and changed files in the implementation record.

9.2 Run `npm run build:vercel` to verify the committed dashboard payload and application build. Run `npm run build` only when the original authorized hash-matching source workbooks and required staging inputs are available; record a blocked gate if not. Do not substitute publication verification for original-workbook validation or hosting verification.

9.3 Smoke-test a production build on named and unnamed district cases and every affected route. Check browser console/network for hydration, assets, chart rendering and runtime errors. Record technical checks separately from the owner's required manual visual, responsive, keyboard and accessibility acceptance. Verify raw CSV, missing markers, output attribution and disclaimers are unchanged.

9.4 Audit all 36 sheet outcomes and the factual findings from the Word note. Confirm that recommendations, proposed actions and targets are absent and that any funding shown documents a verified gap. Record unresolved document revision, source rights, semantic checks, relevant primary PAB reconciliation and owner acceptance in the PRD open-gates register. Update current status and changelog only with evidence, not expectation.

**Output and acceptance:** passing engineering checks where prerequisites exist, a coverage register with no unaccounted sheets, documented omissions instead of invented metrics, and an explicit release decision. A plan or build alone does not certify publication.

### First-slice verification (2026-12-16)

- Lint, typecheck and source formatting pass. Five comparison regression tests
  and four existing publication/deployment tests pass. Tests cover zero,
  raw markers, missing references, incompatible context and categorical PGI.
- `npm run build:vercel` verifies 124,755 observations across 104 partitions
  and builds 84 routes. Seven production route requests pass, including
  named/unnamed district factsheets, the legacy redirect and licences.
- Automated production browser checks pass for shared selection from the
  dropdown, keyboard map and table, named/unnamed districts, the 75-district
  search/empty state, all 19 indicator choices, PGI's categorical omission,
  native section back/forward navigation and no-script anchors/disclosure/
  initial 75-row table. No runtime or HTTP errors were observed during the
  19-choice check.
- At 320, 768, 1280 and 1440 px, automated checks found no body horizontal
  overflow. Go to Top is hidden below one viewport and visible above it,
  restores heading focus and measures more than 44 px high under reduced
  motion. These checks do not replace owner UI/accessibility acceptance.
- `npm run data:test`: 70 run, 67 pass, three error because the original
  workbooks are absent. Source-verified generation/build remain blocked;
  no source/generated observations or dependencies were changed.
- Full release validation remains pending the evidence, rights and owner
  acceptance gates. This is not completion of work packages 2–9.

### Home redesign verification (2026-12-17)

- Lint, typecheck, formatting, and ten focused ranking/comparison and
  publication tests passed. `npm run build:vercel` verified 124,755 published
  observations across 104 partitions and generated 84 routes.
- Inspected the generated Home HTML without a browser: three section links
  have matching targets, 38 indicator choices and nine focus maps are
  rendered, and no section is collapsed or shows unverified funding data.
- Reconciled all 75 district values, UP references and exact ordered bottom
  tens for 21 distinct measures and three duplicate workbook rows. The
  equity workbook hash matched before and after. The original UDISE+
  workbooks remain absent; full source regeneration was not run.
- No browser or manual UI testing was performed for this redesign. Visual,
  responsive, keyboard, motion and accessibility review remains with the owner.
