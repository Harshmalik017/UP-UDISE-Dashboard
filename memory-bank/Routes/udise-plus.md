# `/udise-plus` element lookup

Start at the [route](../../src/app/udise-plus/page.tsx); shared styling is in
[globals.css](../../src/app/globals.css). Use the matching row only.

| On screen / search aliases | Owner and relevant data |
| --- | --- |
| Explore your district, Select a district, map legend, Lower/Higher, No data | `HeroBandSection` in [home-sections](../../src/components/home-sections.tsx), [DistrictMap](../../src/components/district-map.tsx), [DistrictJump](../../src/components/district-jump.tsx). Search `.district-map-frame` and `.equity-map-legend` for styling. The map uses the approved [boundaries](../../src/lib/boundary-data.ts) and district rows from `WB-UP-T1`; [read map constraints](../Modules/district-map.md#open-questions-and-risks) before changing map data or approval. |
| Uttar Pradesh summary, school count, district count | [SummaryBand](../../src/components/summary-band.tsx), mounted by `HeroBandSection`. |
| School counts by management and level, All Schools, State Government Schools, copy chart | `OverviewChartsSection` in [home-sections](../../src/components/home-sections.tsx), [SchoolLevelChart](../../src/components/school-level-chart.tsx), [CopyChartButton](../../src/components/copy-chart-button.tsx), [Tab-1 view](../../src/lib/tab1.ts). Search `.school-charts` for styling. |
| Equity reports, Inclusion, Finance | [EquityReports](../../src/components/equity-reports.tsx), backed by [published partitions](../../src/lib/dashboard-data.ts). Read [export rules](../Modules/reports.md#implemented-export-contract) if outputs change. |
| Data sources, source pills | `DataSources` in [home-sections](../../src/components/home-sections.tsx); labels and periods resolve from the published manifest and dictionary. |

For a map-only visual change, check the legend at narrow and wide widths and
trace other consumers of the shared styles and map component. Follow the
[verification policy](../PRD.md#verification-policy).

The map and selector open a district factsheet dialog using dashboard query
state. The orange numeric scale is specific to this map; existing data,
legend meaning and no-data hatching are unchanged. Summary, chart, report and
source content remains, without outer card treatments.
