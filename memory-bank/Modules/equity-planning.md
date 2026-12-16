# Equity Planning

Equity Planning is the landing page at `/`; `/equity-planning` redirects there.
It combines a district selection map, nine theme maps, a single-indicator
explorer and supporting evidence. The former Home is now the UDISE+ dashboard
at `/udise-plus`, with state-level Inclusion and Finance reports above Data
Sources. They use published
observations and do not create a composite equity score. State-only measures
are not presented as district observations. Individual missing values remain
explicit.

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
The eight PAB allocation and execution signals follow their introduction in a
responsive grid with eight cards per row on wide screens; cards wrap on narrower
screens rather than scroll horizontally.
The selection map and district dropdown show the specific displayed focus groups
as equity gaps for a district, without theme-level recommendations in the
selected-district panel. The selector sits alongside the section heading when
space permits. The selected district has a count of matching themes and icon-led
gap cards in two columns on wider screens, one on narrow screens. The indicator
selector has an accessible name without a visible label.
An explicit message appears when a district is not named in these summaries;
this is not evidence that the district has no need. Each theme map highlights
the union of districts in that theme's displayed focus lists, with a count and
visible district-name pills, without recommendation text. Each theme uses a
distinct map highlight colour, matched by its card heading, outlined pills and
light card background. Cards show three per row on wide screens and wrap on narrower
screens. Main-map district labels identify whether each district is named in a
displayed theme. The theme maps are illustrative and not an exhaustive district
assessment. Evidence and actions use colour-tinted cards with labelled content
and decorative icons. Colours do not encode a priority ranking.

## Owner-supplied evidence

The page also summarises a top-15 district frequency count across 120 indicators
(excluding limited-coverage ST indicators), nine recommendation themes and
selected reported PAB allocation/utilisation context. The analysis covers 128
indicators; language and mathematics are ranked separately. The frequency is a
count, not a weighted score or composite index. The priority districts appear as
light-orange, bordered non-link pills retaining their appearance counts and
flagging aspirational districts where identified. The indicator map uses a
light-to-dark legend for numeric values and separate
labels for categorical grades and missing data. The page also presents six
cross-cutting implementation actions. Transition rate comparisons and
indicative planning targets are omitted from the current presentation.

The explorer also offers state-government-school counterparts for preschool
experience, upper-primary CwSN enrolment, primary pupil–teacher ratio, drinking
water and electricity alongside the existing all-schools indicators. These use
the corresponding published management rows or registered source columns.

PAB figures are secondary-source summaries and need primary-source
verification before operational use. Many 2026–27 issue figures use UDISE+
2024–25, while the district rankings use UDISE+ 2025–26. Some group-specific
district measures are proxies, and the source notes data gaps and anomalies.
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
