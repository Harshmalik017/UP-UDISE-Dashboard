# Equity Planning

The default route sends unauthenticated visitors to sign in and authenticated
visitors to the UDISE+ dashboard at `/udise-plus`. District-wise Gaps at
`/district-wise-gaps` shows the district-frequency map and evidence;
District Ranking at `/district-ranking` shows the indicator map and district
list. `/indicator-wise` redirects to District Ranking, and `/equity-planning`
redirects to District-wise Gaps, preserving query
parameters. The dashboard has state-level
Inclusion and Finance reports. They use published
observations and do not create a composite equity score. State-only measures
are not presented as district observations. Individual missing values remain
explicit.

## Interactive planning sections

The district-frequency map and recurring-priority summary have their own page,
separate from the 75-district indicator map and selector/ranking panel.
The district map opens each factsheet in a scrollable dashboard dialog;
standalone district routes are removed. Names appear over their districts. Aspirational
blue flag markers centered above district names and hover/focus tooltips use the existing Tab-1 flags on
both Home maps.
Selected-indicator values use shared direction-aware light-yellow, orange and red bands for
the map and ranking table, with a legend and a hatched no-data class. The
legend marks the red end `Poor` according to source direction, omits numeric
endpoints, and shows the no-data key only when values are missing. When all
reported values are equal it says so rather than marking them poor. The map
scrolls locally on narrow screens. Home has no district selector; district
shapes remain factsheet links. Boundary limitations remain accessible. The
factsheet dialog is capped at 1120px wide and remains viewport-constrained.
Selected-district evidence uses the subtitle "Most vulnerable". Each category
badge shows its district membership count over the total indicators in that
display category (including the separate Access, ECCE and Poverty groups),
not the overall 120-indicator denominator.

District factsheets now share the warm Home theme. Their first card shows a
large district name beside its individual outline, aspirational status and
source school counts. Thirteen parameter cards display all 120 non-ST
indicators, with district values and source/period, `Worse when` and UP-value
pills, with the bold district value inline with its UP-value pill and a
source-direction arrow in the `Worse when` pill. Full indicator titles wrap
without ellipses. Source-sheet cell provenance remains in tooltips.
Percentages, gaps and ratios keep their own units; raw markers remain explicit. Parameter
navigation uses the Home hero's icon-led pills. Indicator codes remain
internal identifiers and are omitted from visible titles and selector labels.
The separate secondary-source/inferred-unit notice is removed; source
qualifications remain in indicator metadata. Factsheets render as server-side
content inside the dashboard dialog, without a separate endpoint. The existing published source reports, CSV controls and
topic query views are retained.

The district switcher now sits above the profile as an inline label/dropdown
and navigates immediately, without a Switch button. Compact indicator cards
use two columns on mobile, four from 640px and six from 1200px. Source,
UP-reference and direction pills are green, blue and red respectively, with
short visible captions and preserved metadata. Home and factsheets share
orange-yellow gradient backgrounds; their parameter pills, anchors and card
headings reuse matching existing theme accents. The shared header has a warm glass surface, while the login footer is dark;
both retain forced-colors fallbacks. The district profile's
visible source note no longer includes the technical table label.

The login introduction shows an unlabelled, non-interactive illustrative
district map with a boundary caveat and source pills derived from the equity
snapshot. It shows 15 icon-led theme pills, including separate Access, ECCE
and Poverty Indicators pills, in two continuously moving horizontal rows.
Reduced-motion mode stops the animation and allows manual horizontal
scrolling. The 13 source parameter groups remain intact in the published
snapshot; selectors, selected-district evidence, the all-indicators dialog
and factsheets display the combined R14 group as three code-mapped categories.
There is no
section sidebar, mobile section bar or District priorities heading. The combined
panel uses Parameter and Indicator dropdowns, a linked district map and a
district table in the map canvas's upper-right corner. Its legend fits its content
alongside the selection notice above the map.
On smaller screens the table stacks below the horizontally scrollable map.
The heading shows the indicator title and the UP value once. All 75 districts
appear; numeric values receive consecutive ranks in source worse-first
direction, breaking ties alphabetically. Missing values follow alphabetically
without a rank, preserving their raw markers. These ranks use the existing
cached secondary-source values, not independently reconciled primary values.
The table scrolls within the
available map/viewport height and keeps its headings visible.
Interactive filters require JavaScript; the initial list remains server-rendered.

