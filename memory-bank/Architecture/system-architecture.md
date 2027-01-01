# System architecture

**Status: Working partial local dashboard.** The publisher emits 124,755 source-guarded UP observations across 104 table partitions with 274 explicit binding omissions. The app implements scrolling Home, ten analytics topics, 75 district factsheets, comparison, illustrative map and browser exports. Source semantics, owner manual review and public release remain incomplete.

Shared product and technical definitions live in [TRD](../TRD.md) and [PRD](../PRD.md). This document owns the system-level context only; each layer is detailed in its own architecture document linked below.

## Scope

- UP-only dashboard, with verified UP observations eligible from both supplied workbooks (DEC-003). WB-IN is state/UT grain; its UP rows can only support state-level observations after binding, period, unit, definition and source-precedence verification. They are never district observations.
- English first; Hindi deferred (DEC-002, NFR-014).
- No database server, authentication service, live ingestion or external API (DEC-008).
- Exports are client-only (DEC-005).

## Source workbooks

| Workbook | Role | Worksheets | Data tables | Bytes | SHA-256 |
|---|---|---:|---:|---:|---|
| `Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx` | State/UT observations; UP state rows are candidates pending binding verification | 58 | 57 | 1,192,717 | `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F` |
| `Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx` | Primary UP district and state source | 48 | 47 | 1,375,269 | `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722` |

Total: 106 worksheets (two `Table Index` sheets) and 104 data tables (57 India/states, 47 UP district workbook). Workbooks are read-only inputs; their hashes must match before and after any documentation or build run (NFR-012, AC-007).

## Layers

| # | Layer | Responsibility | Detail |
|---|---|---|---|
| 1 | Source | Immutable XLSX inputs | [data-architecture](data-architecture.md) |
| 2 | Build-time extraction | Read-only publisher validates/reconciles observations and reproducibility before promoting a manifest | [data-architecture](data-architecture.md) |
| 3 | Static data | Content-addressed table partitions; typed server loaders send scoped data to client islands | [json-database-design](json-database-design.md) |
| 4 | Presentation | Scrolling Home, analytics, individual district factsheets and comparison; legacy landing/context/download routes redirect | [frontend-architecture](frontend-architecture.md), [routing-architecture](routing-architecture.md), [component-architecture](component-architecture.md) |
| 5 | Map | Native SVG enabled for illustrative local use under DEC-024 with hash/approval/diagnostic guards | [map-architecture](map-architecture.md) |
| 6 | Export | Client-only PDF and UTF-8 CSV | [export-architecture](export-architecture.md) |
| 7 | Hosting | Cloudflare Workers configured locally; hosted operation unverified; Docker planned | [deployment-architecture](deployment-architecture.md) |
| 8 | Security boundary | Static data, source integrity, privacy and licence limits | [security-architecture](security-architecture.md) |

## Data flow

```mermaid
flowchart LR
  A[Two XLSX workbooks<br/>read-only] --> B[Source-guarded Python publisher]
  B --> D[UP-only content-addressed partitions<br/>explicit binding omissions]
  C[Catalogues and coverage] --> E[Typed server loaders]
  D --> E
  E --> G[Home, analytics, district factsheets, comparison]
  G --> H[Client CSV, dictionary and PDF]
  E --> I[Illustrative local SVG map<br/>DEC-024 guards]
```

The same view-model feeds screen, comparison, CSV and PDF outputs (plan section 7), so formatting and semantic series are prepared once.

## Binding constraints

| Constraint | Source ID |
|---|---|
| Missing district observations are never replaced by state values, zero, estimates or other years | FR-022 |
| Unsupported sections are hidden with an availability summary, never silently removed | DEC-006, FR-021 |
| Internal district IDs `dist-<slug>`; no LGD/UDISE code joins claimed | DEC-009, OQ-003 |
| Six PARAKH spelling aliases are explicit mappings verified against source labels | DEC-010 |
| Comparison is district vs district and district vs UP only | DEC-014 |
| Planned is never presented as implemented | NFR-016 |

## Component status

Implemented components and current engineering evidence are listed in [PROJECT_STATUS](../PRD.md#implementation-status-and-verification). Non-UI gates do not establish owner acceptance, source-semantic certification or public/deployment readiness.

## Open items affecting the system design

- The illustrative NFHS map is locally approved; unknown vintage/original CRS, official equivalence and public rights remain unresolved (DEC-024, RISK-001, OQ-002).
- Direct PDF downloads work for source tables; full spike/chart fidelity and owner acceptance remain partial (RISK-002, OQ-005).
- Public redistribution rights for workbooks and boundaries are unverified (RISK-010, OQ-006).
- Partition thresholds depend on Phase Two output measurements (NFR-009).

Reference: [current status and verification policy](../PRD.md#implementation-status-and-verification) sections 7 and 10.
