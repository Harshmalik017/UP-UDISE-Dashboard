# Project Discovery: UP UDISE+ Dashboard

Evidence date: 2026-12-03. Scope: Phase One (milestone M0) discovery of the UP Education Department UDISE+ dashboard. Workspace paths and application/asset observations below are the initial discovery snapshot, not current project status. The Tab-1 app and staged NFHS boundary candidate were added later; see [PROJECT_STATUS](../PRD.md#implementation-status-and-verification) and [boundary-source.md](./boundary-source.md).

Governing plan: [current status and verification policy](../PRD.md#implementation-status-and-verification). Shared identifiers: FR/NFR (requirements), DEC (decisions), RISK (risks), OQ (open questions), AC (acceptance criteria), as defined in the plan and used in [PRD](../PRD.md) and [ACCEPTANCE_CRITERIA](../PRD.md#acceptance-criteria).

## 1. Workspace evidence

Verified on 2026-12-03 in the project workspace:

| Item | Finding | Consequence |
|---|---|---|
| Source workbooks | Two `.xlsx` files at project root (section 2) | Read-only inputs; hashes below |
| Original plan | Retired after phase consolidation; see [current status](../PRD.md#implementation-status-and-verification) | Historical approval boundary: documentation only |
| `memory-bank\` | Initially contained four catalogue CSVs and empty category folders | Later documentation and implementation are tracked in the task register and changelog |
| `tasks\` | Present but empty at initial evidence time | The canonical task register and rendered views were added later |
| Application code | None at initial evidence time | A Tab-1 Next.js slice was later added; see [PROJECT_STATUS](../PRD.md#implementation-status-and-verification) |
| Geographic assets | None found at initial evidence time | An NFHS GeoJSON candidate was later staged, but remains unverified (RISK-001, OQ-002) |
| Official codes | No LGD or UDISE district code table found | Internal IDs only (DEC-009, OQ-003) |
| Git | Project folder is not a Git repository | No commit history to rely on |

Historical path update (2026-12-04, DEC-031): both source workbooks were moved into [memory-bank](../). They have since been removed from the workspace; see [source paths and hashes](./source-files.md).

## 2. Source identity

| Source | Bytes | Worksheets | Data tables | SHA-256 | Re-hashed 2026-12-03 |
|---|---:|---:|---:|---|---|
| `Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx` (WB-IN) | 1,192,717 | 58 | 57 | `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F` | Match |
| `Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx` (WB-UP) | 1,375,269 | 48 | 47 | `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722` | Match |
| Total | 2,567,986 | 106 | 104 | Each workbook has one `Table Index` sheet | |

- WB-IN data tables: base Tab-1 to Tab-47 plus ten supplementary tables: Tab-9a, 10a, 10b, 40a, 40b, 40c, 40d, 45a, 45b, 45c.
- WB-UP data tables: Tab-1 to Tab-47 only.
- Counts are worksheets and tables, not unique indicators. Unique indicators come from the registry (section 4).

## 3. Tooling evidence

| Tool | Evidence | Note |
|---|---|---|
| Python | `py -3.11` reports Python 3.11.9; openpyxl imported and read both workbooks | Use the `py -3.11` launcher |
| Root `python` | Reported in the plan as a Windows Store alias that fails | RISK-011; not re-tested here |
| Node | v24.19.0 | npm 11.9.0 recorded in the plan; not re-run here |
| Git | git version 2.52.0.windows.1 | Available; repository not initialised |
| Docker | Not on PATH | Container build and test cannot run now (RISK-009, NFR-010) |

Versions are discovery facts, not dependency commitments.

## 4. Source inventory and indicator evidence

Table inventory (`Data\table-inventory.csv`): 104 rows, one per data table (WB-IN 57, WB-UP 47), each with a unique `table_inventory_id`.

| Source family | WB-IN | WB-UP | Total |
|---|---:|---:|---:|
| UDISE+ core | 37 | 36 | 73 |
| CMS household survey | 5 | 0 | 5 |
| District PGI | 1 | 1 | 2 |
| CAMS background survey | 1 | 1 | 2 |
| Government education expenditure (percentage) | 1 | 1 | 2 |
| Education finance | 4 | 3 | 7 |
| PARAKH Rashtriya Sarvekshan | 8 | 5 | 13 |

Indicator registry (`Data\indicator-registry.csv`): 3,847 source bindings (WB-IN 2,135; WB-UP 1,712), 3,847 unique binding keys, 2,082 unique indicator IDs.

- Binding status: 3,751 resolved from header path; 96 unresolved because of a duplicate header path within a sheet (RISK-006).
- Value types: count 3,060; percent 424; ratio/index 86; currency 273; categorical 4.
- Unit status: 3,422 inferred from header; 62 "verify scale"; 86 inferred from header/title; 273 "verify unit scale"; 4 categorical. Units are heuristic until verified: 335 bindings need verification (RISK-007, OQ-010).

These are the initial catalogue counts, before the later partial A2 migration. The current migration state and remaining limitations are recorded in [ChangeLog](../ChangeLog.md) and [current status and verification policy](../PRD.md#implementation-status-and-verification); the original discovery evidence is preserved as a dated snapshot.

Coverage matrix (`Data\coverage-matrix.csv`): 104 rows, unique `coverage_id` values. District and history support per sheet is recorded there; the UI must read it (FR-025).

## 5. Geography evidence

- Canonical districts: 75 (Tab-1 column B). Internal IDs `dist-<slug>`; no official codes assigned (DEC-009).
- Alias table (`Data\district-aliases.csv`): 81 rows = 75 canonical + 6 PARAKH spelling aliases. The six pairs are not six missing districts:

| Canonical (school tables) | PARAKH variant (Tab-41 to Tab-44) |
|---|---|
| Bara Banki | Barabanki |
| Kushinagar | Kushi Nagar |
| Mahrajganj | Maharajganj |
| Sant Kabir Nagar | Sant Kabeer Nagar |
| Shrawasti | Shravasti |
| Siddharthnagar | Siddharth Nagar |

- WB-UP district split: 35 district-bearing tables (matched 75 districts) and 12 non-district tables. The 12 are Tab-10, 25, 26, 27, 32, 33, 34, 36, 37, 38, 39 and 40.
- No UP aggregate row is counted as a district. Alias review status is "Workbook-verified; human review pending."

## 6. Coverage anomalies

| Anomaly | Evidence | Handling | Reference |
|---|---|---|---|
| Tab-10 title says districts, body holds India/state/UT rows | WB-UP Tab-10: 1 UP row and 1 India row; district match 0 | Not district data; excluded from district views | RISK-005 |
| Lalitpur lacks "Other schools" block in Tab-15 | Lalitpur 50 rows vs Agra 60 | Show as no-data; do not create zero rows | RISK-004, FR-022 |
| PGI Tab-35 holds grade labels, not numeric scores | Four years: 2022-23 to 2025-26; grade labels only | No ranking or averages | RISK-015, FR-012 |
| Single PGI label "Akanshi-1" | Occurs once | Meaning unresolved | OQ-009 |
| PARAKH period 2024 | Assessment 2024; 2026 is a publication date | Never relabel as 2025-26 | RISK-003, FR-013 |
| Formula cells in Tab-45a (14) and Tab-45c (13) | WB-IN only; cached values only | Cached values are not proof of correctness | RISK-013, OQ-008 |
| Index vs sheet title differences | Tab-10a, 37, 40a, 44 (plan section 4.4) | Preserve both titles | Plan 4.4 |
| Missing markers | `-`, `NA`, `na`, `Not available`, `*`, blank | Kept raw; never coerced to zero | DEC-012 |
| Merged multi-row headers | Table-specific header paths | No global forward-fill | DEC-011 |
| PTR Tab-13 vs Tab-14 | Similar titles, different definitions; Tab-13 excludes pre-primary | Not deduplicated by title | FR-008 |
| Non-state CMS, CAMS, finance and PARAKH rows in WB-IN | UP rows present for these families | Provenance; UI scope limited by DEC-003 | DEC-003 |

## 7. Reconciliation and limits

- UP aggregate check across 11 sheets (Tab-10, 25, 26, 27, 32, 33, 34, 37, 38, 39, 40): 0 differences beyond a 0.5 tolerance. This is an evidence-run value, not an approved tolerance (NFR-007).
- District-sum additivity: 0 comparable columns tested. **Not established**; recorded as a limitation, not a pass (RISK-008).

## 8. Missing assets and external dependencies

| Asset or right | Status | Reference |
|---|---|---|
| District GeoJSON with licence and vintage | Absent | RISK-001, OQ-002 |
| LGD / UDISE official district codes | Absent | OQ-003 |
| Map rendering library decision | Pending | OQ-004 |
| One-click PDF prototype | Not built | RISK-002, OQ-005 |
| Public redistribution rights for workbooks and boundaries | Not verified | RISK-010, OQ-006 |
| Hosting account and access | Not verified | RISK-012 |
| Docker runtime | Not on PATH | RISK-009 |

## 9. Recommendations

Recommendations are proposals for review, not decisions. Confirmed stack direction is DEC-007.

1. Keep both workbooks read-only. Check SHA-256 at the start and end of every extraction run (NFR-012, AC-007).
2. Resolve the 96 unresolved bindings and the 335 scale or unit checks before mapping indicators to UI (RISK-006, RISK-007).
3. Do not build the district map until a boundary source, licence and join check exist (RISK-001, OQ-002).
4. Run a focused PDF spike with pass criteria before committing to the export approach (OQ-005, DEC-004).
5. Run a district-sum additivity study on comparable columns before any state-total claim (RISK-008).
6. Proposed: a Python virtual environment created with `py -3.11`, pinned with a lock file once dependencies are approved.
7. Proposed: JSON schema validation of generated outputs and a Playwright-based end-to-end suite. Neither exists yet.
8. Proposed: a secret-scanning step in CI to enforce NFR-013.
