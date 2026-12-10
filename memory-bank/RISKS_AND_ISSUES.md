# Risks and issues

This register lists the 15 contract risks (RISK-001 to RISK-015), then the issues found during Phase One verification that have no contract ID.

**Rating note.** Impact and likelihood ratings are the documentation author's assessment, not measured values. They are given so that owners can prioritise. Evidence for each risk is cited from verified catalogue or workbook facts.

**Owner values:** `AI Agent`, `Developer`, `External` (plan §8).

**Task area** names the affected part of the task register (see plan §8 task prefixes).

Related: [OPEN_QUESTIONS](./OPEN_QUESTIONS.md), [DECISIONS](./DECISIONS.md), [INDICATOR_INVENTORY](./Data/INDICATOR_INVENTORY.md), [DATA_COVERAGE_MATRIX](./Data/DATA_COVERAGE_MATRIX.md).

---

## RISK-001: District boundary candidate not yet fully verified

- **Description:** DEC-024 approves the unchanged NFHS candidate for illustrative local use with both notices, unknown administrative vintage/original CRS and the name-only Faizabad/Ayodhya crosswalk explicitly disclosed. This is not official-boundary certification or permission for public deployment.
- **Evidence:** [boundary-source.md](./Data/boundary-source.md) and [boundary-readiness.json](../data/reports/boundary-readiness.json) record 75 valid geometries, 79 structurally valid rings, zero positive-area overlaps, 74 exact joins plus one proposed name-only crosswalk, and the unresolved 2022 upstream/2021 derivative notice discrepancy. CRS provenance and administrative vintage are not certified.
- **Impact:** High for official-boundary/public-release acceptance; the illustrative local map is enabled.
- **Likelihood:** High (the gap is present now).
- **Mitigation:** Retain hash-bound diagnostics, 75 unique joins and approval gates. DEC-027 removes map-card explanatory text; canonical boundary documentation and approval records retain the limitations, with unchanged public licence notices linked in the footer. Preserve unresolved CRS/vintage/public-rights gates and owner manual acceptance; do not mark original map tasks Done based on local approval.
- **Owner:** AI Agent (evidence gathering and validation); External only for an unresolved permission.
- **Task area:** MAP.

## RISK-002: One-click PDF prototype demonstrated; broader fidelity acceptance incomplete

- **Description:** The lazy browser-side `@react-pdf/renderer` prototype downloads actual state, district and four-district comparison reports. Full chart-image fidelity and exhaustive content/overlap verification remain incomplete.
- **Evidence:** [current status and verification policy](PROJECT_STATUS.md) records real download size/time/pages, A4 dimensions, repeated headers/page numbers and page-bound text checks. Reports currently use source tables, not chart screenshots.
- **Impact:** High (FR-018 and NFR-008 depend on it).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Retain OQ-005 and complete remaining spike criteria before full export acceptance. Failures are visibly logged/announced; CSV remains independent. A print-dialog fallback is excluded.
- **Owner:** Developer.
- **Task area:** EXPORT.

## RISK-003: PARAKH assessment year 2024 differs from 2025-26 core period

- **Description:** The PARAKH (Rashtriya Sarvekshan) tables describe assessment year 2024. The core UDISE+ tables describe 2025-26. Mixing them in one view creates a false comparison.
- **Evidence:** The registry has 486 PARAKH bindings with reference period "Assessment 2024 (not 2025-26; 2026 technical report is a publication date)". The inventory has 13 PARAKH tables (WB-IN 8, WB-UP 5).
- **Impact:** High (FR-013, FR-023).
- **Likelihood:** High (the difference is inherent to the source).
- **Mitigation:** Each PARAKH indicator keeps its own period label. No silent relabelling (DEC-018). Cross-period comparison is blocked.
- **Owner:** AI Agent.
- **Task area:** PARAKH, FILTER.

## RISK-004: Lalitpur Tab-15 lacks "Other schools" block

