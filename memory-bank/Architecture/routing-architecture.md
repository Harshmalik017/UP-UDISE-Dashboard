# Routing architecture

**Status: Implemented local structure; acceptance partial.** Standalone
Indicators category routes, Comparison and their navigation links are removed. District
factsheets retain inline topic reports. Owner manual review and original
source/export acceptance remain open.

Related: [frontend-architecture](frontend-architecture.md), [component-architecture](component-architecture.md), [PRD](../PRD.md), [TRD](../TRD.md).

## Route table

| Route | Purpose | Requirements | Data scope | Status |
|---|---|---|---|---|
| `/login` | Email/password sign-in for existing Supabase users; defaults to `/udise-plus` after success | Owner-requested access gate | No dashboard data | Implemented locally; real-project sign-in unverified |
| `/` | Redirect unauthenticated visitors to sign-in; send authenticated visitors to `/udise-plus` | Owner-requested access gate | No dashboard data | Implemented locally |
| `/equity-planning` | Equity Planning indicators, district-frequency map and evidence | FR-001, FR-002, FR-003, FR-015, FR-020 | Verified UP and district content | Implemented locally |
| `/state-overview` | Temporary redirect to `/#state-factsheet` | FR-003 | UP | 307 |
| `/state-factsheet` | Temporary redirect to `/#state-factsheet` | FR-003 | UP | 307 |
| `/districts` | Temporary redirect to `/#districts` | FR-004, FR-015 | 75 districts | 307 |
| `/districts/[district_id]` | Individual factsheet, matching UP reference, omissions and exports | FR-004, FR-005, FR-021, FR-022 | One canonical district | 75 generated params |
| `/comparison` | Retired standalone comparison page | FR-017, DEC-014 | Districts and UP | Not found |
| `/reports` | Temporary redirect to `/#state-factsheet`; no hub implementation | FR-018, FR-019 | UP | 307 |
| `/methodology` | Temporary redirect to `/`; technical/definition UI removed under DEC-026 | FR-020 | Context in docs/exports | 307 |

Equity Planning mounts its sections in document order without view-query selection or tab buttons. Legacy view queries do not hide content. Redirects are declared in [next.config.ts](../../next.config.ts); `/districts/:path*` is never redirected. Removed source/boundary/indicator-definition anchors have no remaining internal links.

Other application routes require a verified Supabase user. Unauthenticated
requests go to `/login` with an internal return path; sign-out returns to
login. Requests to `/` return to `/udise-plus` after authentication. Static
framework assets remain public.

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
- Invalid `districtId` values (anything not `dist-<slug>` for the 75 canonical districts) show not-found with navigation context.

## Identifiers

- District route parameter: `dist-<slug>` (DEC-009). Official LGD or UDISE codes are not used in URLs (OQ-003).
- PARAKH variant spellings are never valid route parameters. The alias table maps them to canonical IDs before routing (DEC-010).

## Navigation context

- Breadcrumbs and the global navigation remain visible on every route, including the availability summary states (FR-002).
- State and district factsheets link to each other only where both exist in the registry.

## Server and client split

- Route segments are server-rendered from static JSON selectors.
- URL-state validation and interactive filters run in client islands.
- District routes generate all 75 canonical params; params-dependent rendering remains below Suspense. Home is a synchronous server composition; map/list/chart/export interactivity stays in client islands.
