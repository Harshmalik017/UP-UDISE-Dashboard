# December 2026: dashboard, Equity Planning, and sign-in iterations

Historical record. For current behavior and open gates, start at the [index](../index.md).

## Entry 85: Consolidate Memory Bank records (DOC-011)

**Status:** Completed. This documentation change does not modify application code, source workbooks or generated observations.

- Consolidated implementation status, acceptance criteria, risks, issues and open questions into the PRD.
- Merged all eleven design documents into the single [design reference](../DESIGN.md).
- Preserved the full historical decision register above and updated the index, operating instructions, README and task references.
- Removed the redundant standalone records and design directory after preserving their content; task sheets were regenerated from the canonical register.

## Entry 86: Retire task tracking

**Status:** Completed at the owner's request.

- Removed the complete `tasks/` directory, including the canonical task register, rendered master view, renderer, tests and local cache.
- Updated the operating instructions, README, Memory Bank index, PRD, TRD and module references. Historical task-file links now point to this retirement record.
- Retired the task-register portions of AC-005, AC-006 and NFR-015. Task IDs and task-area labels in earlier records remain historical only.
- No application code, source workbooks or dashboard observations were changed.

## Entry 87: Remove standalone Indicators pages

**Status:** Implemented locally; owner manual UI review remains open.

- Removed all standalone Indicators category routes, their main navigation
  link and the former Inclusion/Finance redirects from those routes.
- Retained inline district factsheet topic reports, Comparison and Equity
  Planning. Published observations and source provenance are unchanged.
- Updated the current product, routing, navigation and design documentation.

## Entry 88: Stack additional Finance reports

**Status:** Implemented locally; owner manual UI review remains open.

- Replaced the horizontally scrollable Finance CMS continuation with a
  single-column list so Household spending per student, School expenditure by
  school type, and Household spending by expense each appear on their own row.
- Kept the Finance first-row responsive grid and the individual table scroll
  regions unchanged. Published observations and source provenance are
  unchanged (DEC-060).

### DEC-060: Stack additional Finance reports

- **Date / owner:** 2026-12-10; project owner.
- **Decision:** Preserve the Finance first-row responsive grid and display each
  additional CMS report on its own row rather than in a horizontal carousel.
- **Supersedes:** DEC-057's horizontal presentation only.
- **Boundary:** Report content, table-level scrolling and published
  observations remain unchanged; owner manual UI review remains open.

## Entry 89: Move Equity reports to Home

**Status:** Implemented locally; owner manual UI review remains open.

- Moved the Inclusion and Finance reports to Home above Data Sources; Equity
  Planning retains its district map, explorer and evidence sections.
- Placed the Home district selector beside the map heading and removed the
  school-count overview's CSV action. Other export controls are unchanged.
- Reused the existing report rendering and data-selection logic without
  changing observation values or source provenance (DEC-061).

### DEC-061: Place Inclusion and Finance reports on Home

- **Date / owner:** 2026-12-10; project owner.
- **Decision:** Display the Inclusion and Finance report sections on Home above
  Data Sources instead of on the Equity Planning page. Keep the district
  selector in the map heading row and remove the school-count overview CSV
  action.
- **Boundary:** Report content, source bindings, published observations and
  factsheet exports remain unchanged; owner manual UI review remains open.

## Entry 90: Expand Equity Planning evidence

**Status:** Implemented locally; owner manual UI review remains open.

- Added reported Class 8-to-9 transition comparisons, five indicative planning
  targets, and six cross-cutting implementation actions to the existing
  district-frequency, PAB-signal and nine-theme evidence.
- Clarified the indicator-count methodology, year differences, proxy measures,
  source data gaps and the need to verify PAB figures against primary minutes.
- Kept attachment-derived material as a planning summary, separate from the
  generated observation feed. No source workbook or published observation was
  changed.
- Updated the Equity Planning module and current implementation status.
- Verification: lint, TypeScript, formatting and the publication-verified
  production build passed. The rendered Equity Planning page showed the new
  transition, targets and cross-cutting sections. Owner manual visual,
  responsive, keyboard and accessibility review remains open.

### DEC-062: Expand attachment-based Equity Planning evidence

- **Date / owner:** 2026-12-10; owner request.
- **Decision:** Present transition-group comparisons, indicative targets and
  cross-cutting actions alongside the existing district priorities, PAB
  context and nine recommendation themes.
- **Boundary:** Label targets as indicative, distinguish source periods, retain
  proxy/data-gap and primary-verification caveats, and do not treat attachment
  summaries as generated dashboard observations. Public redistribution rights
  and owner manual UI review remain open.

## Entry 91: Make Equity Planning easier to explore

**Status:** Implemented locally; owner manual UI review remains open.

- Added in-page navigation and icon-led tinted cards for planning signals,
  transition rates, targets and actions; made expandable focus districts more
  discoverable and the priority table keyboard-scrollable.
- Kept source figures, caveats, district links, the map and explorer unchanged.
- Verification: lint, typecheck, formatting, publication-verified production
  build and production HTTP content checks passed. Card icon, body and value
  colour pairs measured at least 5.47:1. Owner manual visual, responsive,
  keyboard and accessibility review remains open.

## Entry 92: Make Equity Planning the landing page

**Status:** Implemented locally; owner manual UI review remains open.

- Moved the former Home dashboard to `/udise-plus`, made Equity Planning the
  landing page and redirected its former route to Home.
- Added district selection and nine theme maps based on the existing named
  focus groups. Selection shows matching theme-level actions and the relevant
  group labels; unnamed districts have an explicit omission message.
- Reused the approved illustrative boundaries and existing recommendation
  summaries, retaining source, proxy and verification limitations. No source
  observations were changed.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks covered all nine maps, 75 selectable districts,
  keyboard selection, an unnamed district, a theme-map click and mobile page
  width. The legacy redirect and UDISE+ route returned the expected responses.
  Source-verified regeneration and owner manual UI review remain open.

## Entry 93: Refine recommendation theme maps

**Status:** Implemented locally; owner manual UI review remains open.

- Set the theme-map grid to three cards on wide screens, added shared theme
  icons and district-count pills, and displayed named districts as small pills.
- Removed per-card legends and the section subtitle; the main map legend and
  source limitations remain. District lists and map highlighting are unchanged.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks verified three, two and one columns at desktop,
  intermediate and mobile widths, respectively; district counts matched
  visible pills on all nine cards, the main legend remained and map selection
  worked. Source-verified regeneration and owner manual UI review remain open.

## Entry 94: Simplify district planning presentation

**Status:** Implemented locally; owner manual UI review remains open.

- Set five planning target cards per row on wide screens and filled the
  quick links with distinct theme colours.
- Removed the requested hero and district-map hints and map legend. Map
  district labels still identify named districts, and the source note retains
  the illustrative-boundary caveat.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks verified five, two and one target columns at wide,
  intermediate and mobile widths, filled quick links, map selection and the
  retained boundary caveat. Source regeneration and owner UI review remain open.

## Entry 95: Fix district map hydration

**Status:** Implemented locally; owner manual UI review remains open.

- Rendered each map district title as a single string so the server and client
  produce matching SVG title content, retaining the named-district description.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. A clean development-browser load reported no console or runtime
  errors; named and unnamed district titles and map selection were verified.
  Source regeneration and owner manual UI review remain open.

## Entry 98: Match theme map card colours

**Status:** Implemented locally; owner manual UI review remains open.

- Matched each theme card heading and outlined district pills to its map
  highlight, with a lightly tinted card background.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks confirmed matching colours across all nine cards,
  heading and pill text contrast of at least 4.5:1, and no desktop or mobile
  page overflow. Owner manual UI review remains open.

## Entry 97: Refine selected district recommendations

**Status:** Implemented locally; owner manual UI review remains open.

- Aligned the district selector with its section heading and added a count pill
  beside the selected district name.
- Displayed district actions in responsive two-column cards with their existing
  theme icons and matching map colours. Retained the proposal caveat in the
  theme-map source note.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks covered the aligned selector, count and theme icons,
  two desktop columns, one mobile column and the unnamed-district state.
  Source regeneration and owner manual UI review remain open.

## Entry 96: Consolidate equity theme recommendations

**Status:** Implemented locally; owner manual UI review remains open.

- Removed the duplicate actions-by-theme section and placed each theme's action
  on its existing map card. District selection retains matching group labels.
- Assigned each theme map a distinct highlight colour; district lists and
  underlying focus groups remain unchanged.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks confirmed nine distinct map colours, matching district
  counts and lists, actions and district selection at desktop and mobile widths.
  Source regeneration and owner manual UI review remain open.

## Entry 99: Simplify equity planning evidence

**Status:** Implemented locally; owner manual UI review remains open.