The panel displays all 120 non-ST rows extracted from `Bottom10_Lists`.
Eight `R08_ST` rows are excluded; the original codes, indicator titles,
`Worse when` values and ordered ten district names are preserved. Parameter
keeps the 13 source ranking-sheet groups in the source snapshot, matching the
workbook's frequency headings except ST. The R14 display groups map A1-A3 to
Access, A4-A6 to ECCE, and A7 to Poverty Indicators; A7 remains explicitly a
poverty proxy, not a direct measure. See the
[mapping and source evidence](../Data/equity-coverage.md).
The analysis retains 120 indicators; SC and Muslim Minority, Infrastructure
and Digital, all three Learning groups and the three R14 display groups remain
separate in the interface.
The red italic exclusion note sits at the hero's bottom right. The selected
source direction appears in a yellow warning pill; the separate direction
legend and repeated explanatory paragraphs are removed.
The Direction column is removed; the caution pill describes the source
indicator direction, not historical change or a comparison with UP.
The table includes district values and its heading shows the UP value: district
values come from the exact code column of the referenced ranking sheet,
not from another measure or the independent explorer. The UP value matches
both source sheets. A source pill retains the reported source/period and
visibly identifies inferred units; its tooltip retains the source and ranking
qualifications.
The source and caution pills share the indicator header, wrapping on small
screens. Main, indicator and priority card headings have
edge-to-edge peach fills. A compact red italic notice at the top of the map
card explains map and filter selection; its blink respects reduced
motion. The legend retains an accessible illustrative-boundary caveat.
The hero pills wrap at their content widths. Home dropdowns
reuse Base UI Select with rounded, warm-themed popups and keyboard support.
Percentages, percentage-point gaps and ratios
are not interchanged. Raw missing markers remain explicit.
The page wrapper is layout-only: it has no outer card padding, radius or
gradient. The evidence sections remain separate cards on the page.

The indicator filter group uses explicit selection labels and prominent controls.
The existing 15 recurring-priority district names appear as clickable pills
below the frequency map. Selecting a pill selects that district and displays
its parameter memberships; aspirational districts carry a blue flag. Frequency
counts and the separate priority cards are not shown. The separate
reported-district-indicator explorer is removed from Home.
The former all-district parameter membership breakdown has been removed.
The frequency map and its selectable district evidence remain.

The district-frequency map appears before the recurring-priority summary and
counts each district's membership across the 120 source Bottom 10 lists.
Its legend shows 0–12, 13–25 and 26+ membership bands, with 26+ red. The
frequency and indicator maps use the same three colors, but their values and
band boundaries are not comparable. Higher counts appear at the red
`More frequent` end; the on-map hover and
keyboard-focus tooltip says how many are `vulnerable out of 120 indicators`,
counting source Bottom 10 list memberships. The selected district's duplicate
map tooltip is suppressed while the arrow pill remains. A notice prompts
selection until a district is selected. A button after the map legend opens a
scrollable dialog of all 120 indicators, grouped by parameter, with their
source, labelled UP and India benchmark pills and "Worse when" direction;
India includes the flag and unmatched values remain `Unavailable`. These
benchmark pills are independent of district selection and replace standalone
numeric values. Units remain inferred from source
headings. Its orange trigger and header frame parameter-coloured cards with
sources inline in each heading; mixed-source groups retain per-indicator source
labels. Selecting a district by
click or keyboard displays the parameter groups where the source
Bottom 10 lists name it, with each matching indicator's labelled district value
and UP and India benchmark pills in a compact, parameter-coloured table beside
the map. Each parameter group
shows one source label without a derived suffix, and source-rank labels are
omitted. The bordered evidence panel shows the district name in bold, an
"Open Factsheet" button that opens the factsheet in a dialog, the "Most
vulnerable indicators" subtitle and membership count out of 120; its
red-accented heading and border distinguish the evidence. At wide widths it
starts alongside the map toolbar, grows with its content up to the map-height
limit, and then scrolls its table content beneath a sticky heading. Half the
available space beyond the map canvas widens the evidence card on larger screens.
On narrower screens the panel stacks below the horizontally scrollable map
with a capped table scroll area. A solid tapered arrow uses the selected
district's map colour and map border colour, connecting its visible box to the
top of the evidence area. It stays fixed as the table scrolls, points down on
narrow screens and hides when the selected district is offscreen in the map.
A pill near the arrow's table end shows the selected district's count.
Indicator cards use parameter-tinted fills; each parameter heading uses the
matching hero-pill icon, includes its indicator count and lists one source
label; repeated per-indicator source references are omitted. Full titles wrap
without truncation. Wide screens show three equal-height cards per row; narrow
screens show one column. Labelled district, UP and India values share a wrapping row,
followed by a centered `Worse when` pill with an up/down arrow and compact
vertical spacing. The View all 120 indicators dialog shows five cards per row
on wide screens and retains complete titles, UP/India benchmark pills and direction
arrows. District factsheets use their existing responsive grid, with full
titles, the district value followed by inline UP and flag-marked INDIA pills,
and the same direction arrow.
Selected-district parameter rows start collapsed; a keyboard-operable header
toggle left-aligns the parameter name and right-aligns the indicator count
and source pill(s), followed by a downward chevron inside a red-bordered
circle. Activating it reveals or hides that row's cards.
The filled factsheet button aligns to the right of the enlarged district name.
Parameter headers are bold, with the source label in a green inline pill and
the indicator count in a red-bordered pill. Both Home maps
use larger, high-contrast SVG district labels and clearer multi-line spacing.
Page and evidence-table
scrollbars use warm theme colours. The ranks
are source-list positions, not a composite vulnerability score. The
recurring-priority summary follows this map, and both sections precede the
linked district explorer. Red indicates
the worse end of the selected source direction. Selected-district evidence has
no separate rank/unit context note. Home parameter labels match the hero pills
without changing source keys. Both enlarged maps use matching light district
borders and hover/focus outlines, place district names on the shapes and scroll
locally on narrow screens.
The map and district explorer cards use thicker borders. Priority-district
pills and their heading use red text and borders with a light-red heading
background.
The heading shows paired UP and India-flagged benchmark pills, updating with
the selected indicator; the ranking table keeps its existing three columns.
For local inspection at the owner's request, 61 matched entries show India:
47 PARAKH entries (including repeated measures) from Tabs 41-43 and 45 for
Assessment 2024, and 14 transition/dropout entries from Tabs 31/30 for
2025-26. Registry IDs, source periods, both UP aggregates and all 75 district
values are reconciled by the [benchmark extractor](../../pipeline/build_equity_india_benchmarks.py).
Derived gaps use the matching national percentages and retain percentage-point
units, not percent or time trends. The tooltip retains the cells, subtraction
order and inferred-unit status. Tab-45's registry classification as counts
remains recorded alongside the equity heading's inferred-percent unit.
The other 59 entries say `Unavailable`; no different measure or period is
substituted. Public redistribution rights remain open under OQ-006.

