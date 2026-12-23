# District-wise gaps and District Ranking element lookup

Start at the [shared page](../../src/components/equity-planning-page.tsx) and its
[EquityDistrictPlanning](../../src/components/equity-district-planning.tsx)
client component. Page-specific styling is under `.equity-planning-page` and
the `.equity-focus-*` and `.equity-map-*` selectors in
[equity-core.css](../../src/app/styles/equity-core.css) and
[equity-planning.css](../../src/app/styles/equity-planning.css). The connector
arrow logic is in [use-focus-evidence-connector](../../src/components/use-focus-evidence-connector.ts),
the map labels and tooltip in [equity-map-svg](../../src/components/equity-map-svg.tsx),
and the All indicators dialog in [equity-indicators-dialog](../../src/components/equity-indicators-dialog.tsx).

| On screen / search aliases | Owner and relevant data |
| --- | --- |
| District frequency, Bottom 10 lists, View all indicators, aspirational flag | `EquityDistrictPlanning`, [membership computation](../../src/lib/equity-district-membership.ts), [MapLegend and AspirationalFlag](../../src/components/equity-map-legend.tsx), [approved boundary loader](../../src/lib/boundary-data.ts). Counts are memberships, not a severity score. |
| Selected-district evidence, connector arrow, collapsible parameter groups | `EquityDistrictPlanning` and its `focusEvidenceConnector` / `focusDistrictParameters`; membership rows come from the source lists. |
| Parameter, Indicator, Worse when, discovery map, district list, No data, factsheet dialog | `EquityDistrictPlanning`, [district table](../../src/components/district-ranking-table.tsx), [EquitySelect](../../src/components/equity-select.tsx), [map ranking and colours](../../src/lib/equity-indicator-map.ts), [dialog content](../../src/components/district-dialog-content.tsx). |
| UP or India benchmark, unavailable values, inferred units | [EquityBenchmarkPills](../../src/components/equity-benchmark-pills.tsx), [validated indicator and benchmark loader](../../src/lib/equity-bottom-ten.ts), [value formatting](../../src/lib/equity-value.ts). Keep exact source matching and explicit omissions; see [marker policy](../Data/data-validation.md#marker-policy-dec-012) and [units and scale](../Data/data-validation.md#units-and-scale-risk-007-oq-010). |

For a behavior change, read only the applicable subsection of
[interactive planning](../Modules/equity-planning.md#interactive-planning-sections).
The district-frequency map scales proportionally to the available width and
keeps its native aspect ratio, so it can extend below the viewport rather than
shrinking district labels to fit a height cap. Its fixed membership bands are
0–12, 13–25 and 26+; the indicator map uses the same three colors for its
own direction-aware value bands.
Relevant checks: [district evidence](../../pipeline/test_district_equity.mjs),
[map labels](../../pipeline/test_equity_map_labels.mjs), and
[ranking and comparisons](../../pipeline/test_equity_comparison.mjs).
Owner UI review: at desktop and mobile widths, check map labels/legend,
parameter and indicator switching, evidence/connector and dialog keyboard focus,
benchmarks, and missing-data states. See the [verification policy](../PRD.md#verification-policy).