- Replaced the Gender equity heart with a two-person male-and-female icon and
  changed its coordinated theme colour to warm yellow.
- Removed the Class 8-to-9 transition comparison, indicative planning targets
  and evidence-intro paragraph, while retaining the other planning content.
- Verification: lint, typecheck, formatting and the publication-verified
  production build passed. Browser checks confirmed the warm-yellow gender card,
  two-person icon, 5.72:1 heading contrast, removal of the requested content
  and retention of the cross-cutting actions. Owner manual UI review remains
  open.

## Entry 100: Focus district selection on equity gaps

**Status:** Implemented locally; owner manual UI review remains open.

- Removed the four home-page quick links and the visible planning-indicator
  label while retaining an accessible name for the selector.
- Reframed selected-district cards around the existing named focus groups as
  equity gaps, replacing the recommendation count with a theme count and
  removing action text from that panel. Theme-map recommendations remain.
- Verification: lint, typecheck, formatting and the publication-verified
  production build passed. Browser checks covered a named and an unnamed
  district, retained theme-map actions, and the accessible indicator selector.
  Source regeneration and owner manual UI review remain open.

## Entry 101: Refine equity maps and district priorities

**Status:** Implemented locally; owner manual UI review remains open.

- Removed theme-map recommendation text and the map-section note; retained
  source, omission and boundary caveats with the evidence attribution.
- Added an indicator-map legend distinguishing numeric values, categorical
  grades and missing data, and changed the priority district table to
  non-link pills retaining counts and aspirational status.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks covered numeric and categorical legends, all 15
  district counts and statuses, district selection and the nine theme cards.
  Source regeneration and owner manual UI review remain open.

## Entry 102: Refine equity evidence layout

**Status:** Implemented locally; owner manual UI review remains open.

- Removed the indicator legend's boundary label while retaining the page's
  illustrative-boundary caveat. Shortened the priority-district heading hint;
  methodological details remain in the equity module.

## Entry 103: Start the approved implementation plan

**Date:** 2026-12-16. **Status:** Work package 1 complete; engineering work not yet implemented.

- Recorded the approved Equity Planning journey, the local About the data disclosure, and the narrowly scoped same-measure UP-versus-India benchmark exception in the [PRD](../PRD.md). The exception does not permit an India dashboard, map, general comparison or district-value fallback.
- Completed the display inventory in IMPLEMENTATION_PLAN.md (since removed): analytics histories are the change target; PGI remains categorical; finance/CMS and the existing explorer are snapshots; Comparison remains same-period; factsheet CSV, navigation and disabled/unavailable PDF behavior are preserved.
- The then-current deployment build passed: 124,755 observations across 104 partitions; 84 routes generated. Six production route requests returned 200. Browser spot checks verified the mobile navigation dialog and district Table/Chart tabs.
- The two equity attachments and both original UDISE+ workbooks are absent. A prior audit recorded that the workbook hash matched but the Word fingerprint did not. Added OQ-013; attachment-derived changes remain gated on an authoritative revision, primary-source checks and release clearance. This entry does not claim data, UI or public-release acceptance.
- No dependencies or source/generated data were changed.

### DEC-063: Approved Equity Planning implementation scope

- **Date / owner:** 2026-12-16; user-approved implementation plan.
- **Decision:** Organize Equity Planning into District overview, Equity gaps and Funding & actions; use a local About the data disclosure rather than a new route. Permit only a same-measure, same-period UP-versus-India benchmark after binding, definition, unit, source precedence, reconciliation and release rights are verified.
- **Boundary:** No India dashboard/map/general comparison, no India-to-district substitution, and no new attachment-derived claim before OQ-013 clears. Preserve district Comparison rules, exports, source observations, menu and legacy redirect. Return transition comparisons and indicative targets only within relevant details, not as summary-card rows.
- **Status:** Scope decision recorded; implementation and data acceptance remain pending.
- Added light-orange bordered priority pills and aspirational flags only for
  districts identified as such. Set the eight PAB signals in one row on wide
  screens and slightly reduced shared desktop content padding.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Browser checks at 320, 768, 1280 and 1440 pixels covered responsive
  layout, district flags and the retained caveat. The source-verified build
  and three data tests remain blocked by the missing original workbooks.

## Entry 103: Extend indicator maps and school management choices

**Status:** Implemented locally; owner manual UI review remains open.

- Enabled the numeric, categorical and no-data legend on shared district
  indicator maps, and corrected the two-person gender theme icon.
- Added five state-government-school explorer choices using registered source
  columns or published management rows. Removed the requested evidence footer
  paragraph while keeping source and limitations beside the relevant content.
- Replaced the footer credits disclosure with a compact link to a licence page
  retaining both boundary notices, as agreed with the owner.
- Verification: lint, typecheck, formatting and the publication-verified
  build passed. Browser checks covered the five new Agra values, numeric and
  categorical legends, responsive UDISE+ map layout and both licence notices.
  The source-verified build and three data tests remain blocked by missing
  original workbooks; no source regeneration is claimed.

## Entry 104: Implement source-aware history views

**Status:** Implemented locally; final publication build and owner manual UI review pending.

- Added a typed history-series model that groups verified definitions, preserves period and estimate metadata, inserts only documented annual slots, represents gaps and explicit statuses, and rejects duplicate or incompatible series. Nine focused Node tests cover the model and its edge cases.
- Reworked analytics history charts with visible period axes, units, separate estimate/incomplete markers, null-aware tooltips, gap spans and keyboard-accessible status/value tables.
- Added categorical district PGI history to factsheets and expandable state finance histories for the existing Tab-37, Tab-39 and Tab-40 cards. Current finance cards, CMS snapshots, comparison behavior and raw CSV observations remain unchanged.
- Updated the implementation plan, PRD, historical-data, finance and PGI documentation. Attachment-derived content remains blocked by OQ-013; no source or generated observation data was changed.
- Initial validation: focused history tests, lint and typecheck passed. Formatting was applied; the publication build and final checks remain pending.

## Entry 105: Verify source-aware history implementation

**Status:** Automated verification passed; owner manual UI acceptance remains open.

- The nine focused history-series tests, lint, typecheck and Prettier check passed.
- The then-current deployment build passed its publication check for 124,755 committed observations across 104 partitions and built all 84 routes.
- Production browser checks returned HTTP 200 for `/udise-plus` and a district factsheet. Finance showed five separate eligible histories (T37; T39/T40 amounts and inferred shares), with visible axes and unit status. At 320 px each chart remained within its card width. Bahraich showed four categorical PGI periods as text.
- No source workbooks, generated observations or dependencies were changed. Manual visual, responsive, keyboard and accessibility acceptance remains with the owner.

## Entry 106: Refocus on Equity Gaps & Planning

- Equity Planning is the primary product. Keep UDISE+ and district factsheets
  as supporting references. Prioritize a district-to-gap-to-action workflow;
  include history only where it answers a specific planning question.
- Archived and rolled back the uncommitted history additions in Entries 104
  and 105, restoring the affected application files to the committed baseline.
  The earlier checks describe that archived implementation, not current
  features. The baseline audit and attachment coverage plan remain useful.
- Rechecked both supplied attachments outside the workspace. The workbook
  matches the recorded fingerprint; the Word file still does not. Primary
  PAB verification and release clearance remain open.
- Verification: application, pipeline and data match the committed baseline.
  Lint, format check and the publication-verified production build passed.
  Production smoke checks passed for Equity Planning, UDISE+ and the
  Bahraich factsheet.

## Entry 107: Implement the first interactive Equity Planning slice

**Date:** 2026-12-16. **Status:** Implemented locally and engineering-verified;
the full plan, owner UI acceptance and release gates remain open.

- Added native District overview, Equity gaps and Funding & actions sections,
  a shared About the data disclosure and page-local layout/selection styles.
  Split existing priority evidence from the unchanged, caveated PAB signals;
  cross-cutting actions are explicitly proposals, not delivery tracking.
- Overview controls, recurring-priority links and the indicator map/table
  share one district selection. Added a searchable 75-district breakdown of
  the nine existing focus lists. Its counts are not presented as per-theme
  contributions to the 120-indicator frequency.
- The explorer opens with Grade 8 to 9 transition and offers primary,
  upper-primary and secondary dropout from existing registered bindings.
  Same-binding UP references preserve period, dimensions and unit. Numeric
  gaps use percentage points for percentages; markers/missing values never
  become zero or inherit state values. PGI remains categorical without a
  single statewide district grade.
- Added viewport-aware Go to Top in a top-docked sticky row, with a real
  heading link, restored focus, reduced-motion handling and a 44 px minimum
  target. No main-menu, factsheet, comparison or export redesign.