- **Description:** Lalitpur's Tab-15 has fewer rows than the comparable Agra table and no "Other schools" management block. A district-level value for that block is therefore not present.
- **Evidence:** Tab-15 has 50 rows for Lalitpur against 60 for Agra. The "Other schools" block is absent (direct inspection).
- **Impact:** Medium (affects one district's management breakdown).
- **Likelihood:** High (present in the source).
- **Mitigation:** Do not generate zero rows. Show the Lalitpur value as no data with an omission note (FR-022, DEC-012).
- **Owner:** AI Agent.
- **Task area:** DIST, SCHOOL.

## RISK-005: Tab-10 district-titled sheet contains India/state/UT rows

- **Description:** Tab-10 is titled as a district table but its body contains India, state and UT rows. Treating it as district data would be wrong.
- **Evidence:** Coverage record: `No: body is India/state/UT rows`. The geographic grain is "India/state/UT rows (not district data)" with 27 such rows.
- **Impact:** High (a false district series would appear if used).
- **Likelihood:** High (present in the source).
- **Mitigation:** Tab-10 is excluded from district support. Its UP row is only a candidate UP-level reference and must pass binding, period, unit and semantic verification before use.
- **Owner:** AI Agent.
- **Task area:** DATA, DIST, COMP.

## RISK-006: Duplicate header paths require explicit source context

- **Description:** Duplicate paths previously affected 96 source bindings. The current registry resolves all of them using explicit subheader and adjacent-year context.
- **Evidence:** The [indicator registry](./Data/indicator-registry.csv) has 3,847 unique binding keys and no unresolved duplicate-header statuses. The source-guarded parser adds row-3 categories for Tab-46/47 and year/estimate headers for Tab-39/40.
- **Impact:** Medium if a future change loses this context and collapses distinct measures.
- **Likelihood:** Low (assessed; current regression tests exercise both layouts).
- **Mitigation:** Keep the source-backed header extraction and unique-path validation; block any repeated path that lacks explicit source context (plan §10).
- **Owner:** Developer.
- **Task area:** DATA.

## RISK-007: Unit scale and source mapping errors can misstate data

- **Description:** A wrong unit, scale or source binding can misstate values. The audit verified outcomes for all 293 original unit flags, but 72 Tab-4–6 percentage mappings have a header/value conflict and two Tab-40a percentage denominators remain unresolved.
- **Evidence:** The [unit validation report](../data/reports/indicator-unit-validation.json) records 27 corrected count bindings, 38 verified percentages, 228 verified currency bindings, 72 header/value mismatches, 24 WB-IN/WB-UP aggregate conflicts and two unresolved denominators. No original "verify" unit flag remains.
- **Impact:** High (a wrong scale misstates values).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Keep the 72 conflicting mappings, 24 aggregate mismatches and two unresolved denominators blocked; publish only source-verified bindings. Keep source and display precision separate. OQ-010 is resolved for the original unit-scale question.
- **Owner:** AI Agent.
- **Task area:** DATA, FIN.

## RISK-008: District-sum additivity is verified only for a narrow subset

- **Description:** The earlier audit verified 72 Tab-4–6 WB-UP digital-infrastructure count columns; the dashboard publisher additionally verifies ten Tab-1 count bindings. No general additivity claim is established for other tables or units.
- **Evidence:** [Publication evidence](../data/reports/dashboard-publication.json) records ten exact Tab-1 additive checks and 28 categorical PGI distribution checks. The earlier 72-column result remains in the unit audit. Separately, 24 WB-IN UP values differ from WB-UP and remain blocked.
- **Impact:** High (affects any UP-from-district aggregation or reconciliation claim).
- **Likelihood:** High (the gap is present now).
- **Mitigation:** Do not generalize the 72-column result. Extend reconciliation only to columns with a verified additive basis and stated tolerance per unit and precision (NFR-007); retain conflicting WB-IN aggregates as blocked.
- **Owner:** AI Agent.
- **Task area:** DATA, TEST.

## RISK-009: Docker unavailable in the current environment

- **Description:** Docker is not available on PATH, so the container image cannot be built or tested here.
- **Evidence:** Environment check: Docker is not on PATH.
- **Impact:** Medium (NFR-010 cannot be verified now).
- **Likelihood:** High (present now).
- **Mitigation:** Document Docker commands as planned. Verify in an environment with Docker.
- **Owner:** Developer.
- **Task area:** DEPLOY.

## RISK-010: Source redistribution and licence rights not verified

- **Description:** The rights to publish the supplied workbooks and any boundary files publicly are not verified.
- **Evidence:** No licence or permission document is in the project.
- **Impact:** High (public hosting may need permission or attribution).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Record a rights check (OQ-006). Do not infer a licence from public accessibility. Attribution text comes from the supplied brief.
- **Owner:** External.
- **Task area:** RELEASE, DEPLOY.

## RISK-011: Root `python` alias fails on Windows

- **Description:** The `python` command resolves to a Windows Store alias and fails.
- **Evidence:** Verified in this environment. The working launcher is `py -3.11` (3.11.9, openpyxl 3.1.5).
- **Impact:** Low to medium (copy-pasted pipeline commands would fail).
- **Likelihood:** High (present now).
- **Mitigation:** Document `py -3.11` now. Add a portable venv-based setup later (plan §10).
- **Owner:** Developer.
- **Task area:** DATA, FOUND.

## RISK-012: Hosting account/access not verified

- **Description:** Access to the Vercel account and its environment is not verified. Production deployment cannot be claimed.
- **Evidence:** No hosting access has been confirmed in the project record.
- **Impact:** Medium (deployment tasks cannot be verified).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Record external access and smoke-test tasks. Never store credentials in documents or the repository (NFR-013).
- **Owner:** External.
- **Task area:** DEPLOY.

## RISK-013: Formula cells in Tab-45a and Tab-45c

- **Description:** The formula cells in WB-IN Tab-45a and Tab-45c have cached values. A cached value is not proof that the formula is correct.
- **Evidence:** 27 formula cells in WB-IN: Tab-45a 14, Tab-45c 13. None in WB-UP. No error cells.
- **Impact:** Medium (the WB-IN UP state observations are eligible in principle, but these formula values are not publishable until resolved).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Do not use these values in the UI until their meaning is resolved. WB-IN UP rows are eligible under DEC-003 only after source-backed verification; OQ-008 remains open.
- **Owner:** AI Agent.
- **Task area:** DATA.

## RISK-014: Mixed source families and reference periods risk false comparisons

- **Description:** Source families have different periods (2025-26; assessment 2024; survey 2025; finance 2014-15 to 2022-23; percentage series 2005-06 to 2025-26; PGI grades 2022-23 to 2025-26). Mixing them produces false comparisons.
- **Evidence:** Seven distinct `reference_period` values in the registry; the live period-validation report reconciles every binding to the inventory and coverage matrix (see [DATA_DICTIONARY](./DATA_DICTIONARY.md)).
- **Impact:** High (misleading analysis).
- **Likelihood:** High (inherent to the sources).
- **Mitigation:** Source-aware period selection (DEC-018). Comparison blocks incompatible units and periods (DEC-014).
- **Owner:** AI Agent.
- **Task area:** FILTER, COMP, ANALYTICS.

## RISK-015: PGI grades are categorical; numeric ranking would misrepresent them

- **Description:** PGI grades are category labels. Ranking them numerically would invent an order that the data does not support.
- **Evidence:** 4 categorical bindings in WB-UP Tab-35 (`IND-T35-PGI-BY-YEAR-2022-23` through `2025-26`), with 75 grade cells and no numeric cells.
- **Impact:** Medium (misleading charts or rankings).
- **Likelihood:** Medium (assessed).
- **Mitigation:** Show grades as categorical strings. No arbitrary numeric ranking. Comparison excludes PGI ranking (FR-012, DEC-014).
- **Owner:** AI Agent.
- **Task area:** PGI, COMP.

---

## Issues without a contract ID

These were found during verification. They have no contract ID, so none has been invented. They are listed here for transparency and need an owner decision.

### ISSUE-A: Alias table has duplicate `district_id` values

- **Description:** 81 alias rows share 75 unique `district_id` values. Six alias rows reuse their canonical district's ID.
- **Evidence:** [district-aliases.csv](./Data/district-aliases.csv).
- **Impact:** Medium (a naive join on `district_id` would double-count).
- **Mitigation:** Use the composite key `district_id` + `source_label`. Document it in the data dictionary (done).
- **Owner:** AI Agent. **Task area:** DATA.

### ISSUE-B: Tab-37 percentage-series typing correction

- **Description:** All 42 Tab-37 bindings were previously typed `currency`, although the source identifies a government education expenditure percentage series.
- **Evidence:** The current registry types these 42 bindings as `percent`; ChangeLog Entry 7 records the source-title check and ID migration.
- **Impact:** High if the obsolete classification were retained.
- **Mitigation:** Source-driven regression coverage and idempotent migration checks pass; DATA-004.1 is Done. Other unit outcomes and explicit binding blocks are recorded under DATA-004.2.
- **Owner:** AI Agent. **Task area:** DATA, FIN.

### ISSUE-C: WB-IN Tab-35 PGI-titled sheet with state-level count bindings

- **Description:** The WB-IN Tab-35 sheet is titled as a PGI sheet, has a "State/UT list" grain, and carries 28 `count` bindings with 481 numeric cells. The project contract does not describe this.
- **Evidence:** Registry rows for WB-IN Tab-35 (28 count bindings); inventory row for WB-IN Tab-35.
- **Impact:** Medium (state-level candidate data must not be mistaken for district data).
- **Mitigation:** Keep it inventoried and do not map it to districts. Its UP row is a state-level candidate only; binding, period, unit and semantics must be verified before UI use (DEC-003).
- **Owner:** AI Agent. **Task area:** DATA.

### ISSUE-D: Tab-35 summary block not described by the contract

- **Description:** WB-UP Tab-35 contains a summary block at rows 79 to 84. The label "Akanshi-1" appears there (C84). The contract describes a "single occurrence" of Akanshi-1, but it also appears as a district grade cell (D15, Balrampur, 2022-23).
- **Evidence:** Direct inspection of the workbook (see [OPEN_QUESTIONS](./OPEN_QUESTIONS.md), OQ-009).
- **Impact:** Low to medium (affects PGI label handling).
- **Mitigation:** Record the nuance in OQ-009. Do not treat the summary label as a district.
- **Owner:** AI Agent. **Task area:** PGI.

### ISSUE-E: Sheet title mismatches in the workbook index

- **Description:** Four WB-IN sheets have a title that does not match their index entry: Tab-10a, Tab-37, Tab-40a, Tab-44.
- **Evidence:** [table-inventory.csv](./Data/table-inventory.csv), `title_matches_index = No`.
- **Impact:** Low (classification relies on sheet content, not title).
- **Mitigation:** Classify by content and record the mismatch. Title disagreement does not exclude an otherwise eligible UP state row, but that row requires binding-level verification before UI use (DEC-003).
- **Owner:** AI Agent. **Task area:** DATA.

### ISSUE-F: Tab-4–6 source binding and aggregate conflicts

- **Description:** In 72 Tab-4–6 proportion bindings, the numeric values match a different facility's available-count column than the source header identifies. In addition, 24 WB-IN UP aggregate values differ from the WB-UP UP aggregate for digital-projector/internet availability pairs.
- **Evidence:** The source-hash-guarded [unit validation report](../data/reports/indicator-unit-validation.json) records both mismatch sets and verifies that the WB-UP district sums match the WB-UP aggregate for 72 digital-infrastructure count columns.
- **Impact:** High (incorrectly relabelled values or substituted aggregates would be misleading).
- **Mitigation:** Keep all affected bindings blocked. Do not infer the intended header from matching values or replace WB-IN values with WB-UP values; resolve with authoritative source evidence.
- **Owner:** AI Agent. **Task area:** DATA.
