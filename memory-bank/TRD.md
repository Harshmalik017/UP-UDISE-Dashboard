# Technical requirements document (TRD)

This document states the technical requirements for the UP Education Department UDISE+ dashboard. It covers the data pipeline, data model, routing, state, server and client boundaries, the export strategy, testing and deployment.

**Status legend**

- **Implemented**: exists in the project and has been verified.
- **Planned**: a requirement or design direction not yet implemented or verified.

**Current state.** Phase One documentation acceptance is complete. DEC-021 authorizes the full local Phase Two scope. The Next.js app foundation and a narrow Tab-1 extraction pipeline are present: the app shows the overview, source-labelled school-level chart, and district table, and the pipeline generates 75 reconciled district records. The other tables, routes, map, comparison and exports are not complete. The current slice passes `npm run lint`, `npx tsc --noEmit`, `npm run build`, and local route smoke checks.

Related: [DECISIONS](./DECISIONS.md), [RISKS_AND_ISSUES](./RISKS_AND_ISSUES.md), [OPEN_QUESTIONS](./OPEN_QUESTIONS.md), [DATA_DICTIONARY](./DATA_DICTIONARY.md), [INDICATOR_INVENTORY](./INDICATOR_INVENTORY.md), [DATA_COVERAGE_MATRIX](./DATA_COVERAGE_MATRIX.md). Architecture detail is in [Architecture](./Architecture/).

---

## 1. Scope and boundaries

| Item | Status | Requirement |
|---|---|---|
| Phase One documentation milestone | Complete | Structural and source-accuracy acceptance is recorded; Phase Two implementation is authorized separately by DEC-021. |
| UP-only UI | Partially implemented | Scope is UP state-level data and its 75 districts only; only the Tab-1 slice is implemented (DEC-003). |
| English first | Planned | Hindi deferred (DEC-002, NFR-014). |
| Source immutability | Implemented (checked) | Both workbooks are read-only. SHA-256 must match before and after each documentation or data generation run (NFR-012, AC-007). |
| No secrets in repository | Planned | No credential may be stored in code or documents (NFR-013). |

**Verified source identities (Implemented).**

Both files are directly in [memory-bank](./), following the owner-authorized relocation in DEC-031. Pipeline entry points share the paths in [source_integrity.py](../pipeline/source_integrity.py); original filenames and hashes remain unchanged.

- WB-IN: `Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx`; SHA-256 `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F`; 1,192,717 bytes; 58 worksheets (57 data tables).
- WB-UP: `Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx`; SHA-256 `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722`; 1,375,269 bytes; 48 worksheets (47 data tables).

---

## 2. Build-time data pipeline (DEC-007, DEC-008)

**Requirement.** A build-time Python extraction using openpyxl produces static JSON. The JSON holds the indicator registry, the source bindings, and the analytical observations. There is no database server, no authentication, no live ingestion, and no external API (DEC-008).

**Deployment boundary (DEC-033 / DEPLOY-002.1).** Generate and source-verify data
locally before committing it. Vercel uses `npm ci` and `npm run build:vercel`:
a Node-only manifest/payload integrity check followed by `next build`.
The original local `npm run build` retains Python prebuild checks of immutable
sources and reproducibility. Vercel does not receive private workbooks or raw
staging; payload hashes alone do not certify source semantics or reproduction.
See [deployment settings](./Deployment/vercel-deployment.md).

| Item | Status | Detail |
|---|---|---|
| Catalogue generation (four core CSVs) | Implemented | 104 table rows, 3,847 bindings, 2,142 unique indicator IDs, 81 alias rows, 104 coverage rows. The migration map is a separate catalogue. |
| Python runtime | Implemented (environment) | Use `py -3.11` (3.11.9, openpyxl 3.1.5). The root `python` command resolves to a Windows Store alias and fails (RISK-011). |
| Read-only workbook access | Implemented | Catalogues and Tab-1 use read-only workbook access; source inputs remain immutable. |
| Static JSON generation | Partially implemented | `pipeline/build_up_tab1.py` generates the Tab-1 dataset only; other tables are not extracted. |
| JSON partitioning by domain, grain and period | Partly implemented for verified Tab-1 school-profile 2025-26 state/district data | Other domain-period partitions await verified observations. Partition threshold is not set; measure actual output sizes before setting it (plan §7). Do not bundle India-only observations into UP client payloads. |
| Reconciliation and failure reports | Partially implemented | Tab-1 district totals/shares reconcile to the state row; full-source reconciliation and mapping reports remain planned. |
| Portable Python setup (venv) | Planned | Replace the `py -3.11` launcher instruction with a portable setup (RISK-011). |

