# Frontend architecture

**Status: Implemented local dashboard; acceptance partial.** Next.js App Router, React, strict TypeScript, Tailwind CSS v4 and shadcn/ui base-nova are installed. Home is a continuous server composition with top navigation, ten topic destinations, district discovery and embedded State factsheet. Individual district/analytics/comparison routes remain; standalone landing/context/download pages are redirects only.

Shared definitions: [TRD](../TRD.md), [PRD](../PRD.md). Route table: [routing-architecture](routing-architecture.md). Reusable UI parts: [component-architecture](component-architecture.md).

## Stack (DEC-007)

| Concern | Choice | Status |
|---|---|---|
| Framework | Next.js App Router | Implemented, 16.5.0 |
| UI library | React, TypeScript | Implemented, React 19.3.1; strict type-check passes |
| Styling | Tailwind CSS, shadcn/ui | Tailwind CSS 4.3.3 compiles; shadcn base-nova config and Button are present |
| Icons | Lucide with shared topic map | Installed and used on headings/actions |
| Charts | Recharts (screen only) | Installed and used with table equivalents |
| Map | Native SVG | Enabled for illustrative local use under DEC-024 |
| PDF | Lazy `@react-pdf/renderer` | Actual direct downloads; full spike acceptance remains partial |

The package manifest and lockfile are the source of truth for installed versions. This table records the current verified stack without claiming uninstalled libraries are available.

## Server and client boundaries

- **Server Components** read typed selectors over static JSON to produce page-level view-models. They do not ship the full data set to the browser.
- **Client Components** are limited to interactive islands: global filters, district search, map (when approved), charts, comparison picker and export buttons.
- Data passed into client islands is pre-filtered to the active geography, indicator and period. A client island must not import the whole partitioned data set.
- Exports receive the same view-model as the screen. Recharts DOM output is never rendered into PDF (plan section 7); PDF uses a separate semantic series preparation.

## Data access

- All analytical access goes through shared typed selectors, not ad hoc JSON reads in components.
- Selectors must return the observation contract fields from [data-architecture](data-architecture.md): value (`number | string | null`), value status, unit, source period and estimate status.
- Display precision is applied at render time only. Raw values are never rounded in stored data (plan section 7).
- Categorical PGI grades stay strings and are never converted to numeric ranks (RISK-015).

## URL state

- Analytics/comparison state lives in the URL and is registry-validated (FR-016). Home has no selected-view query; all sections render. Its map dropdowns and district-list search use local state.
- Invalid query values produce visible feedback. Dependent filters must not silently revert to a misleading default.
- The validator is the only place that decides which period, management, category or unit combinations are allowed.

## Source-aware periods

- No universal 2025-26 filter (DEC-018, FR-023).
- The period selector is built from the registry for each indicator. PARAKH (assessment year 2024, RISK-003), CAMS (2022-23), CMS (survey 2025), PGI (2022-23 to 2025-26 grades) and finance (2014-15 to 2022-23 history, plus 2005-06 to 2025-26 expenditure percentage series) each keep their own labels.

## Accessibility and responsiveness

- Target: WCAG 2.2 AA (NFR-001).
- Full keyboard operation and visible focus (NFR-002); reduced-motion support (NFR-003); no colour-only meaning (NFR-004).
- Semantic tables are the accessible equivalent of every chart and map.
- Responsive test widths are **not yet defined** (NFR-005). They must be set in the testing documentation before any layout is claimed verified.
- Claymorphism is a surface treatment only; contrast and focus rules govern readability (DEC-015).

## Language

English only in Phase One and the first build (DEC-002, NFR-014). Hindi strings are deferred and must not be stubbed as partial translations.

## Quality gates (future)

- Zero TypeScript and lint errors (NFR-006). The current app slice passes `npx tsc --noEmit`, `npm run lint` and `npm run build`; product-wide UI quality is not yet verified.
- Serious and critical automated accessibility findings on required flows are blocking once tooling exists (plan section 7).

## Not decided here

- Complete source/export/manual acceptance; four districts plus optional UP is already approved.
- Official boundary equivalence/public rights; native SVG is already approved for illustrative local use.
- PDF fallback if the spike fails (OQ-005): an ADR is required; a print dialog is not an acceptable fallback.
