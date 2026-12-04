# Open questions

This register tracks 12 questions: OQ-001 to OQ-010 from the Phase One contract, plus OQ-011 and OQ-012 from the data documentation pass. OQ-001, OQ-010, OQ-011 and OQ-012 are resolved; OQ-005 has approved execution/pass criteria but an outstanding feasibility result. Other source/licence questions remain unresolved unless explicitly stated below.

**Resolution owner values:** `AI Agent`, `Developer`, `External` (plan §8). Where the question is a product decision, the owner is the Developer (project owner) unless an external party holds the answer.

Related: [RISKS_AND_ISSUES](./RISKS_AND_ISSUES.md), [DECISIONS](./DECISIONS.md), [TRD](./TRD.md).

---

## OQ-001: Multi-district comparison selection limit

- **Question:** What is the maximum number of districts a user may select in one comparison?
- **Why it matters:** The limit affects chart/table layout, export size and performance checks.
- **Blocked task area:** COMP (comparison UX and performance tests), EXPORT (comparison export).
- **Resolution owner:** Developer.
- **Resolution:** On 2026-12-03 the owner approved four selected districts plus optional UP reference, with selections retained on small screens (DEC-021).
- **Status:** Resolved product decision. COMP-002 implementation and tests remain outstanding.

## OQ-002: Boundary source, licence and administrative vintage for district GeoJSON

- **Question:** Which source, licence and administrative vintage should the district boundaries use, and does it match the 75 canonical districts?
- **Why it matters:** The owner-selected NFHS candidate is staged with 75 features. Its upstream source revision and MIT licence are traced, but the NFHS notice prints a conflicting copyright year; file-specific vintage, CRS, topology and the Faizabad/Ayodhya crosswalk still need verification. Names alone are not boundary compatibility.
- **Blocked task area:** MAP (all map tasks), TEST (map join verification).
- **Resolution owner:** External (boundary source and licence), then Developer (vintage approval).
- **Status:** Open.

**Candidate evidence:** [boundary-source.md](./Data/boundary-source.md). Git history locates the upstream geometry and licence in the same 2022 commit; the optimized NFHS derivative's notice conflict and suitability remain open. The owner need not provide another file before evidence review proceeds.

**Engineering update:** [boundary-readiness.json](../data/reports/boundary-readiness.json) records valid geometry/rings and zero positive-area overlaps, with 74 exact joins and the name-only Faizabad/Ayodhya crosswalk. DEC-024 and [approval.json](../data/boundaries/approval.json) enable illustrative local SVG use with both notices and stated limitations. Source CRS, administrative vintage, official equivalence and public rights remain unresolved; local approval is not certification.

## OQ-003: Availability of official LGD and UDISE district codes

- **Question:** Are official LGD or UDISE codes available for the 75 districts, and can they be reconciled with the internal `dist-<slug>` IDs?
- **Why it matters:** No official code is in the verified baseline. Code-based joins cannot be claimed until codes are confirmed (DEC-009).
- **Blocked task area:** DATA (any code-based join), MAP (boundary join by code).
- **Resolution owner:** External (official code source), with AI Agent reconciliation.
- **Status:** Open.

## OQ-004: Map rendering library selection (ADR pending)

- **Question:** Which map rendering library should be used, given the boundary asset, server-side rendering and bundle size?
- **Why it matters:** DEC-024 approves native SVG for the fixed 75-feature illustrative local map. No new map dependency is needed; production payload measurement and original acceptance remain incomplete.
- **Blocked task area:** MAP (renderer and legend implementation), FOUND (dependency setup).
- **Resolution owner:** Developer (ADR).
- **Status:** Native SVG approved for illustrative local use by DEC-024; full runtime payload measurement and original map acceptance remain incomplete. No new map dependency.

## OQ-005: PDF spike approval and pass criteria

- **Question:** Does the owner-approved PDF spike meet the measurable pass criteria in [current status and verification policy](PROJECT_STATUS.md)?
- **Why it matters:** The one-click PDF requirement (FR-018, NFR-008) depends on demonstrated feasibility (DEC-004, RISK-002). The owner approved execution and the plan's pass criteria on 2026-12-03 (DEC-021); approval is not a spike result.
- **Blocked task area:** EXPORT (all PDF tasks), RELEASE (report downloads).
- **Resolution owner:** AI Agent (execute and record measurements); Developer only for a necessary alternative approach.
- **Status:** Partially demonstrated. Direct state/district/four-district downloads, A4 landscape, repeated headers/page numbers and page bounds pass automated checks. See [current status and verification policy](PROJECT_STATUS.md). Full chart fidelity and exhaustive spike acceptance remain open; do not re-ask the already granted execution approval.

## OQ-006: Public redistribution permission for supplied workbooks and boundaries

- **Question:** Is the project allowed to publish the supplied workbooks and any boundary files publicly, and what attribution is required?
- **Why it matters:** Public hosting may need permission or attribution. Accessibility of the file on the internet does not establish a licence (RISK-010, plan §10).
- **Blocked task area:** DEPLOY (public hosting), RELEASE (release notes and attribution).
- **Resolution owner:** External (data owner or rights holder), with Developer confirmation.
- **Status:** Open.

