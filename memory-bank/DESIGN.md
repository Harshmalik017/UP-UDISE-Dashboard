# Design reference

The dashboard is an English-language, responsive interface for Uttar Pradesh
education data. Use the existing components and styles in `src/components` and
`src/app/globals.css`; the detailed design rules are consolidated in the sections below.

## Pages

- Sign in (`/login`): the equity-planning introduction and accessible
  email/password form for existing Supabase users in a warm orange panel that
  fills the main content area and stacks on narrow screens. The introduction's
  static, unlabelled district map sits above its text,
  source pills and theme carousel, directly on the background without a nested
  card. The form is compact and headed "Sign in".
  Errors remain explicit; the header offers a red sign-out control
  with confirmation after login. The session ends after one hour without pointer, keyboard,
  touch or scrolling activity.
- Default (`/`): unauthenticated visitors are sent to sign in; authenticated
  visitors are sent to the UDISE+ dashboard (`/udise-plus`).
- Sign-in (`/login`): successful sign-in goes to `/district-wise-gaps`, even if a
  different protected destination was requested.
- District-wise Gaps (`/district-wise-gaps`): district-frequency map and evidence.
- Indicator-Wise (`/indicator-wise`): indicator selector and Bottom 15 ranking.
- UDISE+ (`/udise-plus`): district map, state summaries and charts.
- Finance (`/finance`): compact navy header and five responsive metric cards
  pairing both years' original summary figures with explicit dates and bases.
  Expenditure and utilisation share one card without dropping either figure.
  The snapshot uses one five-card row from 1200px, three columns below that,
  two below 768px and one below 480px. The hero's panel-qualified style keeps
  its navy background from being overridden by the shared white panel style.
  Its PAB period is a pill; the separate amount-unit subtitle is removed,
  while individual amounts and table headings retain units.
  The former in-page quick links are removed. Snapshot cards define budget
  terms in light-tinted headers, with separate year/date-pill cards for the
  original figures and centered View more buttons, and
  the report explorer labels period and report selection as two steps. Each
  snapshot card opens its relevant overview section in a dialog with separate
  2025-26 and 2026-27 controls; Budget overview is omitted from the explorer.
  Period controls preserve the selected report where its counterpart exists.
  A sticky report list sits beside report details on wide screens and becomes a
  wrapping selector on smaller screens. A separate comparison section appears
  above the financial report explorer. A section after the comparison contains
  Equity activity, Progress on earlier works and a red Key issues and directions
  card, with buttons opening horizontally scrollable tables in dialogs. The
  key-issues card has only the 2026-27 report. The 2025-26 button
  on the progress card opens the distinctly labeled spill-over and surrender
  report; its basis differs from the 2026-27 progress report. Dialog info buttons
  open supplementary figures and source notes where available; these reports are omitted from
  the explorer. Other financial report rows use
  responsive cards with labeled values; long
  lists use multi-column expandable cards, showing the first 12 and the total
  rows until **Show all records** is chosen. Totals are highlighted, and
  district rank
  workings remain separate and expandable. Search, technical worksheet/cell labels,
  row/column counts, guidance paragraphs, workbook provenance and
  source/definition accordions are not shown. Source discrepancies use red
  warning-triangle alerts, while ordinary notes use yellow warning pills.
  Standalone printed-crore notes are hidden when the figure is already shown
  in lakh; substantive notes and discrepancies remain visible.
  Printed-total and check-only fields are omitted from the page but preserved
  in the publication. Fresh non-recurring, fresh recurring and total fresh
  amounts are grouped together, with spill-over and the inclusive approved
  total shown separately. Report navigation and card headings use contextual
  icons, and education-level cards use consistent palette tints. Performance
  and spill-over cards group related source fields with brief descriptions;
  source notices span the available width with an inline label. Major-component
  detail dialogs group matching recurring, non-recurring and total figures in
  separate measure tables; standalone figures have their own labeled cards.
  Supplementary report rows also have labeled cards. The expansion
  switch reflects all records, including hidden records, and has no selected
  state when cards are mixed. Section headings and supplementary numeric rows
  remain visible. Financial tables, derived figures and explicit missing
  values remain available. Education-level comparison cards identify the
  fresh-approval basis outside the equally sized year panels. Comparison cards pair fresh
  approvals by education level and recommended totals by major component for
  2025-26 and 2026-27. The two comparison groups use distinct tints and contextual
  heading icons. Education-level cards use nested year panels; recommended
  components use two tables without the separate Total card. Year labels retain units and
  identify the total-fresh basis where applicable. Recommended components show
  source-reported changes with directional pills; missing
  values and mismatched comparison bases are explicit. Equity activities are
  shown in their dedicated tables, not in a comparison disclosure.
  Spill-over reports remain separate
  where their reporting bases differ.
- District factsheets and topic views open in dashboard dialogs; standalone
  district routes are removed.
- See the [Equity Planning module](./Modules/equity-planning.md).

### Equity Planning local journey

The sign-in introduction shows 15 icon-led theme pills moving continuously in
two horizontal rows in opposite directions, including separate Access, ECCE
and Poverty Indicators pills. Reduced-motion mode stops the animation and
allows manual horizontal scrolling.
Transition retains its original label; Dropout Retention is displayed as
"Dropout & Retention". The Home parameter selector, evidence groups, all-120
dialog and factsheets use the 15 display labels while retaining the 13 source
parameter groups. R14 codes A1-A3 map to Access, A4-A6 to ECCE, and A7 to
Poverty Indicators; the A7 title remains explicitly qualified as a poverty
proxy.
Home starts with the district-frequency map and recurring-priority summary;
both precede the linked 75-district indicator map and selector/ranking panel.
District shapes open a scrollable factsheet dialog on the dashboard.
The linked district indicator map uses direction-aware light-yellow, orange
and red bands with `Poor` next to the red end and a hatched no-data class; blue flags centered above
names identify source-flagged aspirational districts on both Home maps.
Both maps use the same light district borders and hover/focus outlines.
Names appear on the districts rather than in side rails. On narrow
screens the enlarged map scrolls locally. Home has no district picker.
Boundary limitations remain visible.
The section sidebar, compact mobile tabs and District priorities heading are
removed. Keep
interpretation notes beside their evidence instead of in a separate section.
The combined panel has Parameter and Indicator dropdowns, the district map,
and a compact bottom-15 table in the map canvas's upper-right corner. The
legend fits its content alongside the notice above the map, wrapping on narrow
screens. The map and its inset scroll together on narrow screens. The three shared bands
colour the map and table: red means worse according to the source direction,
not a composite severity score. UP and India pills sit together in
the table heading. The India pill shows the selected measure's reconciled
national value for 61 matched entries and `Unavailable` for the others;
percentage-point gaps retain their units and source-cell provenance.
A blue flag and hover/focus tooltip identify aspirational
districts; the legend identifies the marker, shows no-data only when present,
and retains an accessible boundary caveat. It omits numeric endpoints and
labels equal-valued datasets without assigning them a poor end. The
compact red italic notice above the map explains how to select a district or
change the indicator; its blink stops for reduced motion. Source,
inferred-unit and ranking caveats remain in the source pill and its accessible
description and tooltip. Ranking uses cached secondary-source values, the source `Worse when`
direction and district-name tie-breaking; missing values are excluded.
The indicator filter group uses explicit selection labels and prominent dropdown
affordances. A yellow caution pill shows `Worse when`.
The table omits the repeated Direction column; the caution pill retains the
source direction, not a time trend or UP comparison.
All 120 non-ST lists retain source order and indicator codes,
grouped by the 13 source ranking sheets, excluding ST. The table shows ranks, names, source-matched
district values. A source pill identifies the source/period
with unit inference retained in its tooltip; the source and caution pills sit
inline and wrap on narrow screens. Do not render ratios or percentage-point gaps as
percentages. Main, indicator and priority card headings have
edge-to-edge peach backgrounds. Source and caution pills share the indicator
header, wrapping when necessary.
The Home selectors use the existing Base UI Select dependency, with
rounded warm popups, selected-item checks and keyboard navigation.
The sign-in introduction uses the requested equity-planning heading and subtitle. Its short,
star-prefixed bottom-right note is red and italic, explaining 128 total and
eight limited-coverage ST indicators excluded from state-wide indicators.
The separate reported-district-indicator explorer is not shown on Home.

