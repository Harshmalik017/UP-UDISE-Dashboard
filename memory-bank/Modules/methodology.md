# Contextual Data Notes

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Documents how the dashboard reads and transforms the UP workbooks: source definitions, periods, limitations, transformations, disclaimer and attribution. DEC-026 removes the technical Home notes and all definition anchors rather than moving them to another page. Source/year pills remain above Explore indicators; canonical data documentation and export dictionaries retain detailed provenance. The standalone Methodology page remains removed with a legacy redirect to Home. This is a documentation/export contract, not an on-screen section.

## In scope
- Source definitions and reference periods per source family (FR-020).
- Limitations: PARAKH year, CAMS and finance periods, Lalitpur gap, Tab-10 scope (FR-020, FR-023).
- Transformations: header-path binding, marker handling, alias mapping (DEC-010, DEC-011, DEC-012).
- Disclaimer and attribution text (FR-020).
- Source reference: [table-inventory.csv](../Data/table-inventory.csv) and [indicator-registry.csv](../Data/indicator-registry.csv).

## Out of scope
- Methodology for non-UP data (DEC-003).
- Legal advice on licensing (see open items).

## Source tables and indicators
- Describes source tables from both workbooks. Use verified UP observations only; non-UP rows remain provenance-only (DEC-003, DEC-021).
- No indicator is documented here without a verified registry ID.

## Requirements
- FR: FR-020, FR-023, FR-024
- NFR: NFR-012, NFR-013, NFR-016
- DEC: DEC-003, DEC-010, DEC-011, DEC-012, DEC-018

## Related tasks (from TASK_REGISTER.csv)
- DOC-008, DOC-010
- DOC-009 public redistribution approval is a separate future-publication gate (OQ-006). It does not prevent truthful local contextual notes.

## Open questions and risks
- OQ-006: public redistribution permission is unverified.
- RISK-010: licence rights unverified. The disclaimer cannot claim permission until this is resolved.
- OQ-007: meaning of Other or unspecified rows.
- OQ-008: meaning and currency of Tab-45a and Tab-45c formula results.
- RISK-013: formula cells in WB-IN Tab-45a and Tab-45c. Cached values are not proof of correctness.
- OQ-010: exact unit scales for flagged bindings.

## Verification (planned)
- Every limitation cited in the methodology appears in the matching module doc.
- Source hashes are recorded before and after generation (NFR-012, AC-007).

## References
- [PRD](../PRD.md)
- [current status and verification policy](../PRD.md#implementation-status-and-verification)
- [Task register](../../tasks/TASK_REGISTER.csv)
