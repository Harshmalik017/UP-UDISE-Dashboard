# Security architecture

**Status: Partially implemented locally.** Supabase authentication is implemented;
real-project sign-in, hosting, manual review and broader security acceptance
remain open.

Related: [system-architecture](system-architecture.md), [export-architecture](export-architecture.md), [deployment-architecture](deployment-architecture.md), [../Deployment/environment-variables.md](../Deployment/environment-variables.md).

## Trust boundary

Dashboard routes are checked against Supabase Auth on the server. Session
cookies are HTTP-only, same-site and secure in production; authenticated
responses are private and non-cacheable. The login page and framework assets
are public. All authenticated users have equal access; the Supabase project's
sign-up policy determines who can obtain an account. No application database
or privileged Supabase key is used.

The source-derived data remains committed to the repository; route
authentication is not repository access control. Data integrity, privacy,
licence compliance and browser input handling remain independent risks.

## Secrets

- No credentials, tokens or keys may be committed to the repository (NFR-013).
- Hosting account access is unverified (RISK-012). Account details must never appear in docs or the repository.
- Runtime configuration is recorded in [environment-variables](../Deployment/environment-variables.md) by name only, never by value.

## Source integrity

- Both workbooks are read-only inputs (NFR-012).
- Verified SHA-256 values:
  - India/states: `7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F`
  - UP districts: `BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722`
- The build must compare both hashes before and after running. A mismatch stops the build (AC-007).

## Privacy

- Individual school records are never exposed. School profile is aggregate statistics only (FR-006).
- Aggregate cells that could identify a single school (for example a one-school management block) are a disclosure risk. The rule for suppressing such cells is not yet defined; it must be decided in the TRD before the school profile module is built.

## Licence and redistribution

- Source provenance and public redistribution rights are not independently verified (RISK-010, OQ-006).
- Public hosting of the workbooks, derived JSON or boundary files may need permission or attribution.
- A licence is not inferred from public accessibility of the source (plan section 10).

## Input handling

- URL parameters (district, module, period, management, comparison) are validated against an allowlist derived from the registry (FR-016). Unknown values show visible feedback.
- Rendering uses React escaping. No HTML from source workbook cells is injected as raw HTML. Source notes are plain text.
- Export file names are generated from a sanitised allowlist of characters, with non-ASCII source text tested (see [export-architecture](export-architecture.md)).
- CSV output neutralises spreadsheet formula triggers (FR-019).

## Dependencies

- Dependencies and their locked versions are recorded in the npm manifest and lockfile.
- The PDF library is loaded lazily and must be checked for licence and maintenance status during the spike (OQ-005).
- The map library is not selected (OQ-004); its licence is checked with the ADR.

## Attribution and disclaimer

- Disclaimer and attribution appear in the methodology page and footer (FR-020). The exact wording is recorded in [production-checklist](../Deployment/production-checklist.md).

## Not defined yet

- Vulnerability reporting contact and process. No security contact has been verified.
- Content Security Policy headers. They must be defined with the deployment target.
- Rate limiting and abuse controls for sign-in require Supabase and hosting review.
