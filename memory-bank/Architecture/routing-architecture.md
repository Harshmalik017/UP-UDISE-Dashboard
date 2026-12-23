# Routing architecture

**Status: Implemented local structure; acceptance partial.** Standalone
Indicators category routes, Comparison and their navigation links are removed. District
factsheets retain inline topic reports. Owner manual review and original
source/export acceptance remain open.

Related: [frontend-architecture](frontend-architecture.md), [component-architecture](component-architecture.md), [PRD](../PRD.md), [TRD](../TRD.md).

## Route table

| Route | Purpose | Requirements | Data scope | Status |
|---|---|---|---|---|
| `/login` | Email/password sign-in for existing Supabase users; sends every successful sign-in to `/district-wise-gaps` | Owner-requested access gate | No dashboard data | Implemented locally; real-project sign-in unverified |
| `/` | Redirect unauthenticated visitors to sign-in; send authenticated visitors to `/udise-plus` | Owner-requested access gate | No dashboard data | Implemented locally |
| `/district-wise-gaps` | District-frequency map and evidence | FR-001, FR-002, FR-003, FR-015, FR-020 | Verified UP and district content | Implemented locally |
| `/district-ranking` | Indicator selector, district map and district list | FR-001, FR-002, FR-003, FR-015, FR-020 | Existing source-extracted district values; consecutive numeric ranks | Implemented locally |
| `/indicator-wise` | Redirect to `/district-ranking`, preserving query parameters | FR-002 | No dashboard data | 307 |
| `/equity-planning` | Redirect to `/district-wise-gaps`, preserving query parameters | FR-002 | No dashboard data | Implemented locally |
| `/state-overview` | Temporary redirect to `/#state-factsheet` | FR-003 | UP | 307 |
| `/state-factsheet` | Temporary redirect to `/#state-factsheet` | FR-003 | UP | 307 |
| `/districts` | Temporary redirect to `/#districts` | FR-004, FR-015 | 75 districts | 307 |
| `/districts/[district_id]` and `/districts/[district_id]/dialog` | Retired district factsheet routes | FR-004, FR-005, FR-021, FR-022 | None | Not found |
| `/comparison` | Retired standalone comparison page | FR-017, DEC-014 | Districts and UP | Not found |
| `/reports` | Temporary redirect to `/#state-factsheet`; no hub implementation | FR-018, FR-019 | UP | 307 |
| `/methodology` | Temporary redirect to `/`; technical/definition UI removed under DEC-026 | FR-020 | Context in docs/exports | 307 |

The two equity views use separate routes without view-query selection or tab buttons. Dashboard query state can open a district factsheet dialog and select its report filters. Legacy redirects are declared in [next.config.ts](../../next.config.ts) except for the query-preserving equity redirect; `/districts/:path*` is never redirected.

Other application routes require a verified Supabase user. Unauthenticated
requests go to `/login` without retaining the requested destination; sign-out
returns to login. Once authenticated, requests to `/` redirect to
`/udise-plus`. Static framework assets remain public.

## Factsheet topic modules

The ten analytics categories map to plan task sheets 09a to 09j:

| Topic slug | Plan sheet | Requirements |
|---|---|---|
| `school-profile` | 09a | FR-006 (aggregate only) |
| `infrastructure` | 09b | FR-007 |
| `digital-facilities` | 09c | FR-007 (infrastructure includes digital facilities) |
| `teachers` | 09d | FR-008 (Tab-13 and Tab-14 kept separate) |
| `enrolment` | 09e | FR-009 |
| `inclusion` | 09f | FR-010 |
| `progression` | 09g | FR-011 |
| `pgi` | 09h | FR-012 (categorical only) |
| `parakh` | 09i | FR-013 (assessment year 2024) |
| `finance` | 09j | FR-014 |

The ten slugs remain in the shared topic catalogue for inline factsheet reports.
Standalone `/analytics/[topic]` routes, including their former redirects, are
removed.

## Query-state rules

- Retained factsheet filters use URL state (FR-016).
- Values are validated against registry-supported combinations. Invalid values show visible feedback and fall back to an explicit state, not a silent default.
- For state-only pages, district-only selectors are disabled or omitted with a coverage explanation (plan section 7).
- A district with an unsupported category omits the category and lists the reason in the availability summary (DEC-006, FR-021).
- Invalid or repeated `district` selections show an explicit error in the dialog.

## Identifiers

- District dialog selection: `dist-<slug>` (DEC-009). Official LGD or UDISE codes are not used in URLs (OQ-003).
- PARAKH variant spellings are never valid route parameters. The alias table maps them to canonical IDs before routing (DEC-010).

## Navigation context

- Breadcrumbs and the global navigation remain visible on every route, including the availability summary states (FR-002).
- State and district factsheets link to each other only where both exist in the registry.

## Server and client split

- Route segments are server-rendered from static JSON selectors.
- URL-state validation and interactive filters run in client islands.
- Dashboard pages render selected factsheet content on the server inside a client dialog; map/list/chart/export interactivity stays in client islands.
