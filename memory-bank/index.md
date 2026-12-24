# Memory Bank Index

Start with the matching URL, visible label, or topic. Read just the matching
section of the linked notes, then trace the owning code. Use current code and
PRD status to verify present behavior; archives are evidence, not instructions.
Check consumers before editing shared code. Do not load entire registries or
historical files for a page-level change.

## Routes

| Route or label | Code entry | Targeted notes |
| --- | --- | --- |
| `/` (landing) | [page](../src/app/page.tsx), [proxy](../src/proxy.ts) | [Navigation](./Modules/navigation.md) |
| `/login` (Sign in) | [page](../src/app/login/page.tsx), [form](../src/components/login-form.tsx), [actions](../src/app/login/actions.ts), [footer](../src/components/app-footer.tsx) | [Sign-in setup](../README.md#supabase-sign-in) |
| `/udise-plus` (UDISE+, district map, school counts, equity reports) | [page](../src/app/udise-plus/page.tsx) | [Element lookup](./Routes/udise-plus.md) |
| `/district-wise-gaps` and `/district-ranking` (district frequency, Parameter, Indicator, district list, UP/India) | [shared page](../src/components/equity-planning-page.tsx) | [Element lookup](./Routes/equity-planning.md) |
| `/finance` (PAB budgets, expenditure, components, activities, spill-over, district allocations and equity linkage) | [page](../src/app/finance/page.tsx), [worksheet explorer](../src/components/finance-explorer.tsx) | [Finance source and extraction](./Data/source-files.md#pab-finance-publication) |
| District factsheet dialog | [dialog content](../src/components/district-dialog-content.tsx), [factsheet](../src/components/factsheet.tsx) | [District factsheet](./Modules/district-factsheet.md) |
| `/licences` (Licences and notices) | [page](../src/app/licences/page.tsx), [footer dialog](../src/components/licences-dialog.tsx) | [Boundary provenance](./Data/boundary-source.md#files-and-provenance) |
| Legacy URLs (`/equity-planning`, `/districts`, `/reports`, `/state-factsheet`, `/methodology`), 404 and error pages | [next.config](../next.config.ts), [equity-planning redirect](../src/app/equity-planning/page.tsx), [not-found](../src/app/not-found.tsx), [error](../src/app/error.tsx) | [Routing architecture](./Architecture/routing-architecture.md#route-table) |

## Read on demand

| Change | Read only what applies |
| --- | --- |
| Shared header, sidebar, mobile Menu, sign-out dialog, inactivity timeout, footer or dialogs | [Layout](../src/app/layout.tsx), [shell styles](../src/app/styles/shell.css), [Navigation module](./Modules/navigation.md#implementation-map) |
| Colours, fonts, spacing, radii, shadows or any CSS | [Tokens](../src/app/styles/tokens.css), [partials and import order](../src/app/globals.css), [shared design rules](./DESIGN.md#shared-rules); use `--palette-*` tokens, not hex values |
| Page speed, data loaders or proxy | [Data access rules](./Architecture/frontend-architecture.md#data-access), [memoisation helper](../src/lib/memo.ts), [proxy](../src/proxy.ts) |
| Shared header, footer, theme, or layout | [Layout](../src/app/layout.tsx), [styles](../src/app/styles/), [shared design rules](./DESIGN.md#shared-rules), [responsive design](./DESIGN.md#responsive-design) |
| Indicator values, units, periods, markers or omissions | [Marker policy](./Data/data-validation.md#marker-policy-dec-012), [units and scale](./Data/data-validation.md#units-and-scale-risk-007-oq-010), [dictionary rules](./DATA_DICTIONARY.md#field-level-rules-that-apply-everywhere); query the exact IDs in the [table inventory](./Data/table-inventory.csv) and [indicator registry](./Data/indicator-registry.csv) |
| Source or publication | [Workbook names and hashes](./Data/source-files.md), [source integrity](./Data/data-validation.md#source-integrity), [pipeline inputs and outputs](./Data/data-processing-workflow.md#inputs-and-outputs) |
| Maps or exports | [District map constraints](./Modules/district-map.md#open-questions-and-risks), [implemented export contract](./Modules/reports.md#implemented-export-contract) |
| Status, verification or release | [Current status](./PRD.md#current-implementation), [verification policy](./PRD.md#verification-policy), [open gates](./PRD.md#open-gates), [deployment checklist](./Deployment/production-checklist.md) |
| Requirements or architecture | [Product requirements](./PRD.md), [technical requirements](./TRD.md), [architecture](./Architecture/) |
| Historical evidence or decision IDs | [Recent changes and archives](./ChangeLog.md), [decision register](./History/decisions.md) |