Before the recurring-priority summary, one district-frequency map counts how
often each district appears in the 120 source Bottom 10 lists. All 75 districts
use a shared count scale; higher counts are shown at the red `More frequent`
end. Hovering or keyboard-focusing an unselected district shows its count out
of 120 indicators; the selected district's duplicate map tooltip is suppressed.
The legend is followed by a scrollable, parameter-grouped dialog listing all
120 indicators with their source, UP and India benchmark pills and "Worse when"
direction. The benchmark pills do not change with district selection; there
is no standalone or district numeric value in these cards. India includes the
flag and shows `Unavailable` for an unmatched indicator. Its orange
trigger and header frame parameter-coloured cards with inline source headings;
mixed-source groups retain each indicator's source. A notice
prompts district selection in place of the evidence panel until selected;
clicking or keyboard-activating a district displays its source-list
memberships and the corresponding Bottom 10 indicators beside the map, with
a labelled district value and UP and India benchmark pills; each parameter
group shows one source label without a derived suffix and omits source-rank
labels. A bordered,
parameter-coloured evidence
panel shows the district's membership count out of 120 in its heading. At wide
widths the panel starts alongside the map toolbar and uses half the available
space beyond the map canvas to widen the evidence card. It grows with its
content up to the map-height limit, then scrolls beneath a sticky heading; on
narrower screens it stacks below the horizontally scrollable map with a capped
table scroll area. A solid tapered connector matches
the selected district's map colour and map border, and stays at the top of the
visible evidence area while its table scrolls. A nearby pill shows the
selected district's count. Compact parameter groups use
tinted indicator rows; each heading uses the matching hero-pill icon, shows the
indicator count and lists each
distinct source once without repeated per-indicator references. Indicator
benchmark values appear inside their labelled pills. The evidence heading shows the
selected district in enlarged bold type beside a filled "Open Factsheet" button
that opens a dialog; the subtitle and
membership count appear together below it. The red-accented panel and slightly
wider table improve visibility. The priority
summary follows the district-frequency map; both precede the district explorer. The
page and evidence-table scrollbars use
the warm theme.
The map and district explorer cards use thicker borders. Priority-district
pills and their heading use red text and borders with a light-red heading
background.
Every indicator shows its source-specific "Worse when" direction in a
red-bordered pill. Selected-district cards place it below the value row.
In selected-district evidence, indicators instead appear as equal-height,
centered cards in three columns on wide screens and one column on narrow
screens. Full headings wrap without ellipses. Each card places labelled
district, UP and India values together, followed by a centered `Worse when` pill
with an up/down arrow and compact vertical spacing. The View all 120
indicators dialog shows five cards per row on wide screens and keeps complete
titles with labelled UP and India pills, including the India flag. District factsheets keep their responsive
grid, full titles, district values followed by inline UP and flag-marked INDIA
pills, and the arrow direction pill. Unmatched India values remain unavailable.
Selected-district parameter rows start collapsed. A keyboard-operable header
toggle left-aligns the parameter name and right-aligns the indicator count
and source pill(s), followed by a downward chevron inside a red-bordered
circle. Activating it reveals or hides the card cell.
The factsheet button aligns to the right of the evidence heading. Parameter
headings are bold and keep the source label in an inline green pill.
Parameter indicator counts use red text and borders. Both
Home maps use larger, high-contrast SVG district labels with clearer
multi-line spacing.
These source-list memberships are not a composite vulnerability score; ratios
and percentage-point gaps are not percentages.
The map legend and aspirational-flag key sit above the map canvas.
Frequency-map colours represent district membership counts across the 120
source lists, not a composite priority or severity score.
The former all-district parameter membership breakdown has been removed.
District selection on the frequency map continues to show source-list
memberships and matching indicators.
The main map labels all districts and links them to factsheets.
At the bottom of the frequency-map layout, the existing 15 priority district
names appear as clickable pills under `Districts most often in the bottom ten`.
Selecting a pill selects the district on the frequency map and shows its
memberships. Aspirational districts have a visible blue flag; priority-pill
frequency counts and separate priority cards are omitted.

The stable `equity-planning-page` wrapper scopes Home styles.
It is a layout-only wrapper, not an outer card: it does not add a page-level
gradient, radius or padding. The evidence sections remain separate surface
cards.
The former section navigation and its Go to Top control are not mounted.
Owner manual UI acceptance
remains separate from automated engineering verification.

### Orange-yellow Home and factsheet design