- Automated no-script verification found that the inherited root loading
  boundary hid Home behind a streaming reveal. Moved its reusable fallback
  to the supporting route segments, preserving their loading message while
  making Home's static anchors, initial table and disclosure readable.
- Verification: lint, typecheck, formatting, five new comparison tests and
  four publication/deployment tests pass. The then-current deployment build verifies
  124,755 observations across 104 partitions and builds 84 routes. Seven
  production route requests pass. Browser checks cover shared selection,
  named/unnamed districts, search/empty state, all 19 indicator choices,
  categorical PGI, native back/forward anchors and no-script content; no
  runtime/HTTP errors were observed during indicator switching. Automated
  320/768/1280/1440 px checks found no body horizontal overflow and verified
  the one-viewport Go to Top threshold, target size and focus restoration.
- `npm run data:test`: 70 run, 67 pass, three error on absent original
  workbooks. Source-verified generation/build remain blocked. No dependencies,
  source workbooks or generated observations changed.
- Updated the implementation plan (since removed), [PRD](../PRD.md),
  [TRD](../TRD.md), [design](../DESIGN.md) and
  [Equity Planning module](../Modules/equity-planning.md). New attachment
  claims, original ranking details, district funding links, India benchmarks
  and eligible history/reporting-gap work remain pending their evidence
  prerequisites, including OQ-013. No release approval is implied.

## Entry 108: Separate Equity Planning cards from the outer page card

**Date:** 2026-12-21. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Removed the outer page-card background, radius and padding from
  `.equity-planning-page`. The hero, district discovery, bottom-ten ranking,
  priority evidence, parameter map and parameter matrix remain separate
  panel/card surfaces.
- Updated the [design reference](../DESIGN.md) and
  [Equity Planning module](../Modules/equity-planning.md). Indicator values,
  district boundaries and source observations are unchanged.

## Home: make reported district outcomes easier to find

**Date:** 2026-12-16. **Status:** Implemented locally; owner UI acceptance
remains open.

- Added a district overview brief for Grade 8 to 9 transition and three
  dropout stages. Show labelled UP rates before district selection and
  same-period district-versus-UP comparisons after selection. Real zeros
  remain visible. Moved the nine named-focus maps into optional detail and
  kept the main selection map and all-district focus breakdown.
- Added registered girls' and boys' transition measures and PARAKH Language
  proficiency for Grades 3, 6 and 9. Clarified that the Language and Mathematics
  figures are proficiency percentages for one assessment, not average scores
  or trends. No new attachment-derived data or funding figures were published.
- Reviewed both attachment files read-only. The workbook still matches its
  recorded SHA-256; the Word file does not. Cached bottom-ten lists reproduced
  the 120-indicator frequency totals for all 75 districts; primary-source
  verification and release permission remain open.
- Lint, typecheck, formatting, nine targeted regression tests and the
  publication-verified 84-route build passed. Browser checks verified selected
  district rates and differences, all five new lenses, keyboard access to the
  nine focus maps and no page-level horizontal overflow at 320, 768, 1280 and
  1440 CSS pixels. The three supporting routes checked returned 200 and the
  legacy Home redirect returned 307.

## Home: focus on education gaps

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance
remains open.

- Removed Home's Funding & actions section, navigation link, and funding
  caveats. The existing UDISE+ Finance reports remain unchanged. Simplified
  the Home source note without adding evidence or changing source data.
- Added spaced district labels on wide overview maps and a full district name
  under the map on hover, keyboard focus or selection. Long names wrap at
  word boundaries, and the labels do not block district selection.
- Verified lint, types, formatting, nine targeted regressions and the
  publication build. Browser checks covered label visibility and word
  wrapping at 320, 768, 1280 and 1440 CSS pixels, district selection by
  keyboard, and the updated source note.

## Home: plan the light-orange redesign

**Date:** 2026-12-17. **Status:** Documentation only; no application changes.

