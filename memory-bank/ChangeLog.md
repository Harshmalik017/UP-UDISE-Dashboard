# Changelog

Recent verified changes. Use the [memory-bank index](./index.md) for current
page context; read history only for an issue, milestone, or decision.

## Archive index

- [December 2026: documentation, pipeline, and initial dashboard](./History/december-2026-foundation.md)
- [December 2026: dashboard, Equity Planning, and sign-in iterations](./History/december-2026-dashboard.md)

## Decision register (consolidated)

The [historical decision register](./History/decisions.md) records the
numbered decisions and their superseded boundaries. The [PRD](./PRD.md)
records current requirements and [open gates](./PRD.md#open-gates).

### DEC-024: Local illustrative NFHS map and completion verification

[Read DEC-024](./History/decisions.md#dec-024-local-illustrative-nfhs-map-and-completion-verification).

### DEC-042: Analytics category dropdown and navigation cleanup

[Read DEC-042](./History/decisions.md#dec-042-analytics-category-dropdown-and-navigation-cleanup).

## Cloudflare Workers Builds default command (2027-01-01)

- Make `npm run build` automatically produce an OpenNext Worker when Cloudflare
  sets `WORKERS_CI=1`. Keep standard Next.js output elsewhere and keep
  `npx wrangler deploy` unchanged. The adapter calls `npm run build:next`
  directly so its inner build still verifies the publication without recursing.
- Both build paths and the OpenNext no-upload deployment preflight passed.
  All 14 deployment and local Worker tests, type checking, and touched-code
  lint and formatting passed. The bundle and static assets fit Workers Free
  size limits. No live deployment was performed.

## Cloudflare deployment build-order correction (2027-01-01)

- Correct the Cloudflare Build command to `npm run build:cloudflare`; keep
  `npx wrangler deploy` as the Deploy command. The first hosted Next.js build
  passed, but deployment failed because the OpenNext output did not exist.
- Remove Wrangler's custom build. Real deploys delegate to OpenNext before
  custom builds run, whereas plain Wrangler dry-runs skip that delegation.
  The earlier no-upload check therefore did not cover this failure.
- Make local preview build explicitly, remove the now-unneeded test override
  and document the adapter's own deployment preflight command. Source inputs,
  publication files and dependency versions are unchanged.
- Verification: the Worker build and `opennextjs-cloudflare deploy --dry-run`
  passed, including compiled-config retrieval and static-cache preparation.
  All 13 deployment and local Worker regressions, lint, type checking and
  touched-code formatting passed. No account deployment was performed.

## Cloudflare Workers adapter and private runtime data (2027-01-01)

- Add the approved OpenNext and Wrangler dependencies and patch Next.js with its
  ESLint configuration to the adapter-supported 16.5.2 release.
- Preserve `npm run build` and `npx wrangler deploy` as the owner's Cloudflare
  settings. Wrangler builds a fresh Worker, prepares a read-only static cache
  and packages 110 runtime data files as private compressed modules. No paid
  storage bindings, account changes, source regeneration or hosted deploy occur.
  The build setting and custom-build approach are superseded by the correction
  above after the first hosted deployment attempt.
- Keep synchronous, memoised data loading under Node.js and Workers with the
  same decompressed bytes and existing integrity checks. Ignore generated
  Worker output and local runtime files in Git, lint and TypeScript scanning.
- Add focused packaging regressions and local HTTP smoke tests with mock
  Supabase authentication. Record account and live CPU/memory verification as
  open; OpenNext's experimental proxy/cache support is not concealed.
- Verification: the Worker build and Wrangler no-upload deployment check pass;
  76 focused Node tests include seven passing Worker HTTP checks and form-action
  sign-in. Lint, type checking and touched-file formatting pass. Full formatting
  retains the pre-existing unrelated stylesheet warning. npm installation
  reports dependency advisories; these checks do not constitute a security audit.
- Measured 13,187.78 KiB of Worker modules and 55 static assets within published
  free-plan size limits; the offline startup profile measured 475.1 ms active
  time locally. None of these measurements certifies hosted CPU/memory quotas.
- Before publication, reran lint, type checking, formatting, data tests and the
  standard production build. Lint, types and build passed; formatting retains
  the unrelated stylesheet warning. Of 84 Python tests, 81 passed and three
  errored only because the original UDISE+ workbooks are absent.

## Hosting cleanup and default build compatibility (2027-01-01)

- Remove the former hosting configuration, ignore entry and provider-specific
  documentation references. Historical evidence is retained with provider-neutral
  descriptions; current hosting notes target Cloudflare Workers.
- Make `npm run build` verify the committed publication with Node before
  compiling Next.js. Move the original Python source-hash and reproducibility
  gate to `npm run build:source`; no source validation is silently skipped.
- Remove the temporary `build:deploy` alias in favour of the owner's standard
  build command. Preserve the data-integrity regressions and publication files.
- The owner's `npx wrangler deploy` setting is still blocked on a compatible
  Workers adapter, Wrangler configuration and free-plan validation. No dependency
  installation, source-data changes or hosted deployment are included.
- Verification: `npm run build` verified 124,755 observations across 104
  partitions and compiled successfully; all four deployment integrity
  regressions and the repository-wide former-provider reference check passed.

## Platform-independent deployment build name (2027-01-01)

- Rename the Node-only deployment command to `npm run build:deploy` and update
  the existing hosting configuration and current documentation. This temporary
  alias was superseded by the default-build change above.
- Preserve publication integrity checks and the separate source-verified local
  build. This naming change does not add or verify Cloudflare Workers support.
- Verification: `npm run build:deploy` and all four deployment integrity
  regressions passed.

## Finance highlighted reports and snapshot cards (2026-12-25)

- Add the 2026-27 Key issues and directions table dialog in a red highlighted
  card, alongside the activity and progress cards, and remove it from the
  explorer. Preserve supplementary-info dialogs only where source details exist.
- Give snapshot figures separate year/date-pill cards and tinted headings,
  retaining source qualifiers, and equalize the education comparison year
  panels while stating their fresh-approval basis outside the cards.
- Finance regressions, lint, type checking, contrast, publication verification
  and the production build passed. Full formatting reports an existing warning
  in an unrelated stylesheet; three data tests require absent source workbooks.

## Finance activity and progress tables (2026-12-25)

- Consolidate activity and progress into two cards with year-specific table
  dialogs. Move the 2025-26 spill-over and surrender report into the progress
  card, label its distinct basis, and remove it from the explorer.
- Add Equity activity and Progress on earlier works cards above the report
  explorer, with source-labeled tables and year-specific info dialogs for
  their retained notes and supplementary figures.
- Present both equity report years separately and keep the distinct spill-over
  and progress reporting bases and the equity-linkage explorer report.
- Finance regressions, lint, type checking, publication verification and the
  production build passed. Source regeneration requires the absent workbooks.

## Finance snapshot report dialogs (2026-12-25)

- Remove the in-page quick links and center the snapshot View more buttons,
  styling them as prominent pill-shaped actions with an arrow.
- Add a View more dialog to each of the five snapshot cards, with separate
  2025-26 and 2026-27 controls that show only the corresponding source section.
- Remove Budget overview from the report explorer now that those sections are
  available from the snapshot cards.
- Keep each overview section's final source note in its snapshot dialog.
- Preserve source periods, values and reporting bases.
- Finance regressions, lint, type checking, publication verification and the
  production build passed. Full formatting reports the existing
  `equity-planning.css` warning; three data tests require the absent workbooks.

## Finance page copy cleanup (2026-12-25)

- Remove the duplicate equity-activities disclosure from the comparison area;
  activity records remain available through the report explorer.
- Remove the standalone recommended-component Total card from the comparison;
  retain education-level totals and the source reports.
- Render both sub-component sections as tables, showing the 2025-26 approved,
  expenditure and unspent totals and the 2026-27 proposed and recommended totals.
- Remove the redundant sub-components dialog description and hide source page
  references from its two section headings.
- Remove the selected orientation, introductory and report-context text, plus
  the recommended totals and spill-over comparison notices. Retain the other
  source notices, financial values and report content.
- Remove the selected finance hero description paragraph.
- Show small bordered percentage pills inline after 2026-27 values in both fresh-budget and recommended-component comparison cards.
- Show upward and downward arrows inside the inline finance percentage pills.
- Arrange recommended components in two refined table cards with a full-height highlighted Total card in the right column.
- Improve recommended table heading contrast and place percentage changes in a separate column.
- Add component and total detail dialogs with both years' source fields and notes; remove Major Components from the report picker.
- Present component details in a side-by-side source-report table with the original field labels and notes.
- Remove the repeated Sub-component prefix from sub-component card headings.
- Group component dialog measures into recurring, non-recurring and total columns, with standalone measures in separate cards.
- Give the component dialog's Close button a red background and white text.
- Display standalone dialog measures inline without empty report entries, while identifying omitted reports.
- Remove the comparison guidance notice and shorten the budget heading; retain the total-fresh basis in year labels.
- Group equity activities by source equity area, with separate year panels and explicit empty years.
- Place each equity activity's level, units and amount in three compact side-by-side cards.
- Show individual equity activities row-wise; pair only unambiguous exact source labels across years.
- Move the complete sub-components report to a comparison-area dialog; its
  button is report-wide because the source does not map rows to major components.
- Split component details into a Recommended card and a second card for
  Proposed, Approved, Expenditure and Utilisation Percentage, without visible column headers.
- Split each component measure into its own table card, retaining the requested
  order and screen-reader column headings.
- Use unavailable styling for percentage pills when reporting bases differ.
- Show only approved total, expenditure total and unspent in a 2025-26
  sub-component table; keep the 2026-27 section in its source-defined format.
- Highlight sub-component cards red when all displayed approval/expenditure
  totals (2025-26) or proposal/recommendation totals (2026-27) are numeric zero.
- Remove the 2025-26 card expansion switch in the tabular sub-component view.

## Finance page usability polish (2026-12-25)

- Refresh all `/finance` sections for easier scanning without changing figures:
  clearer hero/context copy, descriptive quick links, a short "how to use"
  orientation banner, improved snapshot card guidance, richer comparison
  section context, and clearer two-step report explorer status text.
- Keep all source values, units, periods, markers and report structures
  unchanged; this is presentation-only UI refinement.
- Finance regressions (`node pipeline/test_finance.mjs`), lint, type checking,
  publication verification and publication-only production build passed. Global
  `npm run format:check` still reports the pre-existing
  `src/app/styles/equity-planning.css` formatting warning.

## Finance navigation and budget explanations (2026-12-25)

- Add keyboard-accessible jumps to the snapshot, comparison and reports.
  Define budget terms on the snapshot cards, clarify comparison guidance,
  and label period and report selection as two steps.
- Keep the published figures, units, reporting bases and calculations
  unchanged. Finance regressions, contrast tests, targeted lint and formatting,
  type checking and the publication-only production build passed.
  The local browser redirected to sign-in; owner visual review remains open.

## Finance component change indicators (2026-12-25)

- Show source-reported recommended-component percentage changes as directional
  pills, preserving missing markers and flagging mismatched prior-year bases.
- Eighteen Finance regressions and three contrast tests passed. Lint and the
  production build are deferred at the owner's request; UI review is open.

## Finance notice cleanup (2026-12-25)

- Hide standalone printed-crore notes when the figures are already displayed
  in lakh, and remove the fresh-approval comparison pill while retaining its
  reporting-basis caveat in the comparison guidance.
- Seventeen Finance regressions, lint, type checking, changed-file formatting,
  publication verification and a publication-only production build passed.
  Owner UI review remains open.

## Finance comparison card refinements (2026-12-25)

- Add contextual icons to comparison headings, distinguish fresh and
  recommended groups by colour, and show each year's amount in a nested card
  with concise period and unit labels.
- Sixteen Finance regressions, three contrast tests, lint, type checking,
  changed-file formatting, publication verification and a publication-only
  production build passed. Owner UI review remains open.

## Finance comparisons and component cards (2026-12-25)

- Place comparison cards above the report explorer and remove the view switch;
  preserve both years, source values and differing comparison bases.
- Group major-component R, NR and total fields, emphasize individual figures,
  add contextual icons and organize supplementary figures and source notes.
- Make the record expansion pill reflect individual and hidden cards, including
  mixed states. Sixteen Finance regressions, three contrast tests, lint, type
  checking, changed-file formatting, publication verification and a
  publication-only production build passed. Owner UI review remains open.

## Finance report clarity (2026-12-25)

- Add contextual report and card icons, coordinated education-level tints,
  and full-width inline source notices.
- Group related performance and spill-over fields for both overview periods
  without altering source figures or implying cross-period comparisons.

## Finance compact layout (2026-12-24)

- Tighten the header, snapshot and notices, and switch between **Financial
  reports** (default) and **Compare years** instead of stacking both.
- Long reports use collapsed multi-column cards with up to three headline
  figures, showing the first 12 plus total rows until **Show all records** is
  chosen. **Expand all** and **Collapse all** act on the cards. Search and
  record counts stay removed; publication values are unchanged.

## Finance alerts and grouped amounts (2026-12-24)

- Show source discrepancies with red warning-triangle alerts and ordinary
  source notes as yellow warning pills. Highlight the key-issues report in red.
- Group fresh recurring, fresh non-recurring and total fresh amounts together;
  show spill-over and the inclusive approved total separately.
- Hide printed-total and check-only fields from the page while keeping every
  source value unchanged in the publication.

## Finance report cards (2026-12-24)

- Replace horizontally scrolling report tables with responsive record cards
  that label each value. Long lists use expandable cards with a short preview;
  totals, missing values and raw-value tooltips remain available.
- Keep district rank workings separate and expandable. The comparison tables
  and original source publication remain unchanged.

## Finance year comparisons (2026-12-24)

- Add side-by-side comparisons of fresh approvals by education level and
  source-recommended totals by major component for 2025-26 and 2026-27.
- Add an expandable period-labelled list of equity activity lines. Do not
  calculate changes for activities that differ between years or compare
  spill-over totals with different reporting bases.
- Keep all original report data available below the comparison section.

## Finance navigation, period pill and note cleanup (2026-12-24)

- Move Finance above UDISE+ in the shared desktop/mobile navigation.
- Remove the header's amount-unit subtitle and present its PAB reporting
  period as a rounded pill. Retain units on individual amounts and tables.
- Remove standalone Note/Reading commentary boxes, including the selected
  overview discrepancy note. Retain all tables, section headings and
  supplementary numeric rows without note boxes; leave the complete source
  publication unchanged.
- Eleven Finance/navigation regressions, three contrast tests, lint, type
  checking, changed-source formatting, publication integrity and the production
  build passed. Owner manual UI review remains open.

## Finance heading visibility and five-card row (2026-12-24)

- Fix the header's white-on-white text by qualifying the Finance hero panel
  style so the later shared panel background cannot override its navy fill.
  Check Finance's remaining headings, table fills and navigation styles for
  the same cascade conflict.
- Place five snapshot cards in one row from 1200px. Combine expenditure and
  utilisation in one card while retaining all twelve figures and their
  reporting bases. Use three, two and one columns at narrower breakpoints.
  Keep amounts on one line, put currency units below them and prevent the
  header icon from shrinking.
- Nine Finance regressions, three contrast tests, lint, type checking,
  changed-source formatting, publication integrity and the production build
  passed. Owner manual UI review remains open.

## Finance snapshot and report refinement (2026-12-24)

- Pair the twelve original summary figures in six compact metric cards.
  Preserve each date/reporting basis, including before/after-cancellation
  spill-over, without inventing comparison deltas.
- Keep report navigation beside the tables on wide screens and horizontal on
  smaller screens. Preserve matching reports when changing periods. Separate
  district rank workings from the main allocation table without dropping cells,
  and give multi-part report sections clearer headings.
- Remove the selected workbook-provenance and source/definition accordions.
  Keep the source publication and financial values unchanged; original
  provenance remains in the publication and documentation.
- Eight Finance regressions, three contrast tests, lint, type checking,
  changed-source formatting, publication integrity and the production build
  passed. Owner manual UI review remains open.

## Finance page layout refinement (2026-12-24)

- Remove the attached row/column counts, explanatory paragraphs and search
  controls from `/finance`, including the unused search logic.
- Replace the tall worksheet index with compact period controls and a horizontal
  report selector. Refresh the navy header, responsive budget cards, alternating
  table rows, highlighted totals and expandable linkage cards using existing
  design tokens. Keep source citations/definitions in collapsed report details.
- Preserve all financial values, tables, missing markers and the underlying
  publication. Owner manual UI review remains open.
- All six Finance regressions, seven focused extraction/contrast tests, lint,
  type checking, changed-source formatting, publication integrity and the
  production build passed.

## Finance presentation cleanup (2026-12-24)

- Remove the selected introductory financial-context aside from `/finance`.
- Remove technical worksheet names, column letters, source row numbers and
  cell/formula addresses from summaries, navigation, tables, notes and tooltips.
  Embedded source references use readable report labels. Keep financial
  figures, table content and numeric raw-value tooltips; retain original
  provenance and cached formulas in the unchanged publication.
- All six Finance regressions, lint, type checking, changed-source formatting,
  publication integrity and the production build passed. Owner manual UI
  review remains open.

## Complete PAB Finance page (2026-12-24)

- Add `/finance` and its sidebar entry without replacing the existing UDISE+
  state Finance reports. Show both year summaries and every PAB worksheet:
  components, sub-components, activity lines, spill-over/progress, issues,
  district allocations/targeting and all 16 equity/PAB linkage chains.
- Publish all 6,791 populated cells in 486 nonempty rows from the 11 PAB sheets
  plus linkage, using a deterministic read-only extractor with pre/post
  verification of the registered workbook SHA-256. Preserve cached formulas,
  raw markers, source coordinates, formats, all 75 district rows and rank workings.
- Retain all source notes and discrepancies, distinguish physical quantities
  from amounts, and label workbook-author recommendations and calculations as
  secondary-source analysis. This is the owner's local-display exception under
  OQ-013, not primary-source or public-release acceptance.
- Verification: exact source reproducibility with pre/post hashes, 26 focused
  Node regressions, four Finance extraction tests, lint, type checking,
  changed-source formatting, publication integrity and the production build
  passed. The full data suite passes 81 of 84 tests; three require the absent
  original UDISE+ workbooks. Full-source formatting still flags the unchanged
  equity-planning stylesheet. Owner manual UI review remains open.

## Equity workbook corrections (2026-12-24)

- Replace the equity snapshot with the hash-verified 23 Dec revision. Align
  Access A1-A3 with their correct ratio series and read Digital X1 and X5
  directly as shares without internet.
- Use the revised Bottom 10 lists. Counts change for 36 districts, including
  Jhansi (11 to 9); the other 115 indicator records are unchanged.

## UDISE+ district selector and map (2026-12-23)

- Use the shared accessible Base UI Select for district lookup, preserving
  factsheet selection and auto-navigation behavior.
- Give observed school-count districts a uniform fill and update the legend;
  no-data hatching and accessible district values remain.
- Lint, typecheck, formatting, the focused district-dialog suite, publication
  integrity verification and production build passed. Three of 80 data tests
  remain blocked by missing source workbooks; owner manual UI review remains
  open.

## District evidence category counts (2026-12-23)

- Shortened the selected-district subtitle to "Most vulnerable".
- Category badges show district memberships / total indicators in that display
  category, reusing the existing category classification, including the split
  Access, ECCE and Poverty groups.
- All 17 focused equity tests, lint, type checking, formatting and the
  publication-verified production build passed. Three data tests remain blocked
  by absent source workbooks; owner manual UI review remains open.

## District Ranking page (2026-12-23)

- Renamed Indicator-Wise to District Ranking at `/district-ranking`; the old
  URL redirects with its query parameters.
- Listed all districts using existing map values. At the owner's request,
  numeric values receive consecutive worse-first ranks beyond 15, breaking ties
  alphabetically; missing values remain unranked. Removed the explanatory
  paragraph and the title's "District ranking: " prefix. Primary-source
  reconciliation remains open. The table
  scrolls independently with fixed headings; on narrow screens it stacks below
  the map.
- The requested spreadsheet is deferred pending source verification and export
  clearance.
- All 31 focused tests, lint, type checking, formatting, a publication-verified build
  and isolated browser checks passed. Owner manual review remains open.

## Sign-in wait recovery (2026-12-23)

- Bound Supabase authentication requests and report sign-in failures so a
  stalled service does not leave the form waiting indefinitely.
- Offer a reload link when sign-in remains pending, and remove the protected
  dashboard prefetch that redirects unauthenticated visitors back to login.

## Sign-in layout and equity map scales (2026-12-23)

- Keep the dashboard content full-width after client-side sign-in even when
  Next.js retains the hidden login page.
- Use the same three light-to-red colors on the frequency and indicator maps.
  Frequency bands are 0–12, 13–25 and 26+ source-list memberships; their
  legend, district labels and selected-district connector match the map.
  The indicator map retains its direction-aware relative-value bands.

## shadcn/ui admin shell, navy theme and shade-aware text (2026-12-23)

- Added shadcn/ui (Base UI) components and a navy theme with an orange accent.
- Rebuilt the sidebar, header, footer, login, buttons and dialogs; the footer
  now shows on every page.
- Table rows and map labels use white text on dark shades. The two darkest map
  reds changed to `#dc2626` and `#991b1b` so white text passes 4.5:1.

## Equity layout and focus-map polish (2026-12-23)

- Removed the header `Menu` button and retired the mobile drawer component.
  Navigation now uses the sidebar with refreshed link styling and a tighter
  shell content fit to reduce right-side empty space.
- Updated the district-frequency map panel to use a slightly smaller map
  footprint (about 10% zoom-out), shifted upward for better on-screen label
  legibility, and a smoother five-step colour ramp.
- Districts with more than 25 source-list memberships now render in a strong
  red shade, and the `section.equity-focus-priorities` card is removed.
- Login form now prefetches `/district-wise-gaps` so post-sign-in navigation is
  faster after credentials are accepted.

## UI, structure and speed audit (2026-12-23)

- Speed: data, boundary and equity loaders now memoise per process instead of
  per request; sign-in no longer validates the 1.1 MB equity JSON; icon assets
  skip the proxy; Geist is applied (it was loaded but overridden by Arial);
  `District-wise gaps` no longer receives per-district values it does not use.
- Structure: removed empty route folders, the dead `analytics` and `districts`
  loading routes, six duplicate `loading.tsx` files (one root file replaces them),
  five unused components, the unused `equity-comparison` and `equity-map-labels`
  libraries with their tests, the shadcn Button, `components.json`, the `cn` and
  `class-variance-authority` packages, and the stale `IMPLEMENTATION_PLAN.md`.
  PDF/XLSX files stay under their documented deferral.
- Shell: the Menu trigger now sits in the header (it was absolutely positioned and
  scrolled away); one `AppDialogPopup` serves all dialogs; inactivity logic moved to
  `InactivitySignOut` and no longer reschedules a timer on every pointer move; the
  footer moved into the login page so it sticks to the viewport bottom. The
  mobile drawer links now match the sidebar (orange) instead of navy.
- Styles: `globals.css` (3,858 lines) became ordered partials in `src/app/styles/`;
  about 120 dead rules, duplicate blocks and the appended override layers were
  merged; recurring hex colours became `--palette-*` tokens with the same values;
  Tailwind `orange-*` utilities became classes. `validate_color_contrast.py` now
  reads `tokens.css` and checks the brand pairs (54 pairs, none failing).
- Docs: rewrote the stale AGENTS.md scope section, added UI/structure/performance
  conventions, extended the index and architecture notes, and removed links to the
  deleted plan. Open decisions are in the PRD open gates.
- Verification (once, before commit): lint, type check, format check and 28 node
  tests passed; the publication-verified `next build` passed. Three Python tests
  and the source-gated `npm run build` need the original workbooks, which are not
  in this workspace.

## Factsheet load-time follow-up (2026-12-23)

- District factsheet dialogs no longer build and serialize the full 104-table
  CSV payload during view render. CSV is now generated on demand through
  `/api/factsheet-csv?area=...`, while notes remain available in the same export
  control.
- Added memoized factsheet report assembly (`loadFactsheetReport`) for export
  requests and raised partition cache capacity to reduce repeated file re-reads.
- Kept the district failure case in-dialog with a dedicated error card.

## Dashboard layout and navigation (2026-12-23)

- Added a compact desktop sidebar toggle, aligned the sticky sidebar below the
  flush top bar, and extended the combined navigation and content frame to
  both viewport edges.
- Updated the district selector and section headings to match the orange
  theme, increased the dashboard map height limit, and moved the touched
  layout and navigation styling to Tailwind utilities.
- Existing shared and data-dependent CSS remains in place. Owner visual,
  keyboard and responsive review remains open.
- Removed the remaining shared frame offsets and aligned the sticky sidebar
  exactly beneath the header so it does not shift upward when the page scrolls.
- Lint, type checking, formatting, 28 focused tests and the
  publication-verified build passed. Three source-integrity tests and the
  source-gated build remain blocked by missing original workbooks.

## Full-height dashboard navigation (2026-12-23)

- Pinned the header and desktop navigation card while scrolling, sized the
  navigation card to the remaining viewport height, and added a `Menu` heading.

## Readable district-frequency map (2026-12-23)

- Removed the map's viewport-height cap so it uses the available width at its
  native aspect ratio and district names render larger.

## Simplify Indicator-Wise card framing (2026-12-23)

- Hid the visible page title while retaining its accessible heading and
  removed the border around the Bottom-15 card.

## UDISE+ dashboard cleanup (2026-12-23)

- Removed the separate Data Sources section and its unused renderer from the
  UDISE+ dashboard. Other source labels and export metadata are unchanged.
- Restored distinct surfaces, borders and spacing for summary, indicator,
  chart and report cards while retaining the compact warm-coloured headers.

## District-frequency map sizing (2026-12-23)

- Enlarged the responsive district-frequency map within the available
  viewport, preserving its proportions and scrollbar-free map container.

## District and indicator navigation (2026-12-23)

- Split district-frequency evidence and indicator rankings into District-wise
  Gaps and Indicator-Wise pages; the old equity URL redirects with its query.
- Compacted navigation and map layout, moved sign-out to the header, hid the
  authenticated footer, and unified UDISE+ headers, pills and chart buttons.
- Route and equity tests, lint, type checking, formatting and the
  publication-verified production build passed.
- Original workbook inputs remain unavailable, so the source-gated build is
  blocked; owner visual, keyboard and responsive review remains open.

## Dashboard navigation and district dialogs (2026-12-22)

- Added a responsive left navigation, manual sign-out confirmation and
  centered circular loading feedback. Inactivity sign-out remains automatic.
- Replaced standalone and embedded district routes with server-rendered
  dashboard factsheet dialogs, preserving topic filters and exports.
- Preserved UDISE+ content while flattening cards other than the map and hero,
  and changed its map to an orange numeric scale.
- Focused tests, lint, type checking and the publication-verified build passed.
  Three of 80 pipeline tests and the source-gated build remain blocked by the
  missing original workbooks; owner UI review remains open.

## Equity Planning after sign-in (2026-12-22)

- Successful sign-in now opens Equity Planning, including when another
  protected page was requested. The authenticated `/` route remains unchanged.
- Auth tests, lint, type checking and the publication-verified build passed.
  The source-gated build remains blocked by the missing original workbooks.

## Route-first context and leaner map payloads (2026-12-22)

- Made the [index](./index.md) the default reading entry. All active pages have
  route owners; [UDISE+](./Routes/udise-plus.md) and
  [Equity Planning](./Routes/equity-planning.md) also have element lookups.
  The district-map legend lookup reads about 5.3 KiB of guidance before code,
  compared with about 449 KiB for the previous four required references.
- Archived older notes and numbered decisions separately from routine reads.
  Preserved linked decision anchors and historical verification evidence.
- UDISE+ sends only the observation fields its client map uses. Equity
  Planning sends district values keyed by canonical ID, preserving the
  original values, markers, ranks, and benchmark metadata.
- In the production output, uncompressed route payload fell from 1,138,402 to
  922,402 bytes for Equity Planning and from 623,643 to 607,222 bytes for
  UDISE+. The rendered body, excluding runtime scripts, matched on both pages.
- Lint, type checking, 23 targeted tests and the publication-backed build
  passed. The source-gated build still needs the original workbooks, and
  owner UI review remains open.

## Refine Equity Planning evidence presentation (2026-12-22)

- Added red styling to the priority summary and thicker borders to the two
  Home cards. Removed the parameter-map prompt and empty-state prompt.
- The selected district is bold beside a pulsing factsheet link; the subtitle
  and membership count share a row. The evidence panel has a thicker red
  border, a slightly wider table and inline values. Each distinct source is
  listed once per parameter group, without numbered per-indicator references.
- Lint, typecheck, formatting, 10 focused map/equity tests, and the
  publication-verified production build passed. Browser checks at 1440px and
  320px verified the red styling, link, inline values, removed prompts,
  responsive layout and reduced-motion behavior.
- A broader focused run had one unrelated stale assertion expecting source
  ranks from `getDistrictBottomTenParameters`; its current return type does
  not include ranks. The other 19 tests passed. Owner manual UI review remains
  open.

## Rename Dropout Retention display label (2026-12-22)

- Changed the user-facing label to "Dropout & Retention" across the Home theme
  pill, map evidence and parameter selector, and district factsheet navigation
  and card heading.
- Preserved "Dropout Retention" as the source parameter key used by data and
  filtering. Updated the display-label mapping test.
- The label mapping test, lint, typecheck, formatting and
  publication-verified production build passed. Browser checks confirmed the
  new text in Home and district factsheets, with no old label visible in those
  UI elements.

## Present district evidence as indicator cards (2026-12-22)

- Replaced the selected-district evidence list rows with matching-height cards
  in three columns. Centered each heading, bold district value and UP/direction
  pills; removed the "Value:" prefix and added an up/down arrow to the
  "Worse when" pill.
- Kept the cards within the existing evidence-height cap. Indicator values,
  UP references, source directions and selection behavior are unchanged.
- Lint, typecheck, formatting and the publication-verified production build
  passed. Browser checks at 1440px and 320px confirmed three columns, matching
  132px heights, centered values, both arrow directions and no card overflow.
  Owner manual UI review remains open.

## Keep equity indicator details complete and compact (2026-12-22)

- Removed title clamping from selected-district evidence; full indicator
  titles now wrap without ellipses. Placed the UP pill beside the bold
  indicator value, tightened the direction-pill spacing and retained matching
  card heights.
- Applied the value/UP-pill and arrow-direction presentation to the View all
  120 indicators dialog and district factsheets. The dialog shows five cards
  per row on wide screens and adapts to narrower screens.
- Browser checks verified 49 selected-district cards at 1440px and 320px,
  all 120 dialog cards with five columns at 1440px, and all 120 district
  factsheet cards at desktop and phone widths. Full titles, inline UP values,
  direction arrows and compact card spacing were confirmed. Lint, typecheck,
  formatting, whitespace checks and the publication-verified production build
  passed. Owner manual UI review remains open.

## Collapse and align district parameter groups (2026-12-22)

- Collapsed selected-district indicator card cells by default and added
  keyboard-operable parameter toggles with `aria-expanded` and `aria-controls`.
  Parameter names align left; counts and source pills align right, followed
  by a downward chevron in a red-bordered circle that rotates when expanded.
- Lint, typecheck, formatting, whitespace checks and the publication-verified
  production build passed. Browser checks verified all parameter groups start
  collapsed, keyboard activation expands and collapses cards, header metadata
  aligns consistently, the chevron rotates, and the 320px layout has no
  horizontal overflow. Owner manual UI review remains open.

## Equity Planning: split Access, ECCE and Poverty display groups

**Status:** Implemented locally; owner manual UI acceptance remains open.

- Replaced the combined R14 display label with separate Access (A1-A3), ECCE
  (A4-A6) and Poverty Indicators (A7) groups in the hero, selectors,
  selected-district evidence, all-indicators dialog and district factsheets.
- Kept the published source parameter, indicator IDs, values and ordering
  unchanged. A7 remains identified by its source title as a poverty proxy.
- Added regression coverage ensuring every published indicator maps to
  exactly one display group.
