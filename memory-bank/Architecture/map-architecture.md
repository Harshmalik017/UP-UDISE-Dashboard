# Map architecture

**Status: Enabled for illustrative local use under DEC-024.** Native SVG includes district/indicator dropdowns, numeric bins, categorical labels, district links and a searchable list equivalent. Geometry diagnostics pass. Both notices and unknown vintage/original CRS remain disclosed; the local name-only Faizabad/Ayodhya crosswalk is approved, not certified administrative equivalence. Owner manual/public-release acceptance remains open; see [boundary evidence](../Data/boundary-source.md).

Related: [data-architecture](data-architecture.md), [routing-architecture](routing-architecture.md), [component-architecture](component-architecture.md), [TRD](../TRD.md).

## Blockers

| ID | Issue | Effect |
|---|---|---|
| RISK-001 | Unknown vintage/original CRS and incomplete official-boundary certification | Illustrative local use only; no official-equivalence claims |
| OQ-002 | Both conflicting notices retained under DEC-024 | Local limitation approval is not public-rights certification |
| OQ-004 | Native SVG approved for local use | Full runtime payload measurement/original acceptance remains incomplete |
| OQ-003 | Official LGD/UDISE district codes not available | Joins use internal `dist-<slug>` IDs only (DEC-009) |
| OQ-006 | Public redistribution of boundaries not verified | Public hosting of boundary files is blocked |

The candidate was acquired after Phase One at the owner's request. DEC-024, not file presence, provides limited local-use approval.

## Join contract

- Boundary features must match the **75 canonical districts** in [district-aliases.csv](../Data/district-aliases.csv) at 100%, for an approved boundary vintage, or through an explicitly reviewed exception or crosswalk.
- Unmatched geometries and unmatched data are reported. Neither is silently dropped (plan section 7).
- The six PARAKH spelling aliases (Barabanki, Kushi Nagar, Maharajganj, Sant Kabeer Nagar, Shravasti, Siddharth Nagar) map to canonical IDs through the alias table only.
- Map assets may introduce additional aliases. Each is unverified until a boundary source is obtained and reviewed.
- Six aliases are not six missing districts (DEC-010).

## Choropleth rules

- A choropleth is calculated only for a district-level indicator recorded as supported in [coverage-matrix.csv](../Data/coverage-matrix.csv). No choropleth is calculated for a state-only indicator (FR-015, plan section 7).
- Legends are unit-aware and show the source period (FR-023).
- A missing district observation renders the distinct no-data style. It is never coloured as zero or as the state value (FR-022).
- Categorical PGI grades use a categorical legend, not a numeric scale (RISK-015).
- Colour is never the only carrier of meaning (NFR-004).

## Accessibility

- Every map action has a keyboard and non-map equivalent (FR-015).
- The district search and semantic table described in [component-architecture](component-architecture.md) are the required equivalent.
- An unavailable-map state is shown when the boundary asset is absent or fails to load, with the table remaining usable.
- Hover content is also available on focus and must not be the only source of information.

## Bundle and SSR constraints

- [boundary-data.ts](../../src/lib/boundary-data.ts) checks [approval.json](../../data/boundaries/approval.json) before geometry reads. Local approval flags reference DEC-024; a matching hash, clean diagnostics and 75 unique joins remain required. Withdrawn approval produces an explicit fallback.
- [district-map.tsx](../../src/components/district-map.tsx) receives only projected SVG paths and the selected district observations after that gate. Projection is illustrative local equirectangular positioning with longitude scaled at 27 degrees north, never an area calculation. All polygon rings use even-odd fill.
- Raw candidate size is 607,655 bytes; derived production bundle/payload measurement remains deferred, not claimed.
- The boundary asset is a separate payload. It must not be bundled into unrelated routes.
- Payload size is measured in Phase Two before any threshold is set (NFR-009).
- The library must be checked for SSR behaviour and bundle size against the chosen boundary file before the ADR is accepted.

## Acceptance criteria (future)

- 100% canonical match or an approved, reviewed exception list.
- Zero silently dropped features or records.
- Keyboard selection of every district on the map.
- Legend and no-data state verified against the coverage matrix.

## Next decisions

1. Resolve official-boundary vintage/original CRS and applicable public notices (OQ-002).
2. Measure the locally approved SVG runtime payload; complete owner manual review (OQ-004).
3. Confirm public redistribution rights before public deployment (OQ-006).
