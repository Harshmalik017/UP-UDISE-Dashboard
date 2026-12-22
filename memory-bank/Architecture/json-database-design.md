# JSON database design

**Status: Partly implemented.** The observation schema and table-level coverage index exist, but no complete analytical observation payload has been produced. The "database" is a set of static JSON files generated at build time (DEC-008). There is no database server, ORM or live ingestion.

Related: [data-architecture](data-architecture.md) (observation contract), [system-architecture](system-architecture.md), [TRD](../TRD.md).

## Design rules

1. Registry and source metadata are separate from observations.
2. Uniqueness is enforced at the full observation grain (indicator, geography, source period, estimate status and dimension set). Indicator or geography alone is not a key.
3. Indicator support metadata describes **valid dimension combinations**. It must not be a list of independent filters, because that implies Cartesian products that do not exist in the source.
4. Raw source values are stored unchanged. Display precision is derived at render time.
5. Only UP observations are shipped to the client. For WB-IN, this means only a verified UP state row may be included; other India/state/UT rows are excluded. WB-IN rows are never district observations (DEC-003).
6. Duplicate UP observations across workbooks are not silently resolved. A precedence rule may be recorded only after matching definitions; discrepancies become issues (plan section 7).

## Observation record (schema defined; full extraction still planned)

The canonical [Draft-07 schema](../../data/schemas/observation.schema.json) defines the contract below. The source-backed [schema validator](../../pipeline/validate_observation_schema.py) checks 100 staged observations per registry value type; these test samples are not emitted as application data.

```json
{
  "indicator_id": "<from indicator-registry.csv>",
  "geography": { "type": "state | district", "id": "up | dist-<slug>" },
  "source_period": "<source-aware label>",
  "estimate_status": "<source qualifier or null>",
  "dimensions": { "<name>": "<valid member for this indicator>" },
  "value": "<number | string | null>",
  "value_status": "<observed | unresolved_marker | categorical_grade>",
  "unit": "<registry unit>",
  "unit_status": "<registry unit verification status>",
  "provenance": { "binding_key": "<registry binding_key>", "workbook_code": "<WB-UP | WB-IN>", "sheet": "<Tab-n>", "cell": "<A1 ref>" }
}
```

- `observed` requires a numeric value. `categorical_grade` requires a string, and PGI grades stay strings (RISK-015). `unresolved_marker` carries the raw marker string or `null` for a blank; it does not infer a more specific missingness meaning.
- More specific statuses such as `not_reported`, `suppressed` and `not_applicable` remain disallowed until source evidence supports them. Source qualifiers are carried in `estimate_status` only when explicitly present.

## Files and partitioning

| Element | Status |
|---|---|
| Registry JSON (from `indicator-registry.csv`) | Planned |
| Geography index (75 canonical districts plus state, from `district-aliases.csv`) | Planned |
| Coverage index (from `coverage-matrix.csv`) | Implemented as [coverage-support.json](../../data/generated/coverage-support.json) by [build_coverage_support.py](../../pipeline/build_coverage_support.py); table-level metadata only |
| Observation partitions | Partly implemented: verified Tab-1 school-profile 2025-26 state/district pair; all other domain-period partitions remain planned |

Partitioning is by domain, grain and period as appropriate (plan section 7). **No partition threshold is set.** The threshold is decided after Phase Two output sizes are measured (NFR-009). Until then:

- Do not claim any JSON size as measured. The only measured sizes are the source workbooks (1,192,717 and 1,375,269 bytes); they are not a proxy for JSON payload size.
- Do not bundle the India workbook data into UP client payloads.
- Keep each client island's payload limited to its page scope.

The generated coverage index preserves state-row presence as a candidate requiring binding verification, mirrors district support at source grain, records single- versus multi-period history, and carries the exact family/period/grain tuple. The coverage matrix does not certify indicator dimension combinations or binding-level UI eligibility; unlisted combinations must be rejected.

## Versioning and integrity

- Each generated file records the SHA-256 of both source workbooks it was built from (NFR-012). Format for the record is to be fixed in the TRD.
- A build fails if either workbook hash differs from the verified values in [security-architecture](security-architecture.md).

## Open design questions

- Source evidence rules for any future, more specific missing-value statuses (linked to RISK-006 and RISK-007).
- Dimension-combination metadata format for each indicator (blocks FR-016 validation).
- Duplicate-observation precedence rule across workbooks (no ID assigned; record as an issue when the build runs).
- Official-code join field, only if OQ-003 resolves.