**Extraction rules (binding on the pipeline).**

1. **Table-specific header paths** (DEC-011). Header paths are built per table. Merged headers are not forward-filled globally.
2. **Duplicate header paths** require explicit source context (RISK-006). The original 96 same-sheet duplicates now resolve using source subheaders and adjacent year/estimate headers; any future unsupported duplicate remains blocked.
3. **Marker tokens** (`-`, `NA`, `na`, `Not available`, `*`, blank) are kept raw. They are never coerced to zero (DEC-012).
4. **Measures** are numeric cells only.
5. **Indicator identity.** A binding is not an indicator. The current registry has 3,847 bindings and 2,142 distinct `indicator_id` values (see [INDICATOR_INVENTORY](./INDICATOR_INVENTORY.md)).
6. **Units** require source evidence. All 293 original unit flags have outcomes: 27 were corrected to counts, 38 percentage units and 228 currency units were verified. The separate 72 header/value conflicts, 24 cross-workbook aggregate conflicts and two missing denominators remain blocked (RISK-007, OQ-010).
7. **Periods** come from the source table (DEC-018). They are never relabelled.
8. **District identity.** Each canonical district gets an internal `dist-<slug>` ID (DEC-009). Six PARAKH aliases are verified against workbook cells and approved in DEC-010. The alias table is keyed on `district_id` plus `source_label` because `district_id` repeats for six rows.
9. **Non-district tables** (12 in WB-UP) are not used as district data. UP aggregate rows are not counted as districts (AC-004).

---

## 3. Data model (Planned)

The plan proposes this observation contract. The field names below are the design; no code implements them yet.

| Field | Description |
|---|---|---|
| `indicatorId` | Stable indicator ID (`IND-T<n>-<slug>`). |
| `geography` | Geography type and ID (state, district, or UP aggregate). |
| `sourcePeriod` | Period from the source table (DEC-018). |
| `estimateStatus` | Status of the estimate, such as final, revised or budget where the source states it. |
| `dimensions` | Applicable dimensions (for example gender, management, social group). |
| `value` | `number | string | null`. PGI grades stay as categorical strings. |
| `valueStatus` | Explicit status and reason for non-numeric values (for example "Not available", "-", "NA"). |
| `unit` and `unitStatus` | Unit label and whether it is verified. |
| `provenance` | Source binding key and cell reference (`binding_key`). |

**Rules.**

- Uniqueness is defined at the full observation grain (geography, indicator, period, dimensions). Not at indicator ID alone.
- "Not applicable", "not reported", "suppressed" and unresolved raw markers are stored separately where the source supports it.
- **Source precision and display precision are separate.** Display rounding must not change stored raw values for financial or rate data.
- **Duplicate UP observations** across workbooks need a source precedence rule only after their definitions are compared. Discrepancies are raised as issues. No silent winner is chosen (plan §7).
- Indicator support metadata describes valid dimension combinations, not independent filter lists. A list-only design would imply Cartesian products that do not exist.

---

## 4. Typed selectors (Planned)

- One typed selector layer produces the analytical view-model.
- The **same** view-model feeds the screen, comparison views, CSV export and PDF export (plan §7). Screen and export must not diverge.
- Chart series are prepared as semantic data (labels, values, units, periods). They are not taken from rendered chart DOM, because Recharts output cannot be assumed to render in a PDF document.
- Selectors must reject combinations the registry does not support, returning a typed "unsupported" result with a reason. They must not return a silently defaulted value.

---

## 5. Routing (implemented local structure; acceptance partial)

App Router routes after DEC-025:

