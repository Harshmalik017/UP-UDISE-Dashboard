# Production checklist

**Status: Not started.** No item below is complete. Every checkbox is open. Passing this checklist is a precondition for any production deployment.

Related: [cloudflare-deployment](cloudflare-deployment.md), [docker-deployment](docker-deployment.md), [environment-variables](environment-variables.md), [deployment-architecture](../Architecture/deployment-architecture.md), [security-architecture](../Architecture/security-architecture.md).

## 1. Source integrity (NFR-012, AC-007)

- [ ] SHA-256 of India/states workbook matches `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F` before build.
- [ ] SHA-256 of UP districts workbook matches `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722` before build.
- [ ] Both hashes are re-verified after build and match.

## 2. Data correctness

- [ ] All 75 canonical districts are present; six PARAKH aliases are explicit (DEC-010, AC-004).
- [ ] No UP aggregate row is counted as a district.
- [ ] Missing district observations show no-data, not zero or state values (FR-022).
- [ ] Marker tokens are not coerced to zero (DEC-012).
- [ ] Lalitpur's absent management block is shown as absent, with no generated zero rows (RISK-004).
- [ ] Tab-10 is not exposed as district data (RISK-005).
- [ ] Duplicate header paths are source-resolved; the 98 remaining blocked bindings are documented and withheld from publication (RISK-006 to RISK-008).
- [ ] The 293 original unit flags have source-backed outcomes; unresolved mapping conflicts and denominators remain explicitly blocked (RISK-007; OQ-010 resolved).
- [ ] The 72 verified WB-UP Tab-4–6 count sums are scoped narrowly; general district-sum additivity remains stated as not established (RISK-008).
- [ ] Formula cells in Tab-45a and Tab-45c are reviewed or labelled as cached values only (RISK-013, OQ-008).
- [ ] PGI grades stay categorical; no numeric ranking (RISK-015).
- [ ] PARAKH is labelled assessment year 2024 (RISK-003).

## 3. Product scope

- [ ] Every module in [routing-architecture](../Architecture/routing-architecture.md) is implemented or hidden with an availability summary (DEC-006, FR-021).
- [ ] Comparison is limited to district vs district and district vs UP (DEC-014).
- [ ] Comparison selection limit is decided (OQ-001).
- [ ] Individual school records are never shown (FR-006).

## 4. Map

- [ ] Boundary source, licence and vintage are verified (RISK-001, OQ-002).
- [ ] Map library is chosen by ADR (OQ-004).
- [ ] All 75 districts match, or each exception is reviewed (plan section 7).
- [ ] Unavailable-map state works and the district table is a complete equivalent.

## 5. Exports

- [ ] PDF spike is complete and its pass criteria are approved (OQ-005, RISK-002).
- [ ] One-click PDF downloads with no print dialog (FR-018).
- [ ] PDF meets A4-landscape, pagination, attribution and page-number requirements (NFR-008).
- [ ] CSV is UTF-8 with metadata and status columns and formula-injection mitigation (FR-019).

## 6. Accessibility and quality

- [ ] WCAG 2.2 AA review of required flows (NFR-001).
- [ ] Full keyboard operation and visible focus (NFR-002).
- [ ] Reduced-motion support (NFR-003).
- [ ] No colour-only meaning (NFR-004).
- [ ] Responsive widths defined and verified (NFR-005).
- [ ] Zero TypeScript and lint errors (NFR-006).
- [ ] Reconciliation tolerances defined by unit and precision and passing (NFR-007).

## 7. Performance

- [ ] Payload sizes measured and partition thresholds set (NFR-009).
- [ ] No India workbook data in UP client payloads.

## 8. Legal and attribution

- [ ] Redistribution rights for workbooks and derived data verified (RISK-010, OQ-006).
- [ ] Disclaimer shown exactly: "This dashboard is for demonstration and analysis. It is not an official Government of Uttar Pradesh website. For official records and services, contact the concerned department."
- [ ] Developer attribution and copyright line copied from the brief into the attribution text. Developer-profile URL is taken from the brief, not from memory.
- [ ] Official UDISE+ portal linked.
- [ ] Attribution appears in the methodology page and exports (FR-020).

## 9. Deployment

- [ ] Cloudflare account and project access verified (RISK-012).
- [ ] Workers adapter, Wrangler configuration, runtime compatibility and free-plan bundle limits verified (RISK-012).
- [ ] Build command and Python-pipeline approach recorded in the TRD (see [cloudflare-deployment](cloudflare-deployment.md)).
- [ ] Docker installed and available on PATH (RISK-009).
- [ ] Multi-stage, non-root image builds and runs (NFR-010).
- [ ] No secrets in the repository (NFR-013); [environment-variables](environment-variables.md) reflects reality.

## 10. Honest status (NFR-016)

- [ ] Release notes and README show planned features as planned.
- [ ] No screenshot or command is presented as working unless it has been run.
- [ ] Changelog entries are tied to verified milestones only.
