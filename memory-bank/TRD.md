# Technical requirements

## Application

- Next.js App Router, React, TypeScript, Tailwind CSS, Lucide and Recharts.
  Installed versions and commands are in [package.json](../package.json).
- The application reads generated JSON for UP and a same-measure India
  benchmark snapshot used in Home and district-factsheet benchmark pills. There
  is no application database or live data ingestion. Supabase Auth provides
  email/password sessions for existing users; the server validates users on
  protected requests, refreshes cookies and prevents shared response caching.
  The dashboard signs users out after one hour without interaction.
  The login page and static framework assets remain public. No roles or
  registration UI are implemented.
- The default route (`/`) sends unauthenticated visitors through `/login` and
  authenticated visitors to the UDISE+ dashboard (`/udise-plus`). Successful
  sign-in always opens District-wise Gaps at `/district-wise-gaps`, without retaining
  protected return destinations. District factsheets render in dashboard
  dialogs selected by query state; standalone and embedded district routes
  are removed. The standalone Comparison and
  Indicators category routes are removed; factsheet topic reports
  remain. See [design](./DESIGN.md) and [modules](./Modules/).
- Interactive filters use supported source combinations and source-specific
  periods; invalid selections must be visible. Unknown district IDs must not
  display another district's data.
- District-wise Gaps renders the frequency map and priority summary; Indicator-Wise
  renders the 75-district discovery panel. Shapes use native links to the existing district
  dashboard dialogs; district names are drawn over their shapes. Aspirational labels and district hero subdetails share
  a canonical-ID-to-Tab-1 profile join that fails on a missing district.
  Factsheets reuse the warm Home wrapper and retain published source reports,
  CSV exports and existing query-driven topic views below the equity cards.
  Their first card crops the approved path to the individual district outline.
  DistrictJump's opt-in automatic-navigation mode renders a label and dropdown
  above the factsheet hero, without a submit button. Its selection follows the
  dialog selection; submit-based pickers open the same dialog. Shared
  `equity-theme-*` CSS classes coordinate Home parameter pills/maps and district
  parameter anchors/cards. Indicator grids use 2/4/6 columns at below-640px,
  640px and 1200px viewports. The shared glass header and dark footer have
  forced-colors fallbacks; data surfaces remain opaque.
- The equity introduction and its animated
  theme rows appear directly on the login introduction without a nested card;
  a non-interactive, unlabelled district map uses the same approval-gated
  paths. Source pills use the
  equity snapshot's validated source labels. The shared header and compact
  dark login footer extend beyond the main content's horizontal inset. The desktop
  sidebar and mobile drawer contain the main navigation; sign-out is in the header.
  Home begins with the frequency map and
  retains a visually hidden page heading. The login panel fills the available
  main content area and stacks on narrow screens. One root
  [loading.tsx](../src/app/loading.tsx) provides the page loading message for
  every route. No section rail or mobile section tabs are mounted.
  The district discovery panel has local Parameter/Indicator state. Its linked map uses
  equal-width numeric colour bins and a hatched missing-data class; its table
  shows up to 15 reported district values ranked by the source direction,
  with alphabetical tie-breaking. The map and compact table share three
  light-yellow, orange and red bands, with red at the worse end of the source direction;
  the legends mark that end `Poor` without numeric endpoints, and show a
  no-data key only when values are missing. Equal-valued data are labelled as
  such rather than classified as poor.
  the UP value appears once in the table heading. The compact ranking sits
  in reserved space at the map canvas's upper right and scrolls with the map
  on narrow screens. Both map legends fit their content alongside the selection notice
  above their maps and wrap on narrow screens. Blue flags centered above district names,
  legend keys and hover/focus
  tooltips identify source-flagged aspirational districts on both maps. A red
  italic notice gives map and filter guidance; reduced motion disables its
  blink. The legend retains an accessible illustrative-boundary caveat, and source and
  ranking caveats remain in the source pill's tooltip and accessible text.
  It reads all 120 non-ST source lists from the committed equity snapshot,
  retaining the `Worse when` direction rather than using the former
  independent indicator explorer. District values are joined by canonical ID
  and exact source code from the referenced ranking sheet; UP references must
  match both sheets. Source/period, unit-heading inference and cell provenance
  are retained. The 15-row ranking is computed from cached secondary-source
  values and is not new primary reconciliation. No trends are inferred.
  A district-frequency map shows all 75 districts' counts across the 120
  source Bottom 10 lists, with higher counts at the red `More frequent` end.
  Hovering or keyboard-focusing an unselected district shows its count out of
  120 indicators. The selected district's map tooltip is suppressed; its
  arrow pill shows the count instead. A selection notice replaces the evidence
  panel until a district is selected. After the map legend, a scrollable dialog
  lists all 120 indicators with their source, UP value and "Worse when"
  direction, retaining the inferred-unit qualification. Parameter-coloured
  cards show sources in their headings and preserve per-indicator source
  labels in groups containing more than one source.
  Selecting a district by click or keyboard
  shows the parameters whose source Bottom 10 lists name it and the matching
  indicators with their values and periods beside the map; source-rank labels
  are omitted. Each parameter group displays one source label without a
  derived suffix or repeated per-indicator references. The bordered,
  parameter-coloured evidence panel shows the district's membership count out
  of 120 in its heading. At wide widths it begins alongside the map toolbar,
  uses half the available space beyond the map canvas to widen the card, and
  grows with its content up to the map-height limit before scrolling beneath
  a sticky heading; the map starts below the toolbar. On narrow screens the panel stacks
  below the map with a capped table scroll area. A solid tapered arrow uses
  the selected district's map colour and the map border colour. It connects the
  visible district box to the top of the evidence area, stays fixed as table
  content scrolls, and points down on narrow screens. It is hidden when the
  selected district is outside the map's scroll viewport. A pill beside its
  table end shows the selected district's count.
  Compact parameter groups use tinted indicator cards, reuse their hero-pill
  icons and show indicator counts. Full indicator titles wrap without
  truncation. Wide selected-district evidence uses three equal-height cards
  per row; narrow screens use one column. Labelled district, UP and India
  values share a wrapping row, with a centered source-specific "Worse when" arrow pill below
  and reduced vertical spacing. The 120-indicator dialog uses five cards per
  row on wide screens and responsive fewer-column layouts on narrower screens.
  Selected-district parameter rows start collapsed; their keyboard-operable
  toggles left-align the parameter and right-align the count, source(s) and
  downward chevron inside a red-bordered circle, and reveal or hide the card
  cell.
  Factsheets retain their responsive grid and show the district value beside
  the UP-value pill, with a source-specific arrow pill.
  The page and evidence-table scrollbars use warm colours. This is source-list
  membership, not a composite vulnerability score;
  cached secondary-source values and inferred units remain qualified. Both
  maps use the same light district borders and hover/focus outlines, use
  district-positioned labels and locally scroll when their enlarged SVGs exceed
  the available width. Both Home maps use larger, high-contrast SVG district
  labels with clearer multi-line spacing. The factsheet action aligns to the
  right of the evidence heading; bold parameter headings show the source in a
  green inline pill. The frequency-map heading omits the former
  indicator/source context line, and its selection notice uses the shared
  reduced-motion-aware style. Display labels are shared with the hero without
  changing source keys. The former all-district parameter breakdown is not
  rendered. The top-15 priority names appear as buttons at the bottom of the
  frequency-map layout; selecting one selects that district and its parameter
  evidence. Aspirational districts have flags; priority-pill frequency counts
  are omitted.
  The district-frequency map and priority pills precede the district discovery
  panel.
  Source-flagged aspirational districts have inline name badges.
  Home has no district picker; its map links open factsheets in a modal capped
  at 1120px wide. The Home
  parameter/indicator dropdowns reuse the installed Base UI Select,
  including portal popup styling rather than browser-dependent native pickers.
  Factsheet content is rendered inside the dashboard dialog, without a separate
  district route.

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
  The Home client receives all 75 cached district values per indicator to
  support the map and derived ranking. Units inferred from source
  headings and secondary-source limitations remain visible.