**Historical:** the navy theme under [Shared rules](#shared-rules) replaced
this colour direction. The layout and content rules below still apply.

The orange-yellow gradient theme is shared by Home and district factsheets.
Use warm off-white for data surfaces, peach/yellow gradients for the canvas
and heroes, dark charcoal for text, and deep burnt
orange for primary controls. Use subtle clay-style rounded cards and soft
shadows for findings. The shared site header has a rounded warm glass surface;
the compact login footer uses a dark surface and white text. Both extend beyond the
main content's inset and retain forced-colors fallbacks. Charts and tables remain opaque. Keep related topics
the same accent colour with clear labels; colour is not a ranking or status
on its own.

Home uses the full content width without a section side rail or mobile
section bar. Keep all section content in the page without accordions.
Preserve responsive map names, visible keyboard focus and district deep links.

Use short headings and one source note for cards that share a source; show
different periods and sources where they matter. A small SVG animation may
explain a relationship such as the move from Grade 8 to Grade 9. The static
version carries the same meaning and reduced motion disables animation.
Acceptance checks are recorded in the [PRD](./PRD.md); the former implementation plan was removed.

### District equity factsheets

The first card places the district name in large type beside only that
district's cropped SVG outline. Subdetails identify Uttar Pradesh, the source
aspirational flag and all-school/state-government-school counts. Counts and
flags come from the existing Tab-1 publication, not a new geographic
classification. The status pill sits on the right of the factsheet label.

Thirteen parameter cards contain all 120 non-ST indicator cards. Each shows
the full indicator title, exact district value beside a same-measure UP-value
pill, a source/period pill and a `Worse when` pill with an up/down arrow. Only
percentages receive `%`; gaps use `pp` and
ratios remain ratios. Raw missing markers remain explicit. Secondary-source
provenance and inferred units remain in indicator metadata; the separate
methodology notice is omitted. No trend or composite score is inferred.
Parameter anchors use the Home hero's icon-led pill styling; indicator codes
remain internal identifiers and are omitted from visible labels. Parameter
anchors and the district switcher aid navigation. The existing
published source reports, CSV exports and query-driven topic views remain
below the equity cards.

The inline district label/dropdown sits above the first card and navigates on
selection without a Switch button. Other district pickers retain their submit
buttons. The Home factsheet dialog is capped at 1120px wide and remains
viewport-constrained. The district indicator grid uses two columns below 640px, four from
640px and six from 1200px. Compact cards use smaller fluid headings/values and
inline metadata pills that wrap rather than overflow. Source pills are green,
UP pills blue and direction pills red with a red caution icon. Abbreviated
visible labels retain expanded screen-reader wording and full source/period
metadata. Factsheets render as server-side content inside the dashboard dialog;
there is no separate district endpoint. Source and cell provenance remain in the data and indicator
metadata.

Home hero parameter pills, district parameter anchors, district parameter
cards use the same existing
`equity-theme-*` accent variables and tinted fills. Their named labels remain
the meaning; these colors do not encode indicator severity or district rank.

## Shared rules

- Keep keyboard access, visible focus, meaningful labels, reduced-motion
  behavior and readable contrast. Do not rely on colour alone.
- Preserve source periods, raw missing markers and explicit no-data states;
  never invent values or substitute zero for missing data.
- District boundaries are illustrative, not certified official boundaries.
  Keep the existing attribution and boundary notices.
- Other shared district indicator maps show a light-to-dark numeric legend, or
  categorical and no-data labels when applicable. The footer places the
  Official portal and Licences action inline; Licences opens both boundary
  notices in a dialog.
- CSV exports retain provenance, omissions and the disclaimer. Equity
  Planning exposes no XLSX download actions (DEC-053). PDF downloads are not
  currently exposed.
- The owner performs manual visual, responsive and keyboard review. Engineering
  checks do not imply UI or accessibility acceptance.
- Theme and styles: tokens live in [tokens.css](../src/app/styles/tokens.css).
  The theme is light, navy (`--palette-brand-*`) with an orange accent
  (`--palette-accent-orange`). [globals.css](../src/app/globals.css) only
  imports the partials in [styles/](../src/app/styles/) in a fixed order. Add
  rules to the owning partial, use tokens instead of hex values, and keep the
  pairs checked by [validate_color_contrast.py](../pipeline/validate_color_contrast.py)
  passing. Element defaults in `base.css` are layered so component utilities
  can override them.
- Components: shadcn/ui (Base UI variant) lives in
  [components/ui/](../src/components/ui/); use `Button` and `buttonVariants`
  for actions and `AppDialogPopup` for dialogs. Icons come from Lucide.
- Text on shaded table rows and map districts is white or dark according to
  `isDarkShade` in [equity-indicator-map.ts](../src/lib/equity-indicator-map.ts).
- App shell: a navy sidebar (collapsible to icons from 1024px, a drawer
  below), a header with the Menu button, page title and account menu (Sign
  out), and the disclaimer footer on every page. Header height is
  `--header-height`.

See [reports](./Modules/reports.md) for export rules and
[current status and open gates](./PRD.md#implementation-status-and-verification) for open acceptance gates.

This is the canonical design reference. It consolidates the shared design system, responsive and interaction guidance, page layouts, and report rules. Where historical proposals conflict with current implementation decisions, follow the current status and acceptance notes in [the PRD](./PRD.md).

**Current scope:** Standalone Indicators category pages, Comparison and their
navigation links are removed. References to those pages in earlier design
sections are historical; district factsheet inline topic reports remain.

---

## Design system

**Status:** Partly implemented. Tailwind CSS and shadcn base-nova CSS variables are configured. Light-theme colors, current type-scale utilities, page spacing tokens, a level-1 surface, focus tokens and a reduced-motion override are implemented. Reduced-motion browser verification, broader component states and responsive visual verification remain open.

### Scope

Shared visual rules for the UP Education Department - School Education Analytics Dashboard (UDISE+). The scope is Uttar Pradesh and its districts only ([DEC-003](./ChangeLog.md#decision-register-consolidated)), in English first ([DEC-002](./ChangeLog.md#decision-register-consolidated)).

Owning documents:

| Concern | Document |
|---|---|
| Colour values and contrast requirements | [colour-palette.md](#colour-palette) |
| Type scale and font status | [typography.md](#typography) |
| Surface treatment | [claymorphism-guidelines.md](#claymorphism-guidelines) |
| Component states, keyboard and focus rules | [component-guidelines.md](#component-guidelines) |
| Breakpoints and test widths | [responsive-design.md](#responsive-design) |
| Navigation structure | [navigation.md](#navigation-design) |
| Page layouts | [dashboard-home.md](#dashboard-home-layout), [state-factsheet.md](#state-factsheet-layout), [district-factsheet.md](#district-factsheet-layout) |
| A4 landscape exports | [report-layouts.md](#report-layouts) |

### Principles

Phase Three adds deterministic soft-filled panels, heading/action icons, binding-derived public source names and top-right period pills with reserved header space. These presentation rules apply to scrolling Home and retained analytics/district/comparison routes; legal citations and PDF templates keep their own contracts. Owner manual review remains pending (DEC-025).

1. **Data first.** Numbers, tables and source labels carry the content. Decoration stays secondary.
2. **Restrained surfaces.** Claymorphism is a surface treatment only ([DEC-015](./ChangeLog.md#decision-register-consolidated)). It never reduces contrast, focus visibility, semantic control or chart clarity.
3. **Honest status.** Supported, unsupported, no-data, source-marker and planned states look and read different ([FR-021](./PRD.md), [FR-022](./PRD.md), [NFR-016](./PRD.md#acceptance-criteria)).
4. **No colour-only meaning** ([NFR-004](./PRD.md)). Every status, grade or series also has text, an icon, a pattern or a shape.
5. **Accessible by default.** WCAG 2.2 AA is the intended target ([NFR-001](./PRD.md)). Keyboard operation ([NFR-002](./PRD.md)) and reduced motion ([NFR-003](./PRD.md)) are required.
6. **One data view-model.** Screen, CSV and PDF outputs use the same prepared data, so design decisions for tables and series apply to reports as well ([report-layouts.md](#report-layouts)).

### Token architecture

- Three tiers: primitive (for example `blue-700`), semantic (for example `color-action-primary`), component (for example `button-primary-bg`). Components consume semantic and component tokens only.
- Current mechanism: semantic CSS custom properties in `src/app/styles/tokens.css`, consumed by Tailwind CSS and shadcn/ui ([DEC-007](./ChangeLog.md#decision-register-consolidated)). The current light-theme pair audit is recorded in [accessibility-color-contrast.json](../data/reports/accessibility-color-contrast.json).
- Reduced-motion CSS is implemented; browser verification and remaining component states remain open.
- Forced-colors (Windows high-contrast) mode must keep borders, focus indicators and state text visible. A shadow or tint must never be the only boundary.

### Spacing, radius and size (proposed)

- Spacing: 4 px base scale (4, 8, 12, 16, 24, 32, 48).
- Radius: 16 px for panels and cards, 8 px for controls, 0 for table cells and chart frames.
- Minimum pointer target: 24 x 24 CSS px (WCAG 2.2 criterion 2.5.8, AA). A 44 px target is proposed for primary actions.
- Maximum prose width: about 75 characters.

### Iconography

- Lucide icons ([DEC-007](./ChangeLog.md#decision-register-consolidated)).
- Every status icon has a visible text label. Decorative icons use `aria-hidden="true"`.

### Content and language

- All UI text is English in this phase ([NFR-014](./PRD.md)). Hindi is deferred.
- Strings should be kept in one message catalogue so Hindi can be added later. The catalogue mechanism is not decided.
- Number formatting is a display concern. Display precision is separate from raw source values, and raw values are never overwritten ([TRD](./TRD.md)). Formatting rules belong in [data-processing.md](./Modules/data-processing.md).

### Governance

- A new token or component needs an entry in [component-guidelines.md](#component-guidelines) and a check in [current status and verification policy](./PRD.md#implementation-status-and-verification) and [current status and verification policy](./PRD.md#implementation-status-and-verification).
- Open design dependencies: no district GeoJSON ([RISK-001](./PRD.md#open-gates)), no PDF spike result ([OQ-005](./PRD.md#open-gates)), and incomplete contrast coverage for the unimplemented map and remaining component states.

### Verification (planned)

- Contrast audit of every semantic token pair against the rules in [colour-palette.md](#colour-palette).
- Automated accessibility scan with zero serious or critical findings on required flows, plus manual keyboard checks ([PRD](./PRD.md) quality gates).
- Visual review at each width in [responsive-design.md](#responsive-design).

---

## Colour palette

Phase Three surface update: panels use a neutral blue tint; stable topic attributes apply teal, lavender, amber or blue fills, with a rose metadata variant. Exact values are in [tokens.css](../src/app/styles/tokens.css). Period pills use navy/on-navy text; grades retain text and the map scale is unchanged. Earlier contrast evidence does not certify the new fills; owner manual review remains pending.

**Status:** Partly implemented. The current light-theme token values are in [tokens.css](../src/app/styles/tokens.css) and checked by [accessibility-color-contrast.json](../data/reports/accessibility-color-contrast.json). Map ramp values remain proposed and unverified.

### Contrast-check requirement (NFR-001, WCAG 2.2 AA)

Each token pair used in the UI must be checked before implementation sign-off:

| Use | Required minimum ratio | Source of requirement |
|---|---|---|
| Normal text (below 18 pt regular or 14 pt bold) | 4.5 : 1 | WCAG 1.4.3 |
| Large text (18 pt regular or 14 pt bold and larger) | 3 : 1 | WCAG 1.4.3 |
| Control boundaries, focus indicators, chart series and map fills needed to identify content | 3 : 1 against adjacent colours | WCAG 1.4.11 |

- Check every combination the component actually renders, including hover, disabled, selected and focus states.
- On claymorphism panels with a gradient, check the lightest and darkest background points.
- Record each result (ratio, pair, tool, date) in the accessibility evidence. Results are not claimed in this document.

### Surface and text tokens

| Token | Hex | Intended use | Pair to check |
|---|---|---|---|
| `color-canvas` | `#F4F7FB` | Page background | Text primary, text secondary |
| `color-surface` | `#FFFFFF` | Tables, cards, dialogs | Text primary, text secondary |
| `color-surface-tint-blue` | `#E8EFF8` | Blue claymorphism panel tint | Text primary |
| `color-surface-tint-teal` | `#DDF3F0` | Teal panel tint for data callouts | Text primary |
| `color-surface-navy` | `#14284B` | Header and primary navigation | `color-text-on-navy` |
| `color-text-primary` | `#0F1E33` | Body text, table values | `color-canvas`, `color-surface` |
| `color-text-secondary` | `#4A5A70` | Captions, source notes, units | `color-canvas`, `color-surface` |
| `color-text-on-navy` | `#FFFFFF` | Text on navy | `color-surface-navy` |
| `color-border-decorative` | `#D5DEEA` | Dividers and table rules only (not for control identification) | Not required (decorative) |
| `color-border-control` | `#6B7A90` | Input, select and button outlines | `color-surface` (3 : 1) |

### Action and focus tokens

| Token | Hex | Intended use | Pair to check |
|---|---|---|---|
| `color-action-primary` | `#1E4E8C` | Primary buttons, links, selected tab underline | White text; `color-surface` |
| `color-action-primary-hover` | `#163D6E` | Hover state of primary action | White text |
| `color-accent-teal` | `#0F766E` | Teal accents, secondary emphasis | `color-surface`, `color-canvas` |
| `color-focus-ring` | `#D26900` | Focus outline (2 px minimum, with offset) | `color-canvas`, `color-surface`, `color-surface-navy` (must pass on all three) |

The focus colour must remain visible against the navy header, so it is checked against that background as well.

### Status tokens (always paired with text and an icon)

| Token | Hex | Meaning | Non-colour cue required |
|---|---|---|---|
| `color-status-success` | `#166534` | Check passed, supported | Check icon and label |
| `color-status-warning` | `#92400E` | Caution, provisional or qualified value | Triangle icon and label |
| `color-status-error` | `#B91C1C` | Invalid input or failed download | Alert icon and label |
| `color-state-no-data` | `#475467` | Missing observation | Diagonal hatch pattern and "No data" text |
| `color-state-unsupported` | `#344054` | Section not supported for this geography | Dashed outline, icon and availability-summary entry |

### Chart and map tokens (chart colors implemented; map ramp proposed)

Categorical series (six, for lines and bars). Each series also has a distinct marker shape or dash pattern ([component-guidelines.md](#component-guidelines)):

`#1E4E8C`, `#0F766E`, `#7C5CA8`, `#B45309`, `#4B6A8A`, `#2F7D32`

Sequential choropleth ramp (five steps, light to dark), used only for a numeric indicator with a unit-aware legend:

`#E6F4F1`, `#A7D9D0`, `#5FB3A7`, `#1F7F78`, `#0B3D5C`

Rules:

- The ramp must not be used for categorical data.
- Districts with no data use the no-data hatch, never the lightest ramp step.
- A choropleth is never drawn for a state-only indicator ([map architecture](./Architecture/map-architecture.md)).
- Each series and ramp step must be checked against its chart background (3 : 1 as a graphical object).

### Categorical PGI grades

PGI grades are categorical labels, not a numeric scale ([RISK-015](./PRD.md#open-gates)). Grade colours, if used, come from the categorical series set and never from a red-to-green ramp, which would imply ranking. Grade text is always shown.

### No colour-only meaning (NFR-004)

- Every status, grade, series, map class and state is identifiable by text, shape, pattern or position.
- Links are underlined or otherwise distinguished from body text, not by colour alone.
- Chart values are available in the table equivalent.

### Print and PDF

- Report colours must remain legible in greyscale print. Each series keeps its pattern or marker.
- Claymorphism shadows are not used in PDF output ([claymorphism-guidelines.md](#claymorphism-guidelines)).
- Final PDF colour behaviour is validated in the export spike ([OQ-005](./PRD.md#open-gates)).

### Dark mode

Not in scope for this phase. No dark palette is proposed.

### Verification

- `py -3.11 pipeline\validate_color_contrast.py` checks 38 text, action, focus, control, status and chart pairs from the live CSS tokens. The [report](../data/reports/accessibility-color-contrast.json) records ratios and thresholds; all 38 pass.
- The focus token changed from the proposal `#B45309` (2.91:1 against navy) to `#D26900`; it passes the 3:1 graphical-object threshold against canvas, surface, both surface tints and navy.
- Map ramp contrast, forced-colors and responsive visual checks remain pending until map/components are implemented.

---

## Typography

**Status:** Partly implemented. The current app loads Geist via `next/font/google`, with CSS system-font fallbacks. Semantic type-scale utilities are configured and used on current pages. Font licence review, responsive zoom checks and PDF typography remain open.

### Language

- English first ([DEC-002](./ChangeLog.md#decision-register-consolidated), [NFR-014](./PRD.md)). All type decisions below cover Latin script only.
- Hindi is deferred. When it is added, a Devanagari-capable font must be chosen and licensed. No such font is specified now.

### Font selection (status)

| Item | Status |
|---|---|
| Font files in project | None present |
| Web font selected | Geist via `next/font/google` |
| Font licence verified | Not recorded |
| CSS fallback stack | `var(--font-geist)`, then `Arial, Helvetica, sans-serif` |
| PDF font | Not decided. Built-in PDF fonts are limited, so a custom font requires a licensed file that is bundled and registered. Verify in the export spike ([OQ-005](./PRD.md#open-gates)) |

Geist is used by the current app. The CSS fallback stack remains available if the web font cannot load; rendering may vary by operating system.

### Type scale (CSS px)

| Role | Size | Line height | Weight | Notes |
|---|---|---|---|---|
| Page title (h1) | 28 | 1.2 | 700 | Implemented as `text-page-title` |
| Section heading (h2) | 22 | 1.25 | 600 | Implemented as `text-section-heading`; not yet used on current routes |
| Panel heading (h3) | 18 | 1.3 | 600 | Implemented as `text-panel-heading` |
| Body | 16 | 1.5 | 400 | Implemented as `text-body` |
| Table text | 14 | 1.4 | 400 | Implemented as `text-table`; numeric cells use tabular numerals |
| Caption, source, unit note | 14 | 1.4 | 400 | Implemented as `text-caption` |
| KPI value | 32 | 1.1 | 700 | Token defined; no KPI component yet |
| KPI label | 14 | 1.3 | 600 | Token defined; no KPI component yet |

Do not use text smaller than 14 px on screen for any information a user needs.

### Numerals

- Use tabular numerals (`font-variant-numeric: tabular-nums`) in tables, KPI values and axis labels so that columns align.
- Right-align numeric columns. Keep unit labels adjacent to values.
- Display precision follows the indicator definition and is separate from the raw source value. Raw values are not rounded in storage ([TRD](./TRD.md)).

### Source markers

- Source markers (for example `-`, `NA`, `Not available`, `*`) are displayed as text with a plain-language explanation, not as zero and not as a visual dash alone.
- Do not rely on italics, colour or a symbol alone to mark a marker.

### Accessibility

- Text resizes to 200% without loss of content or function (WCAG 1.4.4).
- Content reflows at a 320 CSS px viewport without two-dimensional scrolling, except for data tables ([responsive-design.md](#responsive-design)).
- Sentence case for headings and labels. Avoid long all-caps text.
- Line length and spacing as set above; no justified text.

### PDF typography (to verify)

- Body and table text at least 8.5 pt, notes and footers at least 8 pt on A4 landscape ([report-layouts.md](#report-layouts)).
- Text must be extractable and selectable. This is a planned PDF check, not a claimed result.
- Page numbers, source line and disclaimer use the footer style defined in [report-layouts.md](#report-layouts).

---

## Claymorphism guidelines

**Status:** Partly implemented. A single blue-tinted level-1 panel style is used for the overview coverage callout. The broader panel inventory and visual checks remain planned.

### Definition

Claymorphism is a **surface treatment** for a small number of panels: soft rounded corners, a light inner highlight, and a soft outer shadow on a navy, blue or teal tinted surface. It does not change content, meaning or interaction ([DEC-015](./ChangeLog.md#decision-register-consolidated)).

Readability, focus indicators, semantic controls and chart clarity are governed by WCAG 2.2 AA ([NFR-001](./PRD.md)), not by the surface style.

### Where it is used

| Element | Treatment |
|---|---|
| KPI cards on the dashboard home | Clay level 1 |
| Factsheet section panels | Clay level 1 |
| Filter panel and availability summary panel | Clay level 1 |
| Dialogs | Clay level 2 (single panel, no nested clay) |
| Data tables, chart frames, map canvas, form inputs | Clay level 0 (flat, bordered) |
| Focus rings, error text, status text | Never clay-styled |

Restraint: at most one clay panel per visual group, and no clay panel inside another clay panel.

### Elevation levels

| Level | Background | Border | Shadow (proposal) |
|---|---|---|---|
| Clay 0 (flat) | `color-surface` | 1 px `color-border-decorative` | None |
| Clay 1 (panel) | `color-surface`, or a blue or teal tint at most two gradient stops | 1 px white at 80% opacity on top edge, 1 px `color-border-decorative` | `0 6px 16px rgba(20,40,75,0.10)` plus `0 1px 2px rgba(20,40,75,0.08)` |
| Clay 2 (dialog) | `color-surface` | 1 px `color-border-control` | `0 12px 24px rgba(20,40,75,0.16)` |

### Rules

1. **Contrast on every background point.** Text on a gradient must meet the ratios in [colour-palette.md](#colour-palette) at the lightest and darkest point.
2. **Borders carry boundaries.** A shadow is never the only boundary of a control. Control outlines use `color-border-control` (3 : 1).
3. **No glass or blur behind text.** Backdrop blur is not used behind any text.
4. **Focus is drawn outside the surface.** The focus ring is a separate outline with offset and is never shadowed or hidden by a clay panel ([component-guidelines.md](#component-guidelines)).
5. **Forced-colors mode.** Under `@media (forced-colors: active)`, shadows and gradients are removed and borders carry the structure.
6. **Reduced motion.** Non-essential animations and transitions are disabled when `prefers-reduced-motion: reduce` is set. Hover changes colour only ([NFR-003](./PRD.md)).
7. **Charts and maps stay flat.** No shadow inside charts, legends or map canvases. Shadows blur thin lines and small legend swatches.
8. **Reports are flat.** PDF renderers do not reproduce CSS shadows. Report panels are bordered boxes ([report-layouts.md](#report-layouts)).
9. **Print-safe.** Clay tints must not be needed to read a table or legend in greyscale.

### Tints

- Blue panels: `color-surface-tint-blue` (`#E8EFF8`).
- Teal callouts: `color-surface-tint-teal` (`#DDF3F0`).
- Navy is reserved for the header and primary navigation, not for panels.

### Verification

- Contrast check of text and focus ring on each panel tint; the current contrast report includes both configured tints. No gradient surface is implemented.
- Visual review of clay panels at every width in [responsive-design.md](#responsive-design).
- Manual checks with forced-colors and reduced-motion settings enabled, recorded in [current status and verification policy](./PRD.md#implementation-status-and-verification).

---

## Component guidelines

**Status:** Partly implemented. The app has a basic layout, navigation, footer, generated shadcn Button, semantic type utilities, visible focus treatments for links and buttons, and a global reduced-motion override. The full component APIs, required states and browser interaction verification below remain planned.

Each component must define these states where they apply: default, hover, focus-visible, active, disabled, loading, error, empty, no-data and unsupported.

**DEC-032 current override:** Home statistics use three responsive cards with aligned counts and wrapping headings; no Indicator topics card. Chart-copy buttons have black icons, transparent backgrounds and no borders (including hover), retaining focus indicators. Every dialog close button is white on red. Shared All Schools tables use blue header/body fills; State Government Schools uses green, with management text labels retained. Comparison shares these tables and opens Table with inline downloads. All PDF buttons are natively disabled with an associated visible design-pending reason; no PDF handler is attached. CSV remains available. Standalone district school-level/PGI/reference panels are removed, not topic dialogs or their data.

**Current override (DEC-026):** Heading actions are inline with responsive wrapping. Cards have no Source/definition actions. The overview's two charts have no equivalent table; analytics retain chart/table controls. Availability/omission/source-coverage disclosures are removed from screens; metadata and exports keep reasons. The map uses dropdowns and district-value links instead of a duplicate searchable list. Older availability/table prescriptions below apply only where retained; manual UI review belongs to the owner.

**Latest overrides (DEC-027/028):** The map has no dropdowns or value list; only its district links remain. Card headings/icons and period pills share a wrapping row. Four-column desktop factsheet highlights and three-column topic cards replace the earlier grids; topic details use the installed Base UI modal with labelled close, Escape/focus management and viewport-constrained scrolling. Analytics show all breakdowns in three-column desktop charts and tables; inline values omit Number, retain `%` and other units, and preserve raw missing markers. Compact Location sort controls remain, with plain location text and a final District-only factsheet Actions column. Source pills disclose published State/District/both availability with UDISE+ first. Only PDF/CSV downloads remain.

### Keyboard and focus rules (NFR-002)

**Current DEC-030 override:** Factsheet summary cards and the All available indicators heading are removed; topic-card headings have no value counts. Map heading/year are removed, not accessible district links or observation periods. Table values omit repeated source/status/cell/inferred-unit notes while preserving inline units, estimate qualifiers and missing markers; provenance remains in metadata/downloads. Analytics grid charts hide X-axis labels and UP title text, use State Government Schools wording, light-blue All schools and light-green State Government Schools bars. Overview chart surfaces also differ. Every chart card has an accessible icon-only copy action after its year, with PNG disclaimer/attribution and visible copy/error feedback. Nonempty Data notes use an information-triggered Base UI dialog before PDF, with no standalone/empty notes panel. These rules supersede conflicting historical prescriptions below.

- Every interactive element is reachable and operable by keyboard, in a logical order.
- Focus indicator: visible 2 px outline with a 2 px offset, using `color-focus-ring` ([colour-palette.md](#colour-palette)). It is never removed with `outline: none` without a replacement.
- Focus is not obscured by sticky headers, dialogs or panels (WCAG 2.4.11).
- Skip link to main content on every page.
- Escape closes dialogs, popovers and tooltips.
- Keyboard traps occur only inside modal dialogs, and focus returns to the triggering control on close.
- Pointer target minimum 24 x 24 CSS px (WCAG 2.2 criterion 2.5.8, AA).

### Reduced motion (NFR-003)

- Respect `prefers-reduced-motion: reduce` globally.
- Chart entry animation is disabled (Recharts animation off). Map zoom and panel transitions are instant.
- No autoplay, parallax or moving content. Loading indicators use static text plus a progress label, not an animated-only cue.

### Buttons

Phase Three uses existing semantic links styled with `control icon-button` for navigation actions, and real buttons for downloads/state changes. Visible labels remain beside decorative Lucide icons. Prose/legal citations and breadcrumbs remain links rather than oversized controls.

- Variants: primary (one per view), secondary, ghost, icon-only (always with an accessible name).
- States: hover changes colour only; disabled uses `aria-disabled="true"` with the reason in visible text linked by `aria-describedby`, so the reason is discoverable.
- **Download PDF** (FR-018): label "Download PDF". While preparing, it shows "Preparing PDF..." in an `aria-live="polite"` status. On failure it shows an error message with a retry action. It never opens a print dialog. Export behaviour is described in [export-architecture.md](./Architecture/export-architecture.md).

### Tabs

Home has no tabs (DEC-025); all sections render continuously. These tab rules apply only to retained chart/table presentation controls.

- Follow the WAI-ARIA tabs pattern: `tablist`, `tab`, `tabpanel`; arrow keys move between tabs, Home and End go to the first and last tab.
- Selected tab shown by theme fill and bold text; inactive tabs are outlined; `aria-selected="true"` remains. Analytics opens Table by default and places PDF/CSV beside the tabs in a wrapping toolbar (DEC-029). Comparison retains its Chart default.
- Unsupported categories are not rendered as empty tabs. They are listed in the availability summary ([FR-021](./PRD.md), [DEC-006](./ChangeLog.md#decision-register-consolidated)).

### Dialogs

- `role="dialog"` with an accessible name; `alertdialog` for destructive or blocking confirmations.
- Initial focus on the heading or first control; focus trapped while open; focus returns to the trigger on close.
- Body scrolls inside the dialog at 200% zoom and 320 CSS px width.
- Dialogs are not used for PDF progress; use an inline status instead.

### Tables

- DEC-031: Indicator pages and topic dialogs reuse management-split hierarchical tables, with All Schools and State Government Schools separated where reported. A source-matching count and percentage occupy one cell (`count (percentage%)`); percentages without matching counts remain visible. Distinct periods, estimates, dimensions and source bindings are never combined. Other management records remain in a separate table, and missing splits are explicitly named. Dialogs have no Categories column. Source/year pills and topic-action pills have 1 px black borders.
- Native `<table>` with a caption or accessible name and `<th scope>` on headers. Under DEC-029, analytics removes the rounding caption and uses an accessible table name; periods and inline units remain in cells.
- Analytics breakdowns are hierarchical columns with common parent headings and source-column ordering. Distinct location/period/dimension/estimate rows are preserved; missing intersections say not reported. There is no Categories column or source checkbox. Source family, workbook, sheet, cell, status and unit/status accompany each value by default.
- Sortable headers are buttons inside `<th>` with `aria-sort`.
- Numeric cells right-aligned with tabular numerals; units in header or caption.
- Source markers appear as text with their explanation. Empty cells are never shown as zero.
- A scrollable table wrapper is focusable (`tabindex="0"`) and labelled, so keyboard users can scroll it.
- Sticky header row must not cover focused cells (WCAG 2.4.11).
- Empty result: row text "No data for this selection", not a blank table.

### Tooltips

- Shown on hover **and** keyboard focus; dismissible with Escape; stays open while hovered (WCAG 1.4.13).
- Role `tooltip`, linked by `aria-describedby`.
- Tooltips never contain the only copy of a value. Every chart has its table equivalent.
- No interactive content inside tooltips.

### Filters

- Each filter has a visible label. Selects retain native semantics and keyboard conventions; supported native picker popovers use themed surfaces and scrollbars, with platform controls as the fallback.
- Options are limited to registry-supported valid combinations ([FR-016](./PRD.md)). Dependent filters never silently reset to a misleading default.
- Invalid URL values produce a visible message stating what was ignored and what value is now applied.
- Active filters are listed as removable chips, each named "Remove filter: [name]".
- Result count changes are announced in an `aria-live="polite"` region.
- Source-aware period selector: each period shows its source family and reference period ([DEC-018](./ChangeLog.md#decision-register-consolidated)). No universal 2025-26 filter.
- Disabled district-only controls on state pages show the coverage reason ([FR-016](./PRD.md)).

### Map legend

- Legend is an HTML list, not an image, so it is readable by assistive technology and zoomable.
- Each class shows swatch plus numeric range or category text, with units.
- The no-data class uses the hatch pattern and the text "No data".
- The map's accessible equivalent is the district table ([district-map.md](./Modules/district-map.md)).

### Charts

- Every chart has a title, a caption with source family, reference period and unit, and an accessible name and description.
- Visible table equivalent beside or below each chart (or a toggle that shows it). The table holds the same values as the chart.
- Series are distinguished by marker shape or dash pattern as well as colour.
- Recharts charts are not used for PDF output directly; report charts are built from the shared series data ([export-architecture.md](./Architecture/export-architecture.md)).

### No-data state (FR-022)

- Text: "No data reported for [geography] in [source family], [reference period]."
- When the source gives a marker, show it with its plain meaning, for example "Source marker: '-' (not available)". Meanings are verified per source before display ([DEC-012](./ChangeLog.md#decision-register-consolidated)).
- Never show zero, a state value in a district cell, an estimate, or a value from another year.

### Unsupported state (FR-021, DEC-006)

- The section is not rendered. Its entry appears in the availability summary with: section name, reason, source family, reference period and coverage ID from [coverage-matrix.csv](./Data/coverage-matrix.csv).

### Availability summary (FR-021)

- Shown on every factsheet and on the dashboard home. Collapsed by default only if the count is visible in the heading (for example "Availability summary: 6 sections not shown").
- Each entry is a row: section, reason, source family, period, link to [methodology](./Modules/methodology.md).
- The summary is included in every PDF as the omitted-coverage note ([report-layouts.md](#report-layouts)).

### Loading and error states

- Loading: skeleton blocks without shimmer when reduced motion is set, plus text "Loading [section]".
- Error: plain-language message, source of the error where safe, and a retry control. No raw stack traces.

### Verification (planned)

- Component checklist per state in [current status and verification policy](./PRD.md#implementation-status-and-verification).
- Keyboard-only walkthrough of each required flow, recorded as evidence.
- Automated accessibility scan on required flows ([TRD](./TRD.md) testing section).

---

## Responsive design

**Status:** Responsive styles are implemented locally; owner manual review pending. Widths below remain acceptance targets, not verified outcomes. Phase Three adds no UI tests.

### Breakpoints (PROPOSED, CSS px, min-width)

These match the Tailwind CSS defaults, which are a proposal and not yet confirmed for this project.

| Name | Min width | Layout intent |
|---|---|---|
| Base | 0 | Single column, stacked panels |
| sm | 640 | Two-column KPI grid |
| md | 768 | Filters in a panel, two-column factsheet sections |
| lg | 1024 | Sidebar navigation (mobile drawer below), two to three column grid |
| xl | 1280 | Full-width content without sidebar reservation |
| 2xl | 1536 | Shared navigation and content frame spans the viewport |

### Test widths (NFR-005, PROPOSED)

Required layouts are verified at these widths (CSS px):

**320, 375, 768, 1024, 1280, 1440**

In addition:

- **320 px reflow** (WCAG 1.4.10): no two-dimensional scrolling for text content. Only data tables and charts may scroll, inside labelled regions.
- **200% zoom** at 1280 px: no loss of content or function (WCAG 1.4.4).

The browser matrix and the exact test procedure are defined in [current status and verification policy](./PRD.md#implementation-status-and-verification).

### Layout rules by width

| Width | Navigation | KPIs | Charts | Tables |
|---|---|---|---|---|
| 320 to 639 | Menu button, disclosure panel | One per row | Full width, 240 to 280 px high | Horizontal scroll in labelled region |
| 640 to 1023 | Menu button | Two per row | Full width | Horizontal scroll if needed |
| 1024 to 1279 | Top navigation | Three per row | Two per row | Full width, scroll only for wide tables |
| 1280 and above | Top navigation | Four per row | Two or three per row | Full width |

### General rules

- No horizontal page scroll at any width. Designated data regions may scroll.
- Content is not clipped or overlapped at any width, including 200% zoom.
- Sticky header and footer elements must not hide focused content (WCAG 2.4.11).
- Touch targets at least 24 x 24 CSS px ([component-guidelines.md](#component-guidelines)).
- Orientation is not locked (WCAG 1.3.4).
- Map: SVG scales to the full card width with no fixed height cap. District paths remain keyboard-focusable links with text labels and focus/hover values. DEC-027 removes map dropdowns, legend and value list at every width; owner manual small-screen review remains pending ([district-map.md](./Modules/district-map.md)).
- Filters collapse into a panel below 768 px with a count of active filters on the toggle.

### Page-specific notes

- Home keeps Overview, district map and State content in the same scrolling order at all widths. No hidden map preview, separate map page or section-switching controls. Header navigation becomes a labelled mobile dialog; topic buttons wrap.
- State and district highlight cards override the baseline KPI grid under DEC-028: one column below 480 px, two from 480 px and four from 1200 px. Period pills share a wrapping heading/icon row; headings, actions and values scale/wrap.
- Indicator topic cards and all-breakdown analytics charts use one column below 768 px, two from 768 px and three from 1200 px. Topic details open in a modal constrained to the viewport, with a labelled close action and scrolling tables.
- Factsheets: sections stack in the order of [state-factsheet.md](#state-factsheet-layout) and [district-factsheet.md](#district-factsheet-layout). The availability summary sits near the top at every width.
- Comparison: side-by-side columns become stacked blocks below 768 px, with each block labelled by geography.

### Exports are not responsive

PDF reports use a fixed A4 landscape grid ([report-layouts.md](#report-layouts)). Screen layouts are not reproduced one-to-one in PDF.

### Verification (planned)

- Each required page at each test width: no unintended overflow, no overlap, no clipped text.
- Keyboard and focus check at 320 px and 1440 px.
- Automated accessibility scan at 320 px and 1440 px on required flows.
- Results are recorded as evidence, not assumed. No pass is claimed in this document.

---

## Navigation design

**Status:** Implemented locally; owner manual review pending. The left
navigation lists District-wise Gaps, District Ranking, Finance and UDISE+ in
that order, with a mobile drawer. Sign-out is in the header.
The older destination table below is historical; see
[routing architecture](./Architecture/routing-architecture.md) for active routes.

### Primary navigation (FR-002)

The following historical table lists earlier proposed destinations, not the
current primary menu.

| Order | Label | Proposed route | Purpose | Requirement |
|---|---|---|---|---|
| 1 | Home / Overview | `/#overview` | Source-backed KPIs and labelled charts; first-section topic buttons | [FR-001](./PRD.md) |
| 2 | District map | `/#districts` | Full-width map with keyboard-focusable district factsheet links | [FR-015](./PRD.md) |
| 3 | State factsheet | `/#state-factsheet` | Complete UP factsheet and exports after district content | [FR-003](./PRD.md) |
| 4 | District factsheet | Dashboard dialog | One of 75 canonical districts, selected from a map or picker | [FR-004](./PRD.md), [FR-005](./PRD.md) |
| 5 | Analytics (10 topics) | `/analytics/[topic]` | Home's first-section icon buttons, not a menu group | [FR-006](./PRD.md) to [FR-014](./PRD.md) |
| 6 | Comparison | `/comparison` | District vs district and district vs UP only | [FR-017](./PRD.md), [DEC-014](./ChangeLog.md#decision-register-consolidated) |
| 7 | Downloads | factsheet and comparison pages | PDF and CSV per geography; no separate hub | [FR-018](./PRD.md), [FR-019](./PRD.md) |
| 8 | Data sources | `/` | Compact dictionary-derived source/year pills beneath the hero heading | [FR-020](./PRD.md) |

#### Ten analytics categories

1. School profile (aggregate school statistics only)
2. Infrastructure
3. Digital facilities
4. Teachers and PTR
5. Enrolment
6. Inclusion
7. Progression
8. PGI
9. PARAKH
10. Finance

Digital facilities and inclusion are retained separate topics under the shared ten-topic catalogue. Home has no Overview/Districts/State switching controls.

### Global elements

- **Skip link** to main content, first focusable element.
- **Header:** dashboard title. Primary navigation is in the left sidebar.
- **Breadcrumbs / Back:** Removed from every page (DEC-042). The masthead and page headings provide navigation and context.
- **Footer:** disclaimer text and attribution on login; exports retain their disclaimer. See [methodology](./Modules/methodology.md).
- **Current page:** `aria-current="page"` on the active item.

### Responsive navigation

- Desktop: District-wise Gaps, District Ranking, Finance and UDISE+ links in that order in a compact sidebar; sign-out is in the header.
- Narrow viewports: Menu opens a Base UI drawer with the same links. Sign-out stays in the header. Labelled close controls and focus return are retained.
- Ten analytics links wrap in Home's first section, not in either menu.

### URL state and filters

- Analytics/comparison filters are URL-backed and validated against the registry ([FR-016](./PRD.md)). Invalid values show visible feedback. Home has no map dropdowns or district-list search; all sections remain mounted.
- On analytics routes, Category precedes Indicators and navigates to the selected topic's default report, like the retired topic links. Table/year/geography filters are not carried between unrelated topics. District-locked inline reports retain their existing topic tabs and filter controls.
- Navigating between pages keeps only the filters valid for the destination page. Filters that do not apply are removed with a message stating what changed, not dropped silently.
- State-only pages omit or disable district-only selectors with a coverage explanation.

### District selection paths

- From the district map (click or keyboard selection).
- Home district discovery uses only the map, without a dropdown or duplicate value-list path (DEC-027).
- Map links open individual factsheet routes. Keyboard behavior remains subject to owner manual review.

### Unsupported destinations

- A category with no support for the selected geography is not hidden silently. It appears in the availability summary on the current page ([FR-021](./PRD.md), [DEC-006](./ChangeLog.md#decision-register-consolidated)), and the navigation context stays discoverable.

### Verification (planned)

- Owner manual keyboard traversal of Home, topic buttons and mobile navigation; no automated UI testing in Phase Three.
- Check `aria-current`, selected Category and the absence of breadcrumbs/Back on every route.
- Route coverage checked against the list above in [current status and verification policy](./PRD.md#implementation-status-and-verification).

---

## Dashboard home layout

**Status:** Implemented scrolling Home; owner manual review pending. DEC-025 supersedes the earlier preview/tabbed design. No unverified indicators are displayed.

### Purpose and scope

- Route `/`. UP-level overview of the UDISE+ indicators the registry supports ([DEC-003](./ChangeLog.md#decision-register-consolidated)).
- Entry point to all primary navigation items ([navigation.md](#navigation-design)).
- Does not show India, other states or national comparisons.

### Section order (all viewports)

1. **Header and introduction.** Home and Comparison top navigation, skip link and one Home `h1`.
2. **Data Sources, then Explore indicators.** Compact colourful source/year pills inside the hero beneath its heading, with UDISE+ 2025-26 first and published State/District/both availability, then ten solid theme-colour buttons with white text. The Explore heading includes "click to open"; no hero introduction, preview badge or Home breadcrumbs.
3. **Overview.** Verified Tab-1 KPIs and two graph cards: all-management and state-government school counts. Two columns on desktop, stacked below 768 px. No overview table or Source/definition buttons.
4. **District discovery.** Full-width illustrative map with keyboard-focusable district links and hover/focus values. No dropdowns, legend, value list, district count or explanatory paragraph. Licence notices are linked in the footer; canonical boundary documentation retains limitations (DEC-027).
5. **State factsheet.** Four-column desktop highlights with inline heading/period pills, three-column topic cards with used-source pills and Explore Indicators dialogs, and inline PDF/CSV controls (DEC-028). Separate school-level and PGI summary panels remain removed only from this embedded view. Availability/source-coverage/omission disclosures remain removed; reasons remain in exports.
6. **Footer.** Theme-filled navy background, centered exact disclaimer and attribution. Technical notes, dataset identity, definitions and duplicate disclaimer sections removed (DEC-026).

No section-switching or district KPI navigation button remains. Removed district/state landing pages are legacy redirects only.

### KPI card anatomy

- Label, value, reference period and inline non-count unit (including `%`); no separate Number label or repeated source note. Metadata and exports retain inferred-unit status and provenance.
- Explicit no-data states remain; missing observations never become zero.
- Clay level 1 panel ([claymorphism-guidelines.md](#claymorphism-guidelines)).
- Card is not clickable as a whole; only the explicit link is interactive, so keyboard focus stays predictable.

### Chart rules

- Chart cards retain inline heading/period rows and tooltips, without secondary subtitles or gridlines. Numeric Y-axis labels are hidden; category labels and bar values are bold. Bars use distinct palette colours and numeric labels above vertical bars/beside horizontal bars.
- Analytics retain table equivalents. The two overview graph cards intentionally have no table under DEC-026.
- Series colours from [colour-palette.md](#colour-palette) with marker shapes as well.
- No animation when reduced motion is set ([NFR-003](./PRD.md)).

### Tablet and mobile

- KPI cards: two per row at 640 to 1023 px, one per row below 640 px.
- Map SVG fills its container with a 700px height cap (increased from 620px). Home district labels use bold Verdana without a white stroke or text shadow, with light text on the two darkest purple fills and navy text elsewhere. Other map layouts retain their existing typography. Topic buttons wrap. Factsheet highlights use one/two/four columns at base/480/1200 px; indicator topic cards use one/two/three at base/768/1200 px. Long headings and inline period pills wrap in flow.
- Full rules in [responsive-design.md](#responsive-design).

### States

| State | Behaviour |
|---|---|
| Loading | Skeleton blocks, text "Loading overview" |
| Error | Message and retry; other sections still render where data is available |
| Partial support | Unsupported card or chart is replaced by an entry in the availability summary, not a blank box |
| Map unavailable | Text "District map unavailable: boundary data not yet approved" with link to the district table |

### Accessibility

- One `h1`; sections are `h2`; cards are `h3` where needed.
- Landmark regions: header, main, navigation, footer.
- Focus order follows visual order. Skip link is first.

### Reports

- Home's State factsheet has direct exports; there is no separate dashboard PDF or reports hub ([report-layouts.md](#report-layouts)).

### Verification (planned)

- Every KPI and chart value traced to a registry binding during implementation ([data-processing.md](./Modules/data-processing.md)).
- Responsive check at the widths in [responsive-design.md](#responsive-design).
- Owner-led keyboard/accessibility walkthrough remains pending; Phase Three contains no automated UI testing.

---

## State factsheet layout

**Status:** Implemented within scrolling Home at `/#state-factsheet`, after district content; owner manual review pending. The old `/state-factsheet` route is a temporary redirect, not a page. Highlights, dialog topic tables containing all published state observations and full PDF/CSV exports remain. DEC-027 removes the separate school-level and PGI summary panels from the embedded view, not their data or exports. The remaining layout/export rules below are acceptance targets, not a claim of completed fidelity. See [current status](./PRD.md#implementation-status-and-verification).

### Purpose

A one-page-per-section factsheet for Uttar Pradesh as a whole: UP overview, supported categories, source periods, coverage summary and a one-click PDF ([FR-018](./PRD.md)).

### Data scope

- Uttar Pradesh aggregate rows only. Several UP aggregate sheets exist in the district workbook, and 11 of them were compared across workbooks (Tab-10, 25, 26, 27, 32, 33, 34, 37, 38, 39, 40) ([coverage-matrix.csv](./Data/coverage-matrix.csv)).
- India and other-state rows are not shown ([DEC-003](./ChangeLog.md#decision-register-consolidated)).
- Single-period sheets are shown as single-period. No history is invented ([coverage-matrix.csv](./Data/coverage-matrix.csv)).

### Section order

DEC-026/027/028 supersede the original target list below: the actual UI has inline title/PDF/CSV controls, highlights and published topic tables in dialogs. Highlights use four columns from 1200 px, two from 480 px and one below, with responsive headings and period pills sharing a wrapping heading/icon row. Topic cards use one/two/three columns at base/768/1200 px, with used-source pills and Explore Indicators actions opening modal tables. Non-count units appear beside values (including `%`), not as separate unit/source-note paragraphs. Dictionary downloads, availability/source-coverage/omission disclosures and Source/definition actions are removed; export metadata/omission summaries remain. The page-wide footer carries the disclaimer rather than a second technical/disclaimer section.

1. **Header.** Title "Uttar Pradesh: state factsheet". Source-period chips. **Download PDF** button, top right, and a second instance at the end of the page.
2. **Availability summary.** Full list for the state view ([FR-021](./PRD.md)). Shown near the top because some sections are state-only and some district-only sections are absent.
3. **UP overview.** KPI cards from UDISE+ core 2025-26 (school, enrolment, teacher and progression headline values), each with period and unit.
4. **Supported categories.** Table of the ten analytics categories with status for the state view: supported, partly supported, or not shown, each with a reason. Links to each analytics page.
5. **State-only indicators** (presented as state aggregates, not district estimates):
   - Inclusion: GER, age-specific enrolment rate and GPI, UP state rows, 2025-26 (Tab-25 to Tab-27).
   - Progression: retention and population projection, UP state rows (Tab-32 to Tab-34).
   - Background: CAMS background characteristics, 2022-23 (Tab-36). Not district estimates.
   - Finance: government education expenditure percentage series, 2005-06 to 2025-26 (Tab-37), and education finance history, 2014-15 to 2022-23 (Tab-38 to Tab-40). Percentage series are never shown as currency. Actual, revised and budget qualifiers are shown exactly as the source gives them ([FR-023](./PRD.md)).
6. **PGI.** Verified UP district-grade distribution counts across 2022-23 to 2025-26. A distribution of district grades is not a single statewide grade; source blanks stay blank ([FR-012](./PRD.md), [RISK-015](./PRD.md#open-gates)).
7. **PARAKH.** Assessment 2024 is labelled as such. A state-level PARAKH row is shown only if it is verified in data validation. Otherwise the section shows an availability note.
8. **Coverage summary.** Table by source family: reference period, geographic grain, district support, history support and limitations, taken from [coverage-matrix.csv](./Data/coverage-matrix.csv).
9. **Methodology and disclaimer.** Link to [methodology](./Modules/methodology.md). Disclaimer text is shown in full (see [report-layouts.md](#report-layouts)).

### Chart and table rules

- Every chart has a table equivalent with the same values, units and markers ([component-guidelines.md](#component-guidelines)).
- Source markers from the workbook (for example `-`, `NA`, `Not available`) show as text with their meaning, never zero ([DEC-012](./ChangeLog.md#decision-register-consolidated)).
- No figure is derived by summing district values or averaging rates ([current status and verification policy](./PRD.md#implementation-status-and-verification) warns against this; see [DATA_DICTIONARY.md](./DATA_DICTIONARY.md) for definitions).

### Export

- **Download PDF** produces an A4 landscape report with the sections above in the order listed ([report-layouts.md](#report-layouts), state factsheet report).
- Browser print dialog is not used ([DEC-004](./ChangeLog.md#decision-register-consolidated)).

### States

- No data for a section: no-data state with source period ([component-guidelines.md](#component-guidelines)).
- Not supported: entry in availability summary only; the section is not rendered.
- Export failure: inline error with retry; the page is not reloaded.

### Verification (planned)

- Each figure traced to a source binding in the registry during implementation.
- Check that no district-only section appears on this page.
- Keyboard and responsive checks as in [responsive-design.md](#responsive-design).

---

## District factsheet layout

Phase Three keeps individual district routes and exports. Shared factsheet presentation adds topic fills, decorative heading/action icons, source labels and top-right source-period pills. Home's embedded State variant lowers heading levels without altering district page semantics. Owner manual review remains pending.

**Status:** Implemented local multi-section factsheets; owner manual review pending. Route `/districts/[districtId]`, using internal `dist-<slug>` IDs. Highlights, school counts, matching UP references, categorical PGI history strips, expandable topic tables containing every published observation for that district and full published-record exports are implemented. Remaining layout/export details below remain acceptance targets; no state-only values are substituted.

### Hard display rules

These rules are binding for every district page and its PDF ([FR-022](./PRD.md), [DEC-006](./ChangeLog.md#decision-register-consolidated)):

1. **Do not show retention, GER, age-specific enrolment rate, GPI, population or finance for a district.** The source gives these only at UP state level ([coverage-matrix.csv](./Data/coverage-matrix.csv)).
2. **Never show a state value in a district cell.** UP values appear only in a separately labelled "Uttar Pradesh (state aggregate)" column in the comparison table.
3. **Missing district observations show as no data.** Never zero, never a state value, never an estimate, never another year.
4. **No PGI numeric ranking.** Grades are categorical text.
5. **PARAKH is labelled 2024.** Never relabelled as 2025-26 ([FR-023](./PRD.md)).
6. **Aliases are applied visibly.** The six PARAKH spelling variants map to canonical names using the reviewed table ([district-aliases.csv](./Data/district-aliases.csv), [DEC-010](./ChangeLog.md#decision-register-consolidated)). A footnote states that the district is matched by alias. Spelling variants are not counted as missing districts.
7. **No individual school records.** Profile content is aggregate school statistics ([FR-006](./PRD.md)).

### Section order

1. **Header.** Breadcrumb "Districts > [district name]". Title with canonical name. **Download PDF** button. Action "Compare with Uttar Pradesh" linking to [comparison](./Modules/comparison.md).
2. **Availability summary.** Lists every section hidden for districts, with reason and coverage ID ([FR-021](./PRD.md)). Placed near the top.
3. **Profile.** Aggregate school statistics: school counts by management and education level from the district UDISE+ core tables ([FR-006](./PRD.md)).
4. **Supported KPIs** (each section shows its source period):
   - Infrastructure and digital facilities ([FR-007](./PRD.md)).
   - Teachers and PTR. Tab-13 and Tab-14 are shown as separate measures, because Tab-13 excludes pre-primary enrolment ([FR-008](./PRD.md)).
   - Enrolment, including management categories. A management block absent from the source (for example, the "Other schools" block for Lalitpur) shows as "Not reported in source for this management block" ([FR-009](./PRD.md)).
   - Progression: promotion, repetition, dropout and transition (Tab-28 to Tab-31). Retention is not shown ([FR-011](./PRD.md)).
   - District state-government teacher distribution and multigrade information (Tab-46, Tab-47) with the workbook's state-government definition ([FR-008](./PRD.md)).
5. **PGI.** Categorical grade labels for 2022-23, 2023-24, 2024-25 and 2025-26 (Tab-35). Shown as a history strip because it is the only multi-year district series ([FR-012](./PRD.md)).
6. **PARAKH (assessment 2024).** District observations from Tab-41 to Tab-45 with "Assessment 2024" in the heading ([FR-013](./PRD.md)).
7. **UP comparison.** Table with columns: indicator | district value | Uttar Pradesh (state aggregate) | unit | period | status. Only comparable rows appear (same period, unit and definition). Incompatible rows are listed with the reason ([FR-017](./PRD.md), [DEC-014](./ChangeLog.md#decision-register-consolidated)).
8. **History.** Shown only where a series exists: PGI grades. Other sections state "Single period in source" ([FR-023](./PRD.md)).
9. **Omissions summary.** Repeats the availability summary as a closing list for the PDF.

### Sections hidden for districts (listed in the availability summary)

| Section | Reason shown to user | Source sheets |
|---|---|---|
| GER | Source provides this at UP state level only | Tab-25 |
| Age-specific enrolment rate | UP state level only | Tab-26 |
| GPI | UP state level only | Tab-27 |
| Retention and population projection | UP state level only | Tab-32 to Tab-34 |
| Finance history | UP state level only | Tab-37 to Tab-40 |
| CAMS background characteristics | UP state level only; not district estimates | Tab-36 |
| Social-group breakdowns | District support not confirmed at sheet level; hidden until the registry confirms it ([FR-010](./PRD.md)) | To be confirmed |

The list above is the design rule. Implementation must confirm each row against the registry and coverage matrix. Anything not confirmed stays hidden.

### Missing observation example

- A district cell with source marker `-` shows: "Source marker: '-'. No value reported." It never shows 0 or the UP value.
- The no-data text follows [component-guidelines.md](#component-guidelines).

### Layout

- Desktop: two columns for supported KPI sections, the comparison table spans full width.
- Tablet: one column, sections stacked in the order above.
- Mobile: one column; tables scroll horizontally in labelled regions ([responsive-design.md](#responsive-design)).

### Export

- **Download PDF** produces an A4 landscape district report with the same sections and omissions ([report-layouts.md](#report-layouts)).
- No print dialog ([DEC-004](./ChangeLog.md#decision-register-consolidated)).

### Verification (planned)

- Automated check that the page contains none of the hidden sections listed above.
- Check that every district cell value is traceable to a district row in the source binding.
- Check that PARAKH labels read "2024" and PGI labels are text.
- Accessibility and responsive checks as in [current status and verification policy](./PRD.md#implementation-status-and-verification) and [responsive-design.md](#responsive-design).

---

## Report layouts

**Status:** Planned. No PDF or CSV export exists. The PDF approach is a planned browser-side, lazily loaded `@react-pdf/renderer` path that has not been spiked ([DEC-004](./ChangeLog.md#decision-register-consolidated), [RISK-002](./PRD.md#open-gates), [OQ-005](./PRD.md#open-gates)). Print or Save as PDF is not an acceptable substitute ([FR-018](./PRD.md)).

### Page and margins (PROPOSED)

- Size: A4 landscape, 297 x 210 mm (842 x 595 pt) ([NFR-008](./PRD.md)).
- Margins: 12 mm left and right, 14 mm top, 14 mm bottom (proposal, to verify in the spike).
- Header band: about 18 mm. Footer band: about 12 mm.
- Body text: at least 8.5 pt in tables, at least 8 pt for notes. See [typography.md](#typography).

### Required on every page

| Element | Content |
|---|---|
| Header | Report title; geography (Uttar Pradesh or district canonical name); report type |
| Context line | Active filters (for example, "Period: 2025-26 (UDISE+ core); Management: all") |
| Source line | Source family and reference period for the content on that page |
| Footer left | Attribution line (see below) |
| Footer centre | Disclaimer text (see below) |
| Footer right | "Page X of Y" ([NFR-008](./PRD.md)) |
| Omitted-coverage note | When sections are not shown, a note on the page where they would appear, referring to the availability summary |
| Legend | For every colour, pattern or marker used on that page |

Disclaimer, exact text from the plan ([current status and verification policy](./PRD.md#implementation-status-and-verification)):

> This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department.

Attribution: the exact copyright line and developer-profile URL from the brief must be copied verbatim into the attribution text ([methodology.md](./Modules/methodology.md)). The brief text is not reproduced in this design document. The official UDISE+ portal link is also to be confirmed before use.

### Pagination rules

- Table rows do not split across pages.
- Table header row repeats on every continuation page; the title carries "(continued)".
- A chart stays with its caption and its table equivalent; if it does not fit, it moves to the next page with its table.
- Sections begin on a new page only when the remaining space is too small for the section heading and its first block.
- No chart is clipped. Chart sizes are set from the page body area.
- Long district or source names wrap within their column and are not truncated.

### Report 1: State factsheet

| Page | Content |
|---|---|
| 1 | Title band; source-period table; UP overview KPIs; availability summary (first part) |
| 2 onward | Supported categories table; state-only indicator sections; PGI and PARAKH sections; each with source line |
| Last | Coverage summary table; methodology notes; disclaimer |

### Report 2: District factsheet

| Page | Content |
|---|---|
| 1 | Title band with canonical district name and alias note if applicable; profile (aggregate school statistics); availability summary |
| 2 | Infrastructure, digital and teacher sections |
| 3 | Enrolment, progression and district teacher distribution sections |
| 4 | PGI categorical grades (history strip); PARAKH (assessment 2024) |
| 5 | UP comparison table (district and UP columns kept separate and labelled); omissions list |

Pages are a guide; the actual page count depends on content and is verified in the spike.

### Report 3: Comparison

- District vs district or district vs UP only ([DEC-014](./ChangeLog.md#decision-register-consolidated)).
- One table per indicator with a column per geography, each labelled with its geography and period.
- Blocked comparisons (incompatible units, definitions or periods) listed on a separate page with the reason.
- PGI grades compared as categorical text, never ranked numerically ([FR-017](./PRD.md)).

### Series and colour in PDF

- Series come from the same prepared data as the screen ([export-architecture.md](./Architecture/export-architecture.md)).
- Each series uses colour plus a marker or pattern, legible in greyscale ([colour-palette.md](#colour-palette)).
- No CSS shadows, gradients or blur ([claymorphism-guidelines.md](#claymorphism-guidelines)).

### File names (PROPOSED)

- State: `uttar-pradesh_state-factsheet_<period-label>.pdf`
- District: `district_<canonical-slug>_factsheet_<period-label>.pdf`

Non-ASCII text in names is transliterated to ASCII for file names; the report body keeps the canonical text.

### CSV companion (reference only)

CSV output is defined in [export-architecture.md](./Architecture/export-architecture.md). It is UTF-8, includes metadata and status columns, and mitigates spreadsheet formula injection ([FR-019](./PRD.md)).

### PDF validation (planned)

Checks to run in the export spike, with results recorded and not assumed:

- Page size and orientation on every page.
- Text extraction and selection.
- No chart or table clipping.
- Page numbers and totals correct.
- Large tables, multi-page factsheets and non-ASCII text.
- Filename output and download error handling.
- Clear behaviour on mobile and common browsers.

Pass criteria are set by [OQ-005](./PRD.md#open-gates) and tested under [current status and verification policy](./PRD.md#implementation-status-and-verification).
