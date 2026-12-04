# Navigation design

**Status:** Implemented locally under DEC-025; owner manual review pending. See [routing architecture](../Architecture/routing-architecture.md) for active routes and legacy redirects.

## Primary navigation (FR-002)

FR-002 now requires exactly Home and Comparison in the top bar. The table below lists content destinations, not additional primary menu entries.

| Order | Label | Proposed route | Purpose | Requirement |
|---|---|---|---|---|
| 1 | Home / Overview | `/#overview` | Source-backed KPIs and labelled charts; first-section topic buttons | [FR-001](../PRD.md) |
| 2 | District map | `/#districts` | Full-width map with keyboard-focusable district factsheet links | [FR-015](../PRD.md) |
| 3 | State factsheet | `/#state-factsheet` | Complete UP factsheet and exports after district content | [FR-003](../PRD.md) |
| 4 | District factsheet | `/districts/[district_id]` | One of 75 canonical districts, reached directly from the map | [FR-004](../PRD.md), [FR-005](../PRD.md) |
| 5 | Analytics (10 topics) | `/analytics/[topic]` | Home's first-section icon buttons, not a menu group | [FR-006](../PRD.md) to [FR-014](../PRD.md) |
| 6 | Comparison | `/comparison` | District vs district and district vs UP only | [FR-017](../PRD.md), [DEC-014](../DECISIONS.md) |
| 7 | Downloads | factsheet and comparison pages | PDF and CSV per geography; no separate hub | [FR-018](../PRD.md), [FR-019](../PRD.md) |
| 8 | Data sources | `/` | Compact dictionary-derived source/year pills beneath the hero heading | [FR-020](../PRD.md) |

### Ten analytics categories

1. School profile (aggregate school statistics only)
2. Infrastructure
3. Digital facilities
4. Teachers and PTR
5. Enrolment
6. Inclusion
7. Progression
8. PGI
9. PARAKH
10. Finance

Digital facilities and inclusion are retained separate topics under the shared ten-topic catalogue. Home has no Overview/Districts/State switching controls.

## Global elements

- **Skip link** to main content, first focusable element.
- **Header:** dashboard title, primary navigation, and the current geography (Uttar Pradesh or a district name).
- **Breadcrumbs:** Hidden on Home. Other pages show Back-to-Home beside one combined pill containing the Uttar Pradesh link, right-arrow icon and current Comparison/topic/district label (DEC-028).
- **Footer:** disclaimer text and attribution on every page ([FR-020](../PRD.md)). See [methodology](../Modules/methodology.md).
- **Current page:** `aria-current="page"` on the active item.

## Responsive navigation

- Desktop: horizontal Home and Comparison links in the header; no sidebar or reserved sidebar column.
- Narrow viewports: header Menu opens the existing Base UI dialog with those same links. Labelled close controls and focus return are retained.
- Ten analytics links wrap in Home's first section, not in either menu.

## URL state and filters

- Analytics/comparison filters are URL-backed and validated against the registry ([FR-016](../PRD.md)). Invalid values show visible feedback. Home has no map dropdowns or district-list search; all sections remain mounted.
- Navigating between pages keeps only the filters valid for the destination page. Filters that do not apply are removed with a message stating what changed, not dropped silently.
- State-only pages omit or disable district-only selectors with a coverage explanation.

## District selection paths

- From the district map (click or keyboard selection).
- Home district discovery uses only the map, without a dropdown or duplicate value-list path (DEC-027).
- Map links open individual factsheet routes. Keyboard behavior remains subject to owner manual review.

## Unsupported destinations

- A category with no support for the selected geography is not hidden silently. It appears in the availability summary on the current page ([FR-021](../PRD.md), [DEC-006](../DECISIONS.md)), and the navigation context stays discoverable.

## Verification (planned)

- Owner manual keyboard traversal of Home, topic buttons and mobile navigation; no automated UI testing in Phase Three.
- Check `aria-current` and breadcrumb text on every route.
- Route coverage checked against the list above in [current status and verification policy](../PROJECT_STATUS.md).