- The [India benchmark extractor](../pipeline/build_equity_india_benchmarks.py)
  accepts the source workbook directory and verifies both registered SHA-256
  hashes before and after read-only extraction. It checks Table Index and
  worksheet titles, resolved registry IDs, periods, units and both UP
  aggregates, then reconciles all 75 district values for each matched code.
  The separate [snapshot](../src/data/generated/equity-india-benchmarks.json)
  contains 61 matched entries with India cells, raw operands, calculation,
  period and source hashes. `--check` verifies deterministic regeneration.
  PARAKH and UDISE+ periods stay separate; differences use percentage points.
  Inferred units remain inferred, and Tab-45's existing count classification
  is retained in provenance rather than silently corrected. No unmatched
  India value is fabricated. This local display does not close public-release
  rights or add national data to district observations or exports.
  Home reuses one benchmark-pill component in the ranking heading, all-indicator
  dialog and selected-district evidence. Membership grouping retains the
  optional national benchmark; district selection controls the evidence subset
  and district value, not the displayed UP/India values. The all-indicator
  dialog does not display district values.
  District factsheets reuse the same India pill after their existing UP pill,
  with the district value retained. Their loader attaches the same validated
  optional benchmark, without adding national values to district observations.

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
and an appropriate production build. `npm run build:source` runs the original
Python source checks and requires both original workbooks and the necessary staging data.
Do not treat a successful build as source-semantic, accessibility or UI
acceptance. See [project status](./PRD.md#implementation-status-and-verification).

## Deployment

Use `npm ci` and `npm run build`. Both deployment paths call `npm run build:next`,
which verifies the committed manifest and payload hashes with
[verify_dashboard_publication.mjs](../pipeline/verify_dashboard_publication.mjs)
before compiling Next.js. Neither path requires Python or the private workbooks,
but neither proves source reproducibility or redistribution rights.

Cloudflare Workers is the owner-selected hosting target. With `WORKERS_CI=1`,
the build invokes OpenNext, prepares a read-only static-assets cache and packages
the verified data as private compressed Worker modules before `npx wrangler deploy`.
Normal Node.js runs retain filesystem reads; the Worker reads and
decompresses modules through the same synchronous data-loading interface.
Integrity checks and memoisation remain unchanged. No paid storage bindings
are required. The Next.js patch update satisfies the adapter's supported peer
range; no peer checks are suppressed.
Account access, live free-plan CPU/memory capacity and a successful hosted
smoke test have not been confirmed. OpenNext marks Node.js proxy and Cache
Components support experimental/incomplete. Public-release rights and boundary
acceptance remain open. Docker
is unavailable in the documented environment; do not claim a container build
or deployment without verifying it. See [deployment details](./Deployment/).
