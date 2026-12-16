# Equity Planning

Equity Planning is the landing page at `/`; `/equity-planning` redirects there.
It combines a bottom-ten indicator map, 13 parameter maps, a single-indicator
explorer and supporting evidence. The former Home is now the UDISE+ dashboard
at `/udise-plus`, with state-level Inclusion and Finance reports above Data
Sources. They use published
observations and do not create a composite equity score. State-only measures
are not presented as district observations. Individual missing values remain
explicit.

## Interactive planning sections

Immediately after the introduction, a 75-district UP map links every district
shape and side-rail name label to its existing factsheet route. Aspirational
fills, starred labels and legend counts use the existing Tab-1 flags. The map
scrolls locally on narrow screens and the district selector offers another
entry point. Boundary limitations remain explicit.

District factsheets now share the warm Home theme. Their first card shows a
large district name beside its individual outline, aspirational status and
source school counts. Thirteen parameter cards display all 120 non-ST
indicators, with district values and source/period, `Worse when` and UP-value
pills. Source-sheet cell provenance remains in tooltips. Percentages, gaps
and ratios keep their own units; raw markers remain explicit. A visible
secondary-source/inferred-unit note accompanies these cards. The existing
published source reports, CSV controls and topic query views are retained.

The district switcher now sits above the profile as an inline label/dropdown
and navigates immediately, without a Switch button. Compact indicator cards
use two columns on mobile, four from 640px and six from 1200px. Source,
UP-reference and direction pills are green, blue and red respectively, with
short visible captions and preserved metadata. Home and factsheets share
orange-yellow gradient backgrounds; their parameter pills, anchors and card
headings reuse matching existing theme accents. The shared site header/footer
use rounded glass surfaces with opaque fallbacks. The district profile's
visible source note no longer includes the technical table label.

The page opens with 13 icon-led cards matching the parameter maps. There is no
section sidebar, mobile section bar or District priorities heading. The bottom-ten
panel uses Parameter and Indicator dropdowns, a map highlighting the
selected measure's ten greatest-gap districts, and their ranked values in a
table card to the right on wide screens (stacked on smaller screens).
Interactive filters require JavaScript; the initial list remains server-rendered.

The panel displays all 120 non-ST rows extracted from `Bottom10_Lists`.
Eight `R08_ST` rows are excluded; the original codes, indicator titles,
`Worse when` values and ordered ten district names are preserved. Parameter
keeps the 13 source ranking-sheet groups separate, matching the workbook's
frequency headings except ST. See the [mapping and source evidence](../Data/equity-coverage.md).
The hero states that 13 equity parameters cover 120 indicators; SC and
Muslim Minority, Infrastructure and Digital, and all three Learning groups
are separate. Access ECCE Poverty retains all seven A-coded indicators.
The red italic exclusion note sits at the hero's bottom right. The selected
source direction appears in a yellow warning pill; the separate direction
legend and repeated explanatory paragraphs are removed.
The Direction column is removed; the caution pill describes the source
indicator direction, not historical change or a comparison with UP.
The table includes district and UP values: district
values come from the exact code column of the referenced ranking sheet,
not from another measure or the independent explorer. The UP value matches
both source sheets. A source pill retains the reported source/period and
retains unit inference in its tooltip, without the former visible unit suffix.
The source and caution pills share the indicator header, wrapping on small
screens. Main, indicator, priority and parameter-map card headings have
edge-to-edge peach fills; the bottom-ten table has a light-blue fill.
The hero cards show four per row on wide screens. All four Home dropdowns
reuse Base UI Select with rounded, warm-themed popups and keyboard support.
Percentages, percentage-point gaps and ratios
are not interchanged. Raw missing markers remain explicit.

The old district picker and selected-district evidence table are removed.
Recurring-priority districts retain their counts as red-bordered, red-text,
white-background count pills, without the word "appearances". Two vertically
stacked light-blue cards separate the nine other priority districts from the six flagged
aspirational districts; this is still the existing top-15 summary.
The Other priority districts subheading is removed; Aspirational districts
remains. A right-aligned `Bottom-ten count / 120` pill explains the count basis.
They are not selection links. The Education gaps dropdown and indicator map retain their
independent selection; the indicator table is read-only.
The all-district breakdown counts membership in the 13 source parameters,
using the union of districts named in each parameter's bottom-ten lists.
It has no search bar. A complete 75-row, 13-parameter matrix appears above
the original two breakdown tables. Red ticks mean named membership and
dashes mean not named, not no need. Clicking a row or activating its
district-name toggle button selects just that row; actual page scrolling
clears the selection. The matrix scrolls horizontally on narrow screens
with a sticky district column. Counts are parameter
memberships, not contributions to the 120-indicator frequency.