| Route | Purpose | Current status |
|---|---|---|
| `/` | Continuous Overview, district dropdowns/map/list, State factsheet, then data notes. | Implemented locally; owner review pending |
| `/state-overview` | Redirects to `/#state-factsheet`. | Temporary 307 |
| `/state-factsheet` | Redirects to `/#state-factsheet` (FR-003). | Temporary 307 |
| `/districts` | Redirects to `/#districts` (FR-015). | Temporary 307 |
| `/districts/[district_id]` | Individual factsheet and exports for each canonical `dist-<slug>`. | 75 generated params |
| `/analytics/[topic]` | Ten analytics topics (FR-007 to FR-014). | Implemented locally |
| `/comparison` | Four districts plus optional matching UP reference. | Implemented locally |
| `/reports` | Redirects to `/#state-factsheet`; no hub implementation. | Temporary 307 |
| `/methodology` | Redirects to `/`; Home retains definition fragments. | Temporary 307 |

- Every district route must exist for all 75 canonical districts (FR-004). Unknown IDs return a not-found page with a visible explanation.
- Primary navigation is Home and Comparison, with ten topic links in Home's first section. Source columns use binding-derived public labels; codes remain in technical provenance/exports. Home has no request-dependent view selection. District params and analytics/comparison query data remain behind the required Suspense boundaries.

---

## 6. State and URL validation (Planned)

- Filters and selections are stored in the URL. Values are validated against the registry's supported combinations (FR-016, FR-025).
- Invalid query values produce **visible feedback**. They are not silently replaced with a misleading default.
- Dependent filters must not silently revert. If a filter becomes unsupported, the UI explains why and omits the dependent section, listing it in the availability summary (DEC-006, FR-021).
- On state-only pages, district-only selectors are disabled or omitted, with a coverage explanation.
- For a district with an unsupported category, the category is omitted and the reason is listed. Navigation context stays discoverable.
- Period selectors offer only the periods the source supports for the chosen indicator (DEC-018).

---

## 7. Server and client boundaries (Planned)

Design direction only. The plan requires server/client boundaries and shared typed selectors, and does not yet specify a concrete split.

- **Data access.** Static JSON is read at build time or from static files. No runtime data service is required (DEC-008).
- **Server-rendered parts.** Page shells, route validation and static text (for example the methodology and disclaimer) are server-rendered.
- **Client-side parts.** Interactive map, charts, filter controls, search and the export triggers run on the client.
- **Lazy loading.** The PDF library loads only when a download is requested (DEC-004).
- **Payload size.** The client receives only the partition it needs. No national payload is shipped to UP-only pages (plan §7).

The exact component split is recorded in [Architecture](./Architecture/) documents and must be verified in Phase 2 before the boundary is treated as settled.

---

## 8. Map (Planned)

- **Status: blocked.** No district GeoJSON exists in the project (RISK-001, OQ-002).
- **Status: Blocked.** An owner-selected NFHS boundary candidate is staged outside served paths; source/notice lineage, vintage, topology, coordinate reference and the Faizabad/Ayodhya crosswalk are not verified (RISK-001). It is not a working map or a trusted source asset.

**Requirement.** An approved boundary vintage must match the 75 canonical district identities at 100%, or use an explicitly reviewed exception or crosswalk. Unmatched geometries or data are never silently dropped (plan §7).
- **Renderer.** The library is not chosen. Selection needs an ADR after checking the boundary asset and SSR and bundle constraints (OQ-004).
- **Accessibility.** Every map action must have a keyboard and table or search equivalent. The map has an unavailable-map state. Choropleth legends are unit-aware. A state-only indicator is never shown on a choropleth (plan §7).
- **Official codes.** No LGD or UDISE code is joined (DEC-009, OQ-003).

---

## 9. Exports: PDF and CSV

### 9.1 PDF (DEC-004, DEC-005, OQ-005)

- **Requirement.** One-click download of a PDF without a print dialog, for state, district and comparison outputs (FR-018).
- **Approach (pending spike).** Browser-side `@react-pdf/renderer`, lazily loaded, with A4-landscape templates and a direct Blob download (NFR-008).
- **Status.** Spike approved but not executed. The measurable pass criteria are recorded in the Phase Two plan and OQ-005 (DEC-021); nothing has been prototyped (RISK-002).
- **Content rules.** Source and year, active filters, omitted-coverage notes, legend, page numbers and attribution on every page.
- **Test cases to cover in the spike.** Large tables, multi-page factsheets, PDF text extraction, page size and orientation, chart clipping, filenames, non-ASCII district and source text, download errors, and mobile and browser compatibility.
- **Fallback.** If the spike fails, an alternative must be recorded as an approved ADR. A print-dialog fallback is excluded.
- **Vector first.** Text, tables and chart primitives with pagination. No full-page screenshot by default.