Short notes beside the relevant evidence explain the named focus lists,
indirect measures, missing values and source periods.
The former section navigation and its Go to Top control are not mounted.
Owner visual, keyboard and accessibility acceptance remains
open. See the former implementation plan (removed) for the
remaining equity evidence and history work.

On the UDISE+ dashboard, Inclusion report cards use two columns on wider screens and one
column on narrower screens; the section has no XLSX download. Finance cards
use three columns on wide screens, two on medium screens and one on narrow
screens (DEC-052). Neither report section exposes an XLSX download (DEC-053).
Finance omits CMS Tables 10a and 10b while retaining the other report cards
(DEC-054). Legacy analytics links redirect to the appropriate section.
The former explorer's district-values table is no longer shown on Home.
The Table 27 gender parity in enrolment card is omitted from Inclusion; its
published observations remain unchanged (DEC-056). Finance keeps its first
row's responsive grid and stacks each additional CMS report on its own row
(DEC-060).
The bottom-ten selectors share a row when space permits. The indicator map is
illustrative and not an exhaustive district assessment. Colours do not encode
a priority ranking.

## Equity analysis and recommendations

The page also summarises the top-15 districts by frequency across 120 indicators
(excluding limited-coverage ST indicators) and 13 equity parameters.
The analysis covers 128
indicators; language and mathematics are ranked separately. The frequency is a
count, not a weighted score or composite index. The 15 priority district names
appear as clickable pills at the bottom of the frequency-map layout; aspirational
districts are marked with blue flags. Frequency counts are not displayed. The indicator map uses a
direction-aware legend for numeric values and separate
labels for categorical grades and missing data. Home does not currently show
funding. The former implementation plan (removed) allowed only
verified past funding gaps in a future Home section. Proposed actions and
planning targets remain outside scope.

The workbook rankings for pupil–teacher ratios do not fully match the
published ratios, so those ratios remain excluded from the numerically
reconciled subset. They are retained, with their original values, in the
complete source-analysis selector.

The UDISE+ district rankings use 2025–26. Some group-specific district
measures are proxies, and the source notes data gaps and anomalies.
The page summarizes the source material rather than reproducing every workbook
row; it is not a new observation feed.

Source attachments:

- `Uttar_Pradesh_District_Equity_Analysis_and_PAB_2025-26_2026-27_UNICEF_9th_Dec_2026.xlsx`,
  SHA-256 `8ba5f1cc4b0eaea55fe2b833008ab264cd0fc0fc8eacfa1c1001ca5fca093a26`.
- `Uttar_Pradesh_AWPB_2027-28_Equity_Recommendations_UNICEF_9th_Dec_2026.docx`,
  SHA-256 `da71d54b20db289be14847930611c0ec12d529c164cb7ed1c7f6349780412e5f`.

These summaries are not a new observation feed or source-workbook downloads.
Other researched sources, including the NFHS extract, are not loaded by the
app. Public redistribution rights and owner manual UI review remain open; see
[decisions](../ChangeLog.md#decision-register-consolidated), [open questions](../PRD.md#open-gates) and
[source provenance](../Data/nfhs/SOURCE.md).