The 13 parameter maps use all 120 non-ST source lists and are visible below
the recurring-priority summary. They replace the nine selected-summary maps.
The main map labels all ten highlighted districts, spacing names with leader
lines above and below anchors instead of dropping colliding labels. This map is a read-only image;
there is no district selection or name callout above it. The independent
explorer retains its district-selection controls.

The explorer starts with Grade 8 to 9 transition, then primary, upper-primary
and secondary dropout, using existing published bindings. Its table shows the
same-binding, same-period, same-unit UP reference above district values.
Missing values are not substituted.
PGI remains categorical and has no single statewide district grade. No India
benchmark is published.
Reported girls' and boys' progression rates are under Gender and social groups.
Learning includes separate PARAKH Language and Mathematics proficiency
measures for Grades 3, 6 and 9 (Assessment 2024), not average scores or a trend.

Short notes beside the relevant evidence explain the named focus lists,
indirect measures, missing values and source periods.
The former section navigation and its Go to Top control are not mounted.
Owner visual, keyboard and accessibility acceptance remains
open. See the [implementation plan](../../IMPLEMENTATION_PLAN.md) for the
remaining equity evidence and history work.

On the UDISE+ dashboard, Inclusion report cards use two columns on wider screens and one
column on narrower screens; the section has no XLSX download. Finance cards
use three columns on wide screens, two on medium screens and one on narrow
screens (DEC-052). Neither report section exposes an XLSX download (DEC-053).
Finance omits CMS Tables 10a and 10b while retaining the other report cards
(DEC-054). Legacy analytics links redirect to the appropriate section.
The district-values table uses a taller responsive scroll viewport capped at
`min(40rem, 75vh)` and retains its sticky header (DEC-055).
The Table 27 gender parity in enrolment card is omitted from Inclusion; its
published observations remain unchanged (DEC-056). Finance keeps its first
row's responsive grid and stacks each additional CMS report on its own row
(DEC-060).
The bottom-ten selectors share a row when space permits. The
all-district breakdown uses two responsive, unscrolled tables; green dashes
indicate districts not named and darker red rows indicate higher named-parameter
counts. These counts do not measure severity or establish an absence of need.
Each parameter map highlights
the union of districts in that parameter's bottom-ten lists, with a count and
visible district names, without recommendation text or selection controls.
Every parameter map uses the same red highlight as the main bottom-ten map.
Cards show two per row on wide screens and wrap on narrower screens. All named
districts are labelled on the SVG using ordered side-rail callouts; the name
pills below maps are removed. The parameter maps are illustrative and not an exhaustive district
assessment. Colours do not encode a priority ranking.

## Equity analysis and recommendations

The page also summarises a top-15 district frequency count across 120 indicators
(excluding limited-coverage ST indicators) and 13 equity parameters.
The analysis covers 128
indicators; language and mathematics are ranked separately. The frequency is a
count, not a weighted score or composite index. The priority districts appear as
light-orange district tiles inside light-blue cards, with red-on-white count pills, grouped separately
for flagged aspirational districts. The indicator map uses a
light-to-dark legend for numeric values and separate
labels for categorical grades and missing data. Home does not currently show
funding. The [implementation plan](../../IMPLEMENTATION_PLAN.md) allows only
verified past funding gaps in a future Home section. Proposed actions and
planning targets remain outside scope.

The explorer also offers state-government-school counterparts for preschool
experience, upper-primary CwSN enrolment, primary pupil–teacher ratio, drinking
water and electricity alongside the existing all-schools indicators. These use
the corresponding published management rows or registered source columns.
The share without internet uses the reported counts with and without internet;
the shares without the ramp, electricity or functional drinking water use
100 minus the corresponding published availability percentage. The workbook
rankings for pupil–teacher ratios do not fully match the published ratios, so
those ratios remain excluded from the numerically reconciled subset.
They are retained, with their original values, in the separate complete
source-analysis selector.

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
