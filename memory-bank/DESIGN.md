# Design overview

The dashboard is an English-language, responsive interface for Uttar Pradesh
education data. Use the existing components and styles in `src/components` and
`src/app/globals.css`; the detailed design rules remain in [Designs](./Designs/).

## Pages

- Home (`/`): district map, state summaries and charts.
- Indicators (`/analytics/[topic]`): source-aware filters, tables and charts.
- District (`/districts/[district_id]`): district factsheet and topic views.
- Comparison (`/comparison`): up to four districts and an optional UP reference.
- Equity Planning (`/equity-planning`): district explorer, state reports and
  evidence; see [module](./Modules/equity-planning.md).

## Shared rules

- Keep keyboard access, visible focus, meaningful labels, reduced-motion
  behavior and readable contrast. Do not rely on colour alone.
- Preserve source periods, raw missing markers and explicit no-data states;
  never invent values or substitute zero for missing data.
- District boundaries are illustrative, not certified official boundaries.
  Keep the existing attribution and boundary notices.
- CSV and Equity Planning XLSX exports retain provenance, omissions and the
  disclaimer. PDF downloads are not currently exposed.
- The owner performs manual visual, responsive and keyboard review. Engineering
  checks do not imply UI or accessibility acceptance.

See [reports](./Modules/reports.md) for export rules and
[project status](./PROJECT_STATUS.md) for open acceptance gates.