- Updated the implementation plan (since removed) and
  [design reference](../DESIGN.md#orange-yellow-home-and-factsheet-design) for a Home-only
  light-orange theme: clay-style finding cards, frosted navigation,
  easy-to-scan sections, and optional explanatory SVG motion.
- Recorded the updated scope: account for factual findings from both UNICEF
  files, omit recommendations and targets, and show a Funding gaps section
  only if a past gap is verified and cleared. Existing UDISE+ Finance
  reports are not part of the redesign.

## Home: light-orange dashboard and matched district evidence

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Added the light-orange Home surfaces, sticky frosted section links, button
  controls and a Grade 8 to 9 SVG illustration that respects reduced motion.
  Kept focus maps, the all-district breakdown and data notes visible.
- Added 14 explorer measures and selected-district evidence for 21 distinct
  bottom-ten measures matched to the Excel analysis, separate from the
  existing top-15 frequency across 120 indicators. The
  [coverage register](../Data/equity-coverage.md) accounts for all 36 sheets and
  records the evidence withheld. No source observations or files changed.
- Recommendations, targets, and unverified funding gaps remain out of Home.
  Supporting routes and existing UDISE+ Finance reports are unchanged.
- Lint, typecheck, formatting, ten focused regression tests and the
  publication-verified 84-route build passed. Prerendered Home HTML confirms
  three linked sections, 38 indicators and nine visible focus maps. No
  browser UI tests were run for this redesign.

## Home: introduce the nine equity themes and separate district selection

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Replaced the transition illustration with nine compact theme-name cards and
  explained the 120-indicator recurring-priority count, the 128 indicators in
  the analysis, and the 21 verified bottom-ten measures now shown.
- Removed the standalone About the data section and both links. Kept short
  interpretation notes next to the relevant evidence.
- Scoped District priorities selection to its own controls and evidence. The
  indicator explorer has independent selection. Theme-map shapes and names
  are no longer selectable, and the maps show only fixed theme membership.
- Lint, touched-file formatting and the publication-verified production build
  (including TypeScript and 84 generated routes) passed. Static Home HTML
  confirmed the nine exact theme labels, two section links, nine read-only
  focus maps and no About the data section or links. No browser UI testing
  or changes to source data.

## Home: theme and district-table refresh

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Matched the introduction cards and district pills to their theme colours,
  removed the requested overview and comparison elements, and placed the UP
  reference above the read-only indicator table.
- Split the searchable focus breakdown into two unscrolled tables, preserving
  all 75 districts and explicitly distinguishing not-named entries from need.
  Selection remains available through the maps and dropdowns, not these tables.
- Lint, touched-file formatting, six equity comparison tests and the
  publication-verified 84-route build passed. Automated browser checks covered
  district counts, search, unavailable PGI reference and a 320px layout.
  The source-verified build could not run because the original workbooks are
  absent; no source observations or workbooks were changed.

## Home: source-based bottom-ten Category and Indicator selector

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Replaced the overview district picker and selected-district evidence with
  Category and Indicator dropdowns, a map highlighting exactly ten districts
  and a right-hand ranked district table (stacked on smaller screens).
  Removed the District priorities heading and section sidebar/mobile tabs.
  Recurring-priority pills retain their existing counts as non-selection text.
- Read the owner-supplied equity workbook without modifying it. Its registered
  SHA-256 matched before and after generation and a fresh `--check`. Published
  all 120 non-ST `Bottom10_Lists` rows, excluding the eight `R08_ST` rows.
  Preserve source codes, original indicator titles, cached district order,
  raw UP values and row/sheet provenance in a separate generated snapshot.
  [The coverage register](../Data/equity-coverage.md) records the exact mapping
  into the owner's nine display themes. These are source-analysis lists, not
  newly reconciled numeric observations or newly registered indicator IDs.
- Hero text states nine themes covering 120 indicators. The social-group label
  is SC and Muslim children and its former ST focus list is omitted.
  Red/green arrows with text describe the actual source `Worse when` direction;
  they do not imply trends or UP comparisons. The district table does not
  invent values absent from the source list.
- Lint, TypeScript, source formatting, patch whitespace checks, four new
  extraction/contract tests, six existing equity comparison regressions and the
  publication-verified 84-route production build passed. Automated browser
  checks exercised all 120 indicators and confirmed ten matching highlights
  and rows for each, both arrow directions, all nine exact category labels and
  requested removals. Layout checks passed at 320, 768 and 1440 px without page
  overflow; the wide table sits to the map's right. Owner manual acceptance,
  remaining primary numeric reconciliation and public-release rights remain
  open. Core UDISE+ source regeneration was not performed.

## Home: source values, clearer map names and priority groups

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Moved the short, star-prefixed 128/120/ST exclusion note to the hero's
  bottom right in red italic text. Removed the selected-panel explanatory
  hints, repeated table notes and direction legend. A yellow caution pill
  now shows the source `Worse when` value.
- Added district and UP values beside each source-ordered bottom-ten list,
  with a source/period pill. The read-only extractor joins each district to
  the exact code column of its referenced ranking sheet, checks 75 unique
  districts and the state reference, and retains cell provenance and raw
  missing markers. Percentages, percentage-point gaps and ratios retain
  distinct, visibly header-inferred units. The registered workbook SHA-256
  matched before/after generation and a fresh `--check`; no workbook changed.
  Cached secondary-source values are not new primary numeric reconciliation.
- Main-map labels retain all ten highlighted names, with spacing and leader
  lines instead of dropping collisions. The animated full-name callout sits
  above the map and supports hover, click, focus, Enter and Space, including
  persistent selection and reduced motion. The existing top-15 priority
  summary now uses two stacked cards: nine other priority districts and six
  flagged aspirational districts. Count pills have a white background, red
  border/text and no "appearances" label. Updated priority/focus headings
  without claiming that the fixed focus maps aggregate all 120 indicators.
- Seven extraction/contract tests, six comparison regressions, lint,
  TypeScript, formatting and the publication-verified 84-route production
  build passed. Automated browser checks covered all 120 choices with ten
  matching map/table districts and ten unclipped, non-overlapping labels;
  source-matched percentages, negative gaps, ratios and both directions;
  hero/caution/source/priority presentation; pointer and keyboard names;
  reduced motion; and 320/768/1440 px layouts without page overflow.
  Owner manual acceptance and existing source/release gates remain open.

## Home: source equity parameters and presentation cleanup

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Replaced the nine merged theme groups with the workbook's 13 non-ST equity
  parameters throughout the hero, Parameter/Indicator selector, map cards and
  all-district breakdown. Kept all 120 indicators in source order. The new
  parameter maps and breakdown use the union of each parameter's bottom-ten
  districts rather than the former selected recommendation summaries.
  Membership counts remain distinct from indicator-frequency totals.
- Matched Home dropdown options/pickers to the warm theme, added a peach
  indicator-heading fill, placed source/caution pills inline with responsive
  wrapping and removed their visible unit-inference suffix. Tooltip metadata,
  numeric units, source periods and raw missing markers remain intact.
- Made the main bottom-ten map read-only and removed its district-name
  callout, preserving all ten map labels. Independent explorer selection is
  unchanged. Removed the Other priority districts subheading and the
  breakdown's introductory paragraph/search. Filled both priority cards
  light blue and added the inline `Bottom-ten count / 120` heading pill.
- Regenerated and checked the secondary-source snapshot read-only. Source
  SHA-256 matched before and after; all 975 district/parameter memberships
  reconcile to the workbook's frequency sheet. No workbook or primary
  observation changed; remaining semantic and release gates are unchanged.
- Seven extraction tests, six comparison regressions, lint, typecheck and
  the publication-verified 84-route production build passed. Browser checks
  exercised all 120 indicator choices, 13 parameter cards/maps, 75 breakdown
  rows, removed controls, computed picker colours, card/heading fills and
  responsive pills. No page overflow at 320, 768 or 1440 px. These checks do
  not replace owner manual UI acceptance.

## Home: edge-to-edge card headers and district parameter matrix

**Date:** 2026-12-17. **Status:** Implemented locally; owner UI acceptance open.

- Filled the main, indicator, priority and parameter-map headers edge to
  edge. Source/caution pills share the indicator header with responsive
  wrapping. Removed the repeated Direction column and filled the bottom-ten
  table light blue. Hero cards show four per wide-screen row.
- Reused the installed Base UI Select for all four Home dropdowns, with
  rounded warm popups, selected-item checks and keyboard support. No new
  dependency or source-data change.
- Main-map names use above/below leader lines. All 13 parameter maps now
  use the main map's red highlight, two cards per wide-screen row, and
  label every named district on the SVG instead of listing name pills below.
  Dense names use ordered rails outside district geometry.
- Added the complete 75-district by 13-parameter membership matrix above
  both retained breakdown tables. Red ticks identify named membership;
  dashes do not assert an absence of need. A row click or district-name
  toggle highlights one row. Actual page scrolling clears the highlight;
  horizontal matrix scrolling remains local.
- Lint, typecheck, seven extraction tests, six comparison tests, four
  map-label tests and the publication-verified 84-route production build
  passed. Label tests cover all 120 published lists and all 13 parameter
  unions. Browser checks matched all 975 matrix cells to the source-derived
  checksum (481 ticks), verified retained tables, header edge alignment,
  red highlights, unclipped parameter labels, rounded popups and keyboard
  selection/scroll clearing. No page overflow at 320, 768 or 1440 px.
  Source/release gates and owner manual UI acceptance remain open.

## Home district discovery and complete district equity factsheets

**Date:** 2026-12-17. **Status:** Implemented; owner manual UI acceptance open.

- Added the labeled 75-district UP map immediately after the Home hero.
  District shapes and names link to their existing factsheet routes.
  Aspirational districts use the existing Tab-1 flags, orange fills, starred
  labels and an explicit count legend. A district selector remains available;
  the labeled map scrolls locally on narrow screens.
- District factsheets share the warm Home theme. Their first card places a
  large district name alongside its individual, cropped illustrative map,
  aspirational status and source school-count subdetails. All 13 parameters
  and 120 non-ST indicators appear as cards with district values and source,
  `Worse when` and UP-value pills. Parameter anchors and district switching
  remain available. Existing published topic reports and CSV exports are
  preserved below the equity cards.
- Extended the existing read-only equity extractor to retain all 75 district
  values and cell addresses for each indicator (9,000 values), without
  changing the ordered bottom-ten lists. Generation and a fresh `--check`
  verified the registered workbook SHA-256 before and after reading. No
  source workbook changed. The complete matrix stays server-side; Home's
  client data remains limited to ranked lists. Source codes are not new
  primary indicator IDs.
- Shared value formatting preserves raw markers, zero, signed percentage
  points and ratios. Factsheets explicitly identify secondary-source values,
  header-inferred units and the eight excluded ST indicators; extraction
  coverage does not claim new primary numeric reconciliation.
- Lint, typecheck, source formatting, 11 Python extraction/integrity tests,
  13 Node data/comparison/map-label tests and the publication-verified
  84-route production build passed. Tests cover all 75 factsheet data joins,
  all 120 indicators, source flags and all 75 map labels without overlaps.
  No UI testing was performed, as requested. Original core workbooks remain
  absent; their source regeneration, boundary/release gates and owner manual
  acceptance remain open.

## Compact district cards, coordinated accents and warm glass chrome

**Date:** 2026-12-17. **Status:** Implemented; owner manual UI acceptance open.

- Moved the district switcher above the profile hero as an inline label and
  dropdown, without a Switch button. Its opt-in automatic-navigation mode
  follows the current route; existing submit-based district pickers are
  unchanged.
- Compacted district indicator cards and text into two columns on mobile,
  four from 640px and six from 1200px. Metadata pills are inline and wrap
  within cards: green source, blue UP reference and red direction with a red
  caution icon. Short captions retain expanded screen-reader wording, full
  source periods and provenance tooltips.
- Applied orange-yellow gradients to Home and factsheet canvases/heroes.
  Corrected the district hero's background cascade so the generic panel rule
  no longer masks its gradient. Shared header/footer now have rounded glass
  surfaces, backdrop blur and opaque/forced-colors fallbacks. Data tables and
  charts remain opaque.
- Matched existing parameter accents across Home hero pills, Home map-card
  headings, district parameter anchors and district cards. Kept red map
  highlights and all source observations unchanged. Removed the technical
  table label from the district profile's visible source note, retaining
  source provenance in data and documentation.
- Lint, typecheck, source formatting, 13 Node data/comparison/map-label tests
  and the publication-verified 84-route production build passed. A static
  CSS breakpoint check confirmed the exact 2/4/6-column contract at 320,
  639, 640, 768, 1199, 1200 and 1440px. No UI testing was performed; owner
  manual review and existing source/release gates remain open.

## Home wording and comparison page removal

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Removed the standalone Compare District route and its desktop/mobile
  navigation link. District factsheets retain their same-measure UP values.
- Updated the Home heading, subtitle, 11 introductory theme pills and
  limited-coverage ST exclusion note. The selector, maps and district
  factsheets retain all 13 source parameters and 120 non-ST indicators,
  including Transition and Dropout Retention.
- Lint, typecheck, source formatting, 11 extraction/integrity tests and 13
  district/equity/map-label tests passed. The publication-verified production
  build passed with 83 routes. Production HTTP checks verified the exact hero
  copy and 11 labels, removal of the link, a 404 for `/comparison`, the
  UDISE+ route and retained district parameters. Original source workbooks
  remain absent; source regeneration and owner manual UI review remain open.

## Restore omitted Home theme pills

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Restored the Transition and Dropout Retention pills with their original
  labels and icons, alongside the 11 previously updated labels.
- Lint, typecheck, source formatting and the publication-verified production
  build passed. An HTTP check confirmed all 13 Home pills and their order.
  Original source workbooks remain absent; source regeneration remains open.

## Combine district discovery and indicator ranking

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Combined district discovery with the Parameter/Indicator panel. All 75
  linked district shapes now show the selected indicator's numeric values in
  a light-to-dark scale, with a legend, hatched missing values, retained
  aspirational stars and a factsheet selector.
- Added a bottom-15 table computed from cached secondary-source district
  values using the source direction and alphabetical tie-breaking. Missing
  values are excluded; the UI identifies the derived ranking, inferred units
  and secondary-source limitations. Source lists and priority counts remain
  unchanged. The first ten derived ranks match the source lists for all 120
  indicators, without claiming new primary reconciliation.
- Lint, typecheck, source formatting, 15 district/equity/map tests and the
  publication-verified 83-route build passed. Browser checks covered default,
  higher-is-worse and missing-value selections, 75 links, 15 rows, a 1024px
  side-by-side layout and local map scrolling at 320px. Source workbooks were
  not regenerated; source and owner manual-review gates remain open.

## Selectable indicator maps and aligned parameter labels

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Shared the 13 hero display labels with both Home parameter selectors and
  the map card heading, while preserving the original source keys.
- Replaced the simultaneous membership maps with one independently selected
  parameter/indicator map. All 75 districts use actual cached indicator
  values, a numeric colour scale and missing-value hatching; hover and
  keyboard focus reveal the value. Source, direction and inferred unit are
  explicit; the separate membership breakdown is unchanged.
- Lint, typecheck, formatting, focused equity/map tests and the
  publication-verified 83-route build passed. Browser checks exercised all
  13 parameter choices, label alignment, missing data, percentage-point
  values, hover, keyboard focus and local scrolling at 320px. The source
  workbooks remain absent; primary reconciliation, release and owner manual
  UI acceptance remain open.

## Combine the district parameter breakdown

**Date:** 2026-12-21. **Status:** Implemented; owner manual UI acceptance open.

- Replaced the separate summary tables with a total named-parameter column in
  the 75-district tick matrix. Headers use the hero pill names, and rows shade
  from light to dark as membership counts increase. Counts remain distinct
  from indicator frequencies or severity; the source memberships are unchanged.
- Lint, typecheck, formatting, focused equity/map tests and the
  publication-verified 83-route build passed. Browser checks matched all 75
  totals to ticks, compared all 13 headers with the hero, checked row shades,
  selection and scroll clearing, and verified local horizontal scrolling at
  320px. Source workbooks remain absent and owner UI acceptance remains open.

## Remove the reported district indicator explorer

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the separate Home explorer, including its district and indicator
  filters, map and values table, along with its unused Home data loading.
  The district overview, selectable parameter map and matrix remain.
- Lint, typecheck, source formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Prerendered Home output
  confirms the explorer is absent and the retained sections remain.
  The data suite ran 77 tests with three errors because the original
  workbooks are absent; source-verified generation remains blocked.

## Place district names and values on Home maps

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Enlarged both Home maps by removing side rails and placing district labels
  over the map. Retained factsheet links, aspirational markers, colour scales,
  missing-value hatching and local horizontal scrolling.
- Replaced the separate parameter-map readout with on-map hover/focus
  tooltips on both maps. Values retain their actual units and raw missing
  markers. Moved source and `Worse when` pills into the parameter-map header;
  secondary-source and inferred-unit caveats remain with the source pill.
- Lint, typecheck, formatting, 16 existing equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks
  covered both maps' 75 labels, the discovery map's links, hover/focus, percentage, percentage
  point, ratio and missing-value examples, and local scrolling at 320px.
  Original workbooks remain absent; source regeneration remains blocked.

## Compact Home map and ranking

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Compacted the responsive theme pills and placed the bottom-15 table within
  the map card. Map and table share a red numeric scale; the UP reference is
  shown once in the heading. The scale does not represent severity.
- Added a blue aspirational star and hover/focus label with a legend.
  Ranking, source and boundary qualifications remain in a notes disclosure.
- Lint, typecheck, source formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks
  verified seven desktop pills, mobile layout and local map scrolling,
  map/table colour agreement for lower- and higher-is-worse indicators,
  the UP pill, and aspirational hover/focus labels. Original workbooks remain
  absent; source regeneration and owner manual UI acceptance remain open.

## Inset map legends and aspirational flags

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the aspirational stars with yellow flags on both Home maps and
  added the flag key and hover/focus status to both map legends.
- Placed each legend in reserved space at the upper right of its map canvas;
  the first map also contains the compact bottom-15 table below its legend.
  The table retains the exact district-map value shades. The map and inset
  scroll together on narrow screens, with a visible scrolling hint.
- Lint, typecheck, source formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks covered
  source-flagged districts on both maps, hover/focus, row-colour agreement,
  unobstructed map shapes and keyboard access to the inset at 320px, including
  a long indicator title. Source regeneration and owner UI review remain open.

## Clarify map controls and notes

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Moved the district factsheet picker before the parameter and indicator
  controls. Both filter groups now have explicit selection labels, guidance
  and more prominent dropdown affordances; mobile controls remain usable.
- Enlarged the aspirational flags and removed the inner discovery-map frame.
  Replaced the notes disclosure with a red italic notice at the top of the
  map card, retaining its data and boundary caveats. Its slow colour pulse
  is disabled for reduced-motion preferences.
- Lint, typecheck, formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Automated browser checks
  covered filter selection, district navigation, mobile control sizing,
  flag dimensions and reduced motion. Source regeneration and owner UI review
  remain open.

## Simplify Home district selection

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the Home district picker while retaining the map's factsheet links
  and the factsheet's own district switcher. Moved the selection guidance into
  the red italic map notice and removed its original paragraph.
- Kept boundary and aspirational-source information in the map legend and
  source, inferred-unit and ranking qualifications with the source pill.
  Updated the unavailable-map message and region label to omit the picker.
- Lint, typecheck, formatting, 16 focused equity/map tests and the
  publication-verified 83-route build passed. Browser checks at 1440px and
  320px verified the two filters, 75 links, single guidance notice and local
  map scrolling; parameter selection and factsheet navigation also worked.
  Source regeneration and owner UI review remain open.

## Direction-aware maps and factsheet dialog

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Widened the content area, compacted the wrapping theme pills, enlarged the
  aspirational flags and made the map guidance blink except under reduced motion.
  The parameter map uses a tighter viewBox and a separate legend area.
- Both equity maps and the ranking table use identical direction-aware red
  shades: darker is worse for the selected indicator, not a composite score.
  Missing values and source qualifications remain explicit.
- Fitted the membership matrix without horizontal scrolling and retained its
  interpretation for assistive technology. District links now open scrollable
  factsheets in a dialog with a fixed red close control; direct routes remain.
- Lint, typecheck, formatting, 20 focused Node tests and the publication-verified
  83-route production build passed. Automated browser checks covered both
  directions, matching row and map colours, modal scrolling and focus, reduced
  motion, and matrix widths from 320 to 1920 CSS pixels. Original workbooks
  remain absent; source regeneration and owner UI review remain open.

## Refine map bands and factsheet dialog

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Reduced the Home factsheet dialog's maximum width to 1120px. Both Home maps
  now place blue aspirational flags centered above district names, and the
  visible illustrative-boundaries legend item is removed while its accessible
  caveat remains.
- Replaced the five red shades with three equal-width light-yellow, orange and
  red value bands shared by both maps and the ranking table. Red remains the
  worse end according to the source direction; missing values remain hatched.
- Lint, typecheck, formatting, 17 focused equity/map tests and the
  publication-verified production build passed. Prerendered output checks
  confirmed both maps' centered flag positions, legends and removed visible
  label. Source regeneration and owner manual UI acceptance remain open.

## Simplify map legends and color the matrix

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Both Home map legends put `Poor` at the red end according to the source
  direction, omit numeric endpoints and show the no-data key only for missing
  values. Equal-valued data are identified without assigning a poor end. The
  orange and yellow bands are lighter; the ranking header now says `Value`.
- Added source-based aspirational badges next to matrix district names and
  reused parameter-pill colors for column headers, tints and membership ticks.
  Membership, count shading, selection and non-membership semantics are retained.
- Lint, typecheck, formatting, 18 focused equity/map tests and the
  publication-verified production build passed. Prerendered output checks
  verified all 75 matrix rows, 13 matching column themes and source-based
  aspirational badges. Source regeneration and owner manual review remain open.

## Clarify focus-map borders and matrix count bands

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Darkened focus-map district borders, lightened the shared orange band and
  removed parameter-color overlays from matrix body cells. Matrix rows now
  use the shared three-band palette across observed named-parameter counts;
  red rows use light text and ticks for contrast. Counts are not severity scores.
- Lint, typecheck, formatting, 19 focused equity tests and the
  publication-verified production build passed. Prerendered checks confirmed
  75 focus-map districts and all 75 matrix row bands. The data suite ran 77
  tests with three errors because the original workbooks are absent. Source
  regeneration and owner manual UI review remain open.

## Match Home map borders

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Both Home maps now share the upper map's light district borders and matching
  hover and keyboard-focus outlines; their existing interactions are retained.
- Lint, typecheck, formatting, 19 focused equity tests and the
  publication-verified production build passed. Browser checks verified all
  75 district borders in each map and matching hover and focus styles.
  Source regeneration and owner manual UI review remain open.

## Refine district evidence and map legends

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the separate map-source and evidence explanations, retaining their
  source, ranking and inferred-unit qualifications in the relevant headings.
  Parameter headings show indicator counts and list each source once;
  numbered references preserve indicator attribution for mixed-source groups.
  Indicator cards use parameter-tinted fills, scrollbars use warm colours and
  both map legends fit their content.
- Lint, typecheck, formatting, 20 focused Node tests and the publication-verified
  production build passed. Browser checks at 1440px and 320px verified no page
  overflow, scrollbars, keyboard selection, indicator counts and a mixed-source
  group's original ranks and source references. The 77-test data suite has
  three errors and the source-verified build is blocked because the original
  workbooks are absent. Source regeneration and owner UI review remain open.

## Remove all-district parameter breakdown

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed Home's all-district parameter membership panel and its row-selection
  and highlighting behavior. The parameter selectors, map and
  selected-district evidence remain; source and generated data are unchanged.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Prerendered Home output confirms the breakdown is absent and the
  parameter map and district evidence remain. Owner UI acceptance remains open.

## Remove map context and reorder priority summary

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the parameter-map and selected-district context spans, along with
  their unused styles. The priority summary now follows the parameter map.
- Updated the current implementation, technical, design and Equity Planning
  documentation to match the rendered order and concise headings.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Prerendered Home confirms the priority summary follows the map and
  both context spans are absent. Owner UI acceptance remains open.

## Separate map and district evidence layout

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the themed map-card wrapper and the map/evidence canvas wrapper.
  The map now has its own horizontal scroll region; selected-district evidence
  is unboxed, beside the map on wide screens and below it on narrower screens.
- Updated the Equity Planning design and module references to match the
  responsive layout.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Browser checks confirmed map/evidence separation and the stacked
  layout at 1000px. Owner UI acceptance remains open.

## Fix factsheet hydration and footer licence dialog

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the iframe load-time mutation of the document's `<html>` class.
  Embedded factsheets now receive a server-rendered marker from `dialog=1`,
  while the embedded header is hidden with CSS.
- Combined the Official portal and Licences action in one footer paragraph.
  Licences opens both boundary notices in a dialog; the direct route remains.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Browser checks verified the inline dialog, no navigation, hidden
  embedded header and no hydration errors. Owner UI acceptance remains open.

## Refine factsheet labels and embedded dialog shell

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the parameter/indicator coverage counts and standalone source/inference notes from the factsheet hero and indicator section. Moved the aspirational-status pill beside the hero label and matched parameter navigation to Home's icon-led pills.
- Removed visible indicator codes from factsheet headings, Home selector labels, the Bottom 15 heading and selected-district evidence. Stable source codes remain as internal keys.
- Added a dedicated embedded-factsheet route with a static head marker and marked loading fallback. The marker is present in the first streamed HTML chunk before the global header/footer, preventing them from flashing in the dialog while keeping direct factsheets unchanged.
- Updated the current PRD, technical requirements, design reference and Equity Planning module documentation.
- Passed lint, typecheck, formatting and the publication-verified production build (159 generated routes; 124,755 committed observations verified). Browser checks confirmed hidden dialog header/footer, visible direct-route header/footer, no hydration/console errors, responsive 390px layout without horizontal overflow, Home parameter titles without codes, and selected-district evidence without code prefixes.

## Reorder Home equity evidence before district explorer

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Moved the parameter map and priority summary before the district explorer,
  keeping their DOM order aligned with the visible order.
- Updated the current PRD, technical requirements, design reference and Equity
  Planning module to describe the new section order. Source observations and
  interactions are unchanged.

## Show selectable priority district pills

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the frequency-count badges and separate priority cards. The 15
  priority district names now appear as selectable pills at the bottom of the
  parameter-map layout; selection updates its district map and evidence.
- Added visible aspirational-district flags and updated the PRD, technical,
  design and Equity Planning references.
- Verification: lint, typecheck, formatting and the publication-verified build
  passed. Prerendered output contains all 15 priority-name buttons, six
  aspirational flags and no count badges. Browser checks confirmed that
  selecting Bahraich marks its pill pressed and displays its parameter
  evidence. Owner manual UI review remains open.

## Add a scrollable selected-district evidence table

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a parameter-coloured border and heading to selected-district evidence,
  with the district's matching source-list count out of 120 in an inline pill.
  Indicator values and source references remain; source-rank labels are
  omitted.
- Matched the wide evidence panel's height to the parameter map and made the
  panel scroll its table content beneath a sticky heading. Narrow layouts
  stack the panel below the map and cap its table scroll area. Updated the PRD,
  TRD, design reference and Equity Planning module.
- Verification: lint, formatting, typecheck and the then-current deployment build passed.
  Browser checks confirmed the count matched displayed rows (Hardoi: 23 of
  120), no source-rank labels, the colored header/border and panel scrolling
  below its sticky heading. At 1440px the map and panel both measured 922px;
  at 320px the table remained scrollable and the page had no horizontal
  overflow.
  Publication verification checked 124,755 observations across 104
  partitions; the production build generated 159 routes.

## Finalize the district evidence-panel layout and dialog

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Kept one normalized, non-derived source label per parameter group and
  removed the redundant "by parameter" wording from the evidence region's
  accessible label. Each listed indicator displays its source-specific
  "Worse when" direction in an inline red-text, red-bordered pill.
- The evidence panel begins beside the map toolbar at wide widths, keeps its
  table scroll and spans the toolbar and map rows; the map starts below the
  toolbar. Narrow layouts continue to stack the panel and retain capped table
  scrolling. The factsheet action opens the existing dialog without page
  navigation.
- Updated the current PRD, technical requirements, design reference and
  Equity Planning module. Production-browser checks confirmed alignment and
  scrolling at 1440px and responsive stacking/no horizontal overflow at
  320px. Sitapur's 38 listed indicators each showed a red direction pill.
  The factsheet button had no `href`, opened its dialog without changing the
  page URL, and Escape closed the dialog and restored focus.
- Lint, typecheck, formatting, 10 focused equity tests, `git diff --check`
  and the then-current deployment build passed. The build checked 124,755 observations
  across 104 partitions and generated 159 routes. No source workbooks,
  generated datasets or dependencies were changed.

## Animate Home theme pills in two continuous rows

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Split the 13 Home theme pills into two continuously moving marquee rows with
  opposite directions. Each row duplicates its pills for a seamless loop;
  duplicates are hidden from assistive technology. District factsheet
  parameter links remain static.
- Reduced-motion mode stops the animation, hides duplicate pills and retains
  manual horizontal scrolling.
- Updated the current PRD, design reference and Equity Planning module.
- Verification passed: lint, typecheck, formatting, and the publication-verified
  production build (124,755 observations across 104 partitions; 159 routes).
  Production-browser checks at 1440px confirmed two running rows with 7 and 6
  unique pills and opposite directions. At reduced motion and 320px, both
  tracks stop, duplicates are hidden, manual scrolling remains available, and
  the page has no horizontal overflow.

## Improve evidence header and map-label readability

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Right-aligned the factsheet action within the evidence heading. Parameter
  section names are bold, with source metadata displayed in an inline green
  pill.
- Increased the SVG map-label size, selected a clear sans-serif font, softened
  the outline and increased spacing for multi-line district labels on both
  Home maps.
- Updated the current PRD, technical requirements, design reference and
  Equity Planning module.
- Lint, typecheck, formatting, `git diff --check` and the
  publication-verified production build passed. Browser checks at 1440px
  confirmed right alignment, inline source pills, bold headings and larger
  labels on both maps. At 320px the page had no horizontal overflow.

## Show UP references in selected-district evidence

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added each indicator's matching UP value to its selected-district evidence
  row, using the existing source-checked value and unit formatting. Missing
  values remain explicit; no India comparison or substitute value is added.
- Updated the technical requirements, Equity Planning module and current
  implementation status.
- Focused district-equity tests, lint, typecheck, formatting and the
  publication-verified production build passed. Owner manual UI acceptance
  remains open.

## Connect selected district to evidence table

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a responsive arrow connector from the selected district box to the
  top of its evidence table.
- Updated the current PRD, technical requirements and Equity Planning module.
- Browser checks confirmed the connector joins the selected district box to
  the first visible evidence row at wide and narrow layouts. Lint, typecheck,
  formatting and the publication-verified production build passed.

## Show bottom-ten membership counts on the map

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the parameter map's percentage value with each district's count
  across the 120 source Bottom 10 lists. Higher frequencies use the red end of
  the scale; tooltips show counts out of 120, not percentages.
- Added a validated membership-count helper and a regression covering all
  district counts. Updated the PRD, design reference, technical requirements
  and Equity Planning module.
- Focused equity/map tests, lint, typecheck, formatting, `git diff --check` and
  the publication-verified production build passed. Browser checks confirmed
  Sitapur shows `38 of 120` and the legend identifies higher counts as more
  frequent. Owner manual UI acceptance remains open.

## Match evidence parameter icons to theme pills

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added the shared theme-pill icons to selected-district evidence parameter
  headings, using their existing parameter colours and decorative semantics.
- Updated the current PRD, technical requirements, design reference and Equity
  Planning module.
- Lint, typecheck, formatting, 11 focused district-equity tests and the
  publication-verified production build passed. Browser checks matched all 13
  parameter icons to the hero pills across district selections and checked
  the 320px layout. Owner manual UI acceptance remains open.

## Widen selected-district evidence card

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Used half the available space beyond the frequency map canvas to widen the
  evidence card on larger screens, retaining the existing narrow layouts.
- Updated the current PRD, technical requirements, design reference and Equity
  Planning module. Browser geometry checks covered five widths, including
  connector placement and the stacked mobile layout. Lint, typecheck,
  formatting and the publication-verified production build passed.

## Clarify frequency-map tooltip wording

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Changed frequency-map tooltip and accessible district labels to say
  `vulnerable out of 120`, retaining the source Bottom 10 membership counts.
- Updated the PRD and Equity Planning module. Browser checks confirmed Pilibhit,
  Bahraich and Jaunpur labels and hover text; lint, typecheck, formatting and
  the publication-verified production build passed.

## Stabilise and restyle the evidence arrow

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Anchored the arrow to the visible evidence area rather than a scrolling row;
  it hides when the selected district scrolls out of the map viewport.
- Replaced the dotted line with a solid tapered arrow whose fill matches the
  selected district and whose outline matches map borders. Updated the PRD,
  technical requirements, design reference and Equity Planning module.
- Browser checks covered desktop and mobile table scrolling, keyboard scrolling,
  map-scroll hide/restore and all three district colours. Lint, typecheck,
  formatting, 11 focused district-equity tests and the publication-verified
  production build passed. Owner manual UI acceptance remains open.

## Show selected district beside the arrow

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a pill near the arrow's table end with the selected district's
  frequency-map hover text. It follows selection, remains fixed while the
  evidence scrolls and hides with the arrow when the district is offscreen.
- Updated the PRD, technical requirements, design reference and Equity Planning
  module. Browser checks covered desktop and mobile positioning, selection,
  scrolling and a long district name. Lint, typecheck, formatting, 11 focused
  district-equity tests and the publication-verified production build passed.
  Owner manual UI acceptance remains open.

## Show all frequency-map indicators

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the empty evidence area's duplicate legend with a district-selection
  notice. Suppressed the selected district's duplicate map tooltip, retained
  and lowered its arrow pill, and labelled counts out of 120 indicators.
- Added a scrollable dialog after the map legend with all 120 source indicators,
  grouped by parameter and showing their source, direction and UP value. Units
  remain qualified as inferred.
- Browser checks covered desktop and 320px layouts, selection, other-district
  tooltips, scrolling, dialog close and focus return. All 120 rendered titles,
  sources, directions and UP values matched the published data. The 11 focused
  district-equity tests, lint, typecheck, formatting and publication-verified
  build passed. Source regeneration and owner manual UI acceptance remain open.

## Refine indicator dialog and evidence controls

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Styled the indicator dialog trigger and header in orange, and grouped
  indicators into parameter-coloured cards with sources inline in their
  headings. Mixed-source groups retain per-indicator source labels, and the
  shorter header note preserves the inferred-unit qualification.
- Made the factsheet action a filled button, enlarged the district heading and
  gave parameter-count pills red text and borders.
- Browser checks covered desktop and 320px layouts, dialog scrolling and focus
  return, and factsheet opening. All 120 rendered titles, exact sources,
  directions and UP values matched the publication. Lint, typecheck,
  formatting, 11 focused tests and the publication-verified build passed.
  Source regeneration and owner manual UI acceptance remain open.

## Size district evidence to its content

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Let the desktop evidence panel grow with its collapsed or expanded groups
  up to its existing map-height limit, then scroll. Kept the narrow-screen
  table's existing 32rem scroll limit.
- Browser checks covered collapsed, expanded and overflowing content and
  keyboard scrolling at desktop and narrow widths. Lint, typecheck,
  formatting, 11 district-equity tests and the publication-verified build
  passed; source regeneration remains a separate gate.

## Home: show the Grade 3 Language India benchmark

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI acceptance remains open.

- Verified WB-IN and WB-UP Tab-41 are the same Assessment 2024 PARAKH
  Grade 3 Language total-percent measure. India is 64% (`WB-IN!Tab-41!B5`);
  the UP value is 68% in WB-IN, WB-UP and the equity snapshot. All 75
  district values match WB-UP Tab-41 after applying the registered PARAKH
  spelling aliases. Both workbook hashes matched the values in
  [source-files](../Data/source-files.md) before and after read-only inspection.
- Added only this verified benchmark to the Grade 3 Language heading as
  adjacent `UP 68%` and India-flagged `India 64%` pills. Removed the visible
  “value” labels and kept the district ranking table at its original three
  columns. Other indicators do not show an India benchmark.
- Updated the current implementation status, equity coverage and module
  documentation. Public redistribution rights remain open under OQ-006;
  broader attachment clearance remains open under OQ-013.
- Validation passed: 11 focused district-equity tests, lint, typecheck,
  formatting, publication verification and the 159-page production build.
  Browser checks confirmed both pills appear inline, the Grade 3 Language
  India figure is 64%, and the ranking table still has three columns. Owner
  manual UI acceptance remains open.

## Home: make missing India benchmarks explicit

**Date:** 2026-12-22. **Status:** Implemented locally; additional India
benchmarks remain gated on verification and display clearance.

- Kept the India pill visible for every indicator; when no matching benchmark
  has been verified and cleared, it says `Unavailable` instead of disappearing.
  The existing Grade 3 Language benchmark is unchanged.
- Reconciled the Grade 3 Mathematics candidate: India 60% in WB-IN Tab-41
  `O5`, UP 64% in both workbooks and the equity snapshot, and all 75 district
  values in WB-UP Tab-41 `P` after applying registered aliases. The
  lowest-first top ten matches the source list. Both workbooks matched their
  registered hashes before and after read-only inspection. The national
  candidate remains withheld pending display clearance under OQ-006/OQ-013.
- Browser checks confirmed the unavailable state for Grade 3 Mathematics,
  the retained 64% Language value, and the original three table columns.
  Eleven district-equity tests, lint, typecheck, formatting, publication
  verification and the production build passed. Owner UI acceptance remains
  open.

## Home: display fetched same-measure India benchmarks

**Date:** 2026-12-22. **Status:** Implemented locally at the owner's explicit
request; owner manual UI acceptance and public-release rights remain open.

- Replaced the single-indicator benchmark with a generated snapshot for 61
  matching selector entries: 47 PARAKH entries (including repeated measures)
  for Assessment 2024 and 14 UDISE+ transition/dropout entries for 2025-26.
  The selected heading now shows those India values beside UP with the flag,
  not in another table column; the other 59 remain explicitly unavailable.
- Added a read-only extractor following Table Index titles and registered
  national/district measure bindings. Both UP aggregates and all 75 district
  values reconcile for every mapped entry. Both source hashes pass before
  and after extraction; deterministic `--check` reproduces the snapshot.
  Source workbooks are unchanged.
- Retained full numeric precision, periods, India cells, subtraction operands
  and inferred units in provenance. Gaps use percentage points. Tab-45's
  registry count classification remains explicit alongside the heading's
  inferred-percent interpretation; no broad registry correction was made.
- Validation passed: 10 Python extraction tests, 21 focused Node tests,
  lint, typecheck, formatting, publication verification and the 159-page
  production build. Browser selector checks confirmed Mathematics 60%,
  below-basic 33%, signed gaps (-10/4 pp), transition 93.81%, dropout 3.63%,
  correct periods and the unavailable state. Pill bounds confirm inline
  placement and the ranking table still has three columns.
- This supersedes the earlier local single-indicator display restriction,
  not OQ-006 public redistribution rights or the remaining OQ-013 gates.

## Home: label all-indicator and district-evidence benchmarks

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Clarified that the dialog's former standalone number was UP's reference,
  whereas selected-district evidence cards displayed district values.
  Removed those standalone displays. Both now show only labelled UP and
  INDIA value pills, with the India flag, irrespective of district selection.
- Reused one benchmark component across the dialog, district-evidence cards
  and ranking heading. Membership grouping retains each matched national
  benchmark. Periods, provenance, inferred units and unavailable values are
  unchanged; district selection still filters source-list memberships.
  District numeric values remain available in maps, rankings and factsheets.
- Validation passed: 12 focused Node tests, lint, typecheck, source formatting,
  publication verification and the 159-page production build. Rendering tests
  cover all 120 benchmark pairs, including gaps and unmatched indicators.
  Browser checks verified 120 UP/India pairs and flags with and without Agra
  selected, no standalone values, and the same benchmark-only presentation
  in Agra's 24 evidence cards. No source data was changed.

## District factsheets: add the India benchmark beside UP

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Added the shared flag-marked INDIA pill immediately after the existing UP
  pill in district indicator value rows, retaining the district's own value
  and the UP pill's accessible label. The comparison pills stay grouped
  inline and wrap responsively when space is insufficient.
- Both direct factsheets and their dialog routes receive the same validated
  national benchmark metadata: 61 matched values with periods/cells/unit notes,
  and 59 explicit unavailable states. National comparisons do not replace
  district observations or alter exports and source data.
- Validation passed: 12 focused Node tests (including benchmark joins across
  all 75 factsheets), lint, typecheck, source formatting, publication
  verification and the 159-page production build. Browser checks of Sitapur's
  dialog verified 120 retained district values, 120 India flags immediately
  after UP, 59 unavailable states and inline placement for all 61 matched pairs.

## Home: restore selected-district indicator values

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Restored the selected district's source-list value in a labelled pill beside
  UP and India in its evidence cards. Values retain their source units and
  explicit missing markers. The all-120-indicators dialog remains unchanged.
- Thirteen focused Node tests, lint, typecheck, formatting, publication
  verification and the 159-page production build passed. Browser checks
  confirmed source-matched values for Bahraich and Sitapur and no district
  pills in the 120-indicator dialog. Source regeneration remains a separate
  open gate; no source data was changed.

## Home: space district and UP pill labels

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Matched the spacing between district and UP labels and their values to the
  India pill in selected-district evidence. Browser inspection confirmed
  5.6px gaps in all three pills; lint, typecheck, formatting and the
  publication-verified production build passed.

## Dashboard: Supabase sign-in

**Date:** 2026-12-22. **Status:** Implemented locally; real-project sign-in,
hosted operation and owner manual UI acceptance remain open.

- Added email/password sign-in for existing Supabase users, sign-out and a
  server-side gate for dashboard routes. Verified sessions refresh through
  HTTP-only cookies; authenticated responses are private and non-cacheable.
  The application uses the configured URL and publishable key, not the secret key.
- No registration UI or roles were added. The Supabase project's account
  provisioning and sign-up policy remain owner decisions; repository access
  still grants access to the committed data.
- Five mock-service authentication tests and 13 equity regressions passed,
  along with lint, typecheck, formatting and the publication-verified
  160-page build. Browser tests against a local mock confirmed rejected
  credentials, return to a protected factsheet, dashboard access, sign-out,
  and a `private, no-store` authenticated response. No real account or
  Supabase project was used in testing.

## Sign-in: warm dashboard styling

**Date:** 2026-12-22. **Status:** Implemented locally; owner manual UI
acceptance remains open.

- Restyled the sign-in page with an orange introduction, labelled inputs and
  a matching action button. The two-panel layout stacks on narrow screens;
  authentication and sign-out error handling are unchanged.
- Five mock-service authentication tests, lint, typecheck, formatting and
  the publication-verified production build passed. Browser checks at 320,
  375, 768 and 1440 pixels confirmed responsive layout, visible focus,
  the return path and the sign-out error retry control.

## Sign-in: equity introduction and full-width panel

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Moved the equity-planning hero, theme carousel and exclusion note to the
  sign-in introduction. The dashboard now starts with the district-frequency
  map and retains an accessible page heading. The sign-in panel fills the
  available main area with reduced vertical spacing and stacks on narrow screens.
- Authentication and equity regression tests, lint, typecheck, formatting and
  the publication-verified production build passed. Production markup checks
  confirmed the relocated introduction, sign-in form and dashboard map order.

## Sign-in: remove nested introduction card

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Placed the equity introduction text, theme carousel and exclusion note
  directly on the orange login background, without the former hero card.
- Authentication tests, lint, typecheck, formatting and the publication-verified
  production build passed. Production markup confirms the introduction and
  carousel remain present without the nested card.

## Sign-in: illustrative map and compact layout

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Added a static, unlabelled district map using the existing approval-gated
  boundaries, with its illustrative caveat and an explicit unavailable state.
  The introduction shows validated equity source labels and retains the theme
  carousel. The sign-in form is more compact and removes the requested copy.
- Widened the shared header and footer relative to the main content, removed
  the header subtitle and made the footer compact and dark while preserving
  its disclaimer, attribution and links.
- Lint, typecheck, formatting, 18 authentication/equity tests, publication
  verification and the production publication build passed. A production
  response check found 75 non-interactive district paths and the caveat.
  The source-verified build and three of 80 pipeline tests remain blocked by
  the absent original workbooks; no source integrity checks were bypassed.

## Sign-in: remove map caption

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the `District boundaries are illustrative, not certified official.`
  caption and its login-only CSS rule from the sign-in district map.

## Sign-in: remove map borders and left-align SVG

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed district path strokes from the sign-in map and left-aligned the
  map figure in the login introduction.

## Sign-in: restyle the exclusion note

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Changed the sign-in exclusion note to a white pill, left-aligned in the
  lower-left area of the login introduction.

## Sign-in: remove visible field labels

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Removed the visible Email and Password labels from the sign-in form while
  retaining accessible names and existing placeholders on both inputs.

## Sign-in: match header brand color

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Aligned the header brand text color with the warm brown text used by the
  sign-in introduction.

## Brand: open-book icon and app icons

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the `UP` header brand mark with an open-book icon and added matching
  SVG, ICO and Apple-touch icon assets.

## Routing: sign-in landing and dashboard

**Status:** Implemented locally; owner manual UI acceptance remains open.

- The default route now sends an unauthenticated visitor through sign-in and
  sends an authenticated visitor to `/udise-plus`. A sign-in without an
  explicit return destination defaults to `/udise-plus`.
- Preserved the existing Equity Planning page at `/equity-planning` and
  updated the shared navigation and route documentation.
- Added authentication regression coverage for the default redirect target
  and sign-in fallback.

## Authentication: separate sign-out and inactivity timeout

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Styled Sign out as a red, white-text control in its own card, separated from
  the dashboard navigation on desktop and in the mobile menu.
- Added automatic sign-out after one hour without pointer, keyboard, touch or
  scrolling activity. Visibility changes recheck elapsed inactivity when
  background timers are throttled.
- Added a boundary test for the one-hour timeout.

## Entry 85: Show source-ranked parameter evidence from the district map (2026-12-21)

- Removed the parameter-map-specific filters; the map defaults to the first
  published indicator. Map districts are clickable and keyboard-operable.
- Selecting a district displays only the parameter groups where the district
  is named in source Bottom 10 lists, with each indicator's source-list rank,
  cached value and period below the map legend. This is not a composite
  vulnerability score; inferred units and secondary-source limitations remain
  explicit.
- Updated the Equity Planning design, technical, module, data-coverage and
  current-status documentation. No source observations or generated data
  changed.
- Verified with 10 focused Node tests, lint, typecheck, formatting, the
  publication-verified production build, and browser checks for removed map
  filters plus click and keyboard district selection.

## Map legends and compact district evidence (2026-12-21)

- Placed each Home map's stretching legend alongside its red italic selection
  notice, with wrapping and reduced-motion support. Removed the parameter-map
  heading and pills while retaining the indicator, source, direction and
  inferred-unit caveats in a plain note.
- Compacted the selected district's parameter evidence into themed groups using
  the existing parameter accents. Source-listed ranks, values and periods are
  unchanged.
- Lint, typecheck, formatting, 20 focused Node tests and the
  publication-verified production build passed. Browser checks verified
  inline legends at 1440px, wrapping and reduced motion at 320px, and
  keyboard selection with parameter accents. Owner manual UI and source
  regeneration remain open.
