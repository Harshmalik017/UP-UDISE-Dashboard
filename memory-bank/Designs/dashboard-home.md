# Dashboard home layout

**Status:** Implemented scrolling Home; owner manual review pending. DEC-025 supersedes the earlier preview/tabbed design. No unverified indicators are displayed.

## Purpose and scope

- Route `/`. UP-level overview of the UDISE+ indicators the registry supports ([DEC-003](../DECISIONS.md)).
- Entry point to all primary navigation items ([navigation.md](navigation.md)).
- Does not show India, other states or national comparisons.

## Section order (all viewports)

1. **Header and introduction.** Home and Comparison top navigation, skip link and one Home `h1`.
2. **Data Sources, then Explore indicators.** Compact colourful source/year pills inside the hero beneath its heading, with UDISE+ 2025-26 first and published State/District/both availability, then ten solid theme-colour buttons with white text. The Explore heading includes "click to open"; no hero introduction, preview badge or Home breadcrumbs.
3. **Overview.** Verified Tab-1 KPIs and two graph cards: all-management and state-government school counts. Two columns on desktop, stacked below 768 px. No overview table or Source/definition buttons.
4. **District discovery.** Full-width illustrative map with keyboard-focusable district links and hover/focus values. No dropdowns, legend, value list, district count or explanatory paragraph. Licence notices are linked in the footer; canonical boundary documentation retains limitations (DEC-027).
5. **State factsheet.** Four-column desktop highlights with inline heading/period pills, three-column topic cards with used-source pills and Explore Indicators dialogs, and inline PDF/CSV controls (DEC-028). Separate school-level and PGI summary panels remain removed only from this embedded view. Availability/source-coverage/omission disclosures remain removed; reasons remain in exports.
6. **Footer.** Theme-filled navy background, centered exact disclaimer and attribution. Technical notes, dataset identity, definitions and duplicate disclaimer sections removed (DEC-026).

No section-switching or district KPI navigation button remains. Removed district/state landing pages are legacy redirects only.

## KPI card anatomy

- Label, value, reference period and inline non-count unit (including `%`); no separate Number label or repeated source note. Metadata and exports retain inferred-unit status and provenance.
- Explicit no-data states remain; missing observations never become zero.
- Clay level 1 panel ([claymorphism-guidelines.md](claymorphism-guidelines.md)).
- Card is not clickable as a whole; only the explicit link is interactive, so keyboard focus stays predictable.

## Chart rules

- Chart cards retain inline heading/period rows and tooltips, without secondary subtitles or gridlines. Numeric Y-axis labels are hidden; category labels and bar values are bold. Bars use distinct palette colours and numeric labels above vertical bars/beside horizontal bars.
- Analytics retain table equivalents. The two overview graph cards intentionally have no table under DEC-026.
- Series colours from [colour-palette.md](colour-palette.md) with marker shapes as well.
- No animation when reduced motion is set ([NFR-003](../PRD.md)).

## Tablet and mobile

- KPI cards: two per row at 640 to 1023 px, one per row below 640 px.
- Map SVG fills its container with a 700px height cap (increased from 620px). Home district labels use bold Verdana without a white stroke or text shadow, with light text on the two darkest purple fills and navy text elsewhere. Other map layouts retain their existing typography. Topic buttons wrap. Factsheet highlights use one/two/four columns at base/480/1200 px; indicator topic cards use one/two/three at base/768/1200 px. Long headings and inline period pills wrap in flow.
- Full rules in [responsive-design.md](responsive-design.md).

## States

| State | Behaviour |
|---|---|
| Loading | Skeleton blocks, text "Loading overview" |
| Error | Message and retry; other sections still render where data is available |
| Partial support | Unsupported card or chart is replaced by an entry in the availability summary, not a blank box |
| Map unavailable | Text "District map unavailable: boundary data not yet approved" with link to the district table |

## Accessibility

- One `h1`; sections are `h2`; cards are `h3` where needed.
- Landmark regions: header, main, navigation, footer.
- Focus order follows visual order. Skip link is first.

## Reports

- Home's State factsheet has direct exports; there is no separate dashboard PDF or reports hub ([report-layouts.md](report-layouts.md)).

## Verification (planned)

- Every KPI and chart value traced to a registry binding during implementation ([data-processing.md](../Modules/data-processing.md)).
- Responsive check at the widths in [responsive-design.md](responsive-design.md).
- Owner-led keyboard/accessibility walkthrough remains pending; Phase Three contains no automated UI testing.