## OQ-007: Semantics of "Other/unspecified" category rows

- **Question:** What do the rows labelled "Other" or "unspecified" in source tables represent, and should they be included in totals?
- **Why it matters:** Including or excluding them changes shares and totals. Without a definition, the UI cannot label them correctly. The plan requires that unknown interpretations create questions, not invented definitions (plan §9).
- **Blocked task area:** ANALYTICS (category breakdowns for the affected modules), DATA (totals and reconciliation).
- **Resolution owner:** External (source publication definitions), with AI Agent extraction of the rows.
- **Status:** Open.

## OQ-008: Meaning and currency of Tab-45a and Tab-45c formula results

- **Question:** What do the formula results in WB-IN Tab-45a (14 formula cells) and Tab-45c (13 formula cells) mean, and in what currency or unit?
- **Why it matters:** Cached formula values are not proof of correctness (RISK-013). WB-IN UP state rows are eligible under DEC-003 only after the formula meaning and binding are verified.
- **Blocked task area:** DATA (provenance record only).
- **Resolution owner:** AI Agent (formula inspection), External if the publication definition is needed.
- **Status:** Open.

The local publisher withholds all 104 Tab-45a/45c bindings. Verified currency titles do not prove formula semantics. The separate 72 Tab-45 proficiency-distribution bindings are also omitted until their scale is certified. Official average-performance percentage evidence for Tabs 41-43 is recorded in [parakh-scale-evidence.json](../data/reports/parakh-scale-evidence.json); it does not close this question.

## OQ-009: Meaning of the Akanshi-1 PGI grade label

- **Question:** What does the label "Akanshi-1" represent in the PGI table? The contract describes a single occurrence, but the workbook shows two.
- **Why it matters:** Two occurrences in different roles (a district grade cell at D15 for Balrampur, 2022-23, and a label in a summary block at C84, rows 79 to 84) could be mistaken for one. The label must not be treated as a district.
- **Blocked task area:** PGI (categorical mapping and labels).
- **Resolution owner:** AI Agent (verify cell roles), Developer (confirm the label's meaning).
- **Status:** Open.

The preview preserves the literal categorical label without an invented numeric rank or statewide grade. All 28 state grade-distribution/year counts reconcile against the 75 district histories where the source provides a numeric count; source blanks remain blank. This verifies cell roles and transcription, not the policy meaning of the grade.

## OQ-010: Exact unit scale for currency and rate bindings flagged for verification

- **Question:** What is the exact unit scale for the currency and rate bindings originally flagged for verification?
- **Why it matters:** Wrong scale or unit misstates values (RISK-007). Tab-37's 42 bindings are typed as percent and verified against the source table title; the original flagged population also included bindings whose correct type was count.
- **Blocked task area:** None for the original unit-scale question; separate source mapping and denominator conflicts remain blocked under DATA-004.2.
- **Resolution:** The source-hash-guarded [unit validation report](../data/reports/indicator-unit-validation.json) audited all 293 original flags: 27 were corrected to counts, 38 percentage units were verified, and 228 currency units were verified against source titles, headers or values. Applicable denominators and percent scales were checked.
- **Status:** Resolved for unit and scale. The 72 Tab-4–6 header/value mapping conflicts, 24 WB-IN/WB-UP aggregate conflicts, and two Tab-40a percentage denominators remain explicitly blocked under DATA-004.2; they are not unverified currency scales.

## OQ-011: Regression verification for the Tab-37 percentage correction

- **Question:** Is the source-driven Tab-37 percentage correction covered by sufficient regression checks to close its A2 task?
- **Why it matters:** A future migration must not reintroduce the previous currency classification or lose the corrected indicator IDs.
- **Blocked task area:** FIN (finance module), DATA (indicator registry).
- **Resolution owner:** AI Agent (verify source-driven tests).
- **Status:** Resolved. All 42 bindings type `percent` and carry the source-title verification status; `pipeline.test_indicator_id_migration` covers the source-driven correction and idempotent rerun. Other units are tracked under OQ-010.

## OQ-012: Tab-40a period label

- **Question:** Which period does Tab-40a cover? Its sheet title says 2022-23, while the registry period range previously read 2014-15 to 2022-23.
- **Why it matters:** A wrong period would misplace the series in history views.
- **Blocked task area:** DATA (historical data), FIN (finance module).
- **Resolution owner:** AI Agent (verify against the sheet), External (if the header is ambiguous).
- **Resolution:** Read-only inspection confirmed the title and year-bearing table headers identify 2022-23. The source note's 2020-21 to 2022-23 publication range is not the table's observation period. The registry, inventory and coverage matrix now record 2022-23; coverage is single-period, with Budget Estimate retained in the relevant header paths.
- **Status:** Resolved on 2026-12-04. Unit-scale checks are complete; the two Tab-40a percentage denominators remain unresolved under DATA-004.2.