### 9.2 CSV (FR-019)

- UTF-8 encoding with correct quoting and newline escaping.
- Explicit metadata and status columns, so that a value's period, unit and status are visible.
- Mitigation of spreadsheet formula injection, without turning real numeric negatives into text.
- Non-numeric markers are written as their raw tokens, never as zero.

---

## 10. Testing (Partial)

The current app slice has passed lint and production-build checks; task-renderer tests also pass. This does not verify the planned data, UX, accessibility, browser or export gates.

| Gate | Status |
|---|---|
| Zero TypeScript and lint errors (NFR-006) | Lint/build passed for current slice; full acceptance remains planned |
| Zero broken required document links | Relative links checked in the documentation QA batch |
| All source sheets classified (AC-003) | Implemented: 104 tables classified in the catalogues. |
| No unresolved mandatory alias joins (AC-004) | Six alias labels are workbook-verified and approved; boundary joins remain separately blocked |
| No serious or critical automated accessibility findings on required flows | Planned |
| Manual keyboard checks | Planned |
| WCAG 2.2 AA intended target (NFR-001) | Planned |
| Full keyboard operability and visible focus indicators (NFR-002) | Planned |
| Reduced-motion support (NFR-003) | Planned |
| No colour-only meaning (NFR-004) | Planned |
| Responsive layouts at defined test widths (NFR-005) | Planned. The test widths are not yet defined. |
| Data reconciliation with tolerances by unit and precision (NFR-007) | Planned. The additivity check is **not established** (RISK-008). |
| PDF layout checks (NFR-008) | Planned |
| Performance measurement methodology (NFR-009) | Planned. No thresholds are claimed. |

Test layers (unit, integration, component, end-to-end) are planned beyond the current narrow checks. Add focused tests as new behavior is implemented.

---

## 11. Deployment (Planned)

| Item | Status | Requirement |
|---|---|---|
| Vercel primary hosting (DEC-013, NFR-011) | Planned | Hosting access is unverified (RISK-012). |
| Standalone Next.js output for Docker (DEC-013) | Planned | Multi-stage, non-root image (NFR-010). This is not `output: export`. |
| Docker | Blocked in this environment | Docker is not on PATH (RISK-009). Commands are documented as planned. |
| Static data | Planned | No backend data service and no required secret are currently identified (plan §7). |
| Environment variables | Planned | None are required by the current design. Any variable must be documented and must not hold secrets in the repository (NFR-013). |

---

## 12. Stack (direction, DEC-007)

| Area | Choice | Status |
|---|---|---|
| Framework | Next.js App Router, React, TypeScript | Installed and used by the current limited app |
| Styling and components | Tailwind, shadcn/ui, Lucide icons | Direction; not installed |
| Charts | Recharts | Direction; not installed |
| Data pipeline | Python 3.11 with openpyxl 3.1.5 | Catalogues and Tab-1 extraction implemented; full extraction planned |
| Data format | Static JSON; GeoJSON for the map | Tab-1 JSON implemented; boundary candidate staged but unverified (RISK-001) |
| Environment | Node 24.19.0, npm 11.9.0, Git | Verified in the environment |
| PDF | `@react-pdf/renderer` | Pending spike (DEC-004) |
| Map library | Not chosen | Open (OQ-004) |

Versions above are the current environment facts. The installed framework/runtime dependencies are recorded in the root package manifest; versions for proposed libraries are not pinned until those components are selected.

---

## 13. Trade-offs

| Decision | Benefit | Cost or risk |
|---|---|---|
| Static JSON, no database (DEC-008) | Simple, cheap, fully reproducible from source workbooks | Pipeline must rerun when sources change. Payload size needs partitioning and measurement. |
| Client-only exports (DEC-005) | No server service; Vercel and Docker behave the same | Large PDFs may be slow on low-end devices. The spike must measure this. |
| Internal `dist-<slug>` IDs (DEC-009) | No unverified official code joins | Cannot join external LGD or UDISE datasets until codes are verified (OQ-003). |
| Raw markers, no zero coercion (DEC-012) | Honest data, no false zeros | Charts and tables need explicit no-data states. |
| Period-aware selection (DEC-018) | No false comparisons across periods | More UI states and more validation logic. |
| Heuristic units (current) | Coverage of all 3,847 bindings | 293 need scale verification before display (RISK-007). |
