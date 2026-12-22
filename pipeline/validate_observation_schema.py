"""Validate the observation contract against source-backed staged samples."""

import csv
import hashlib
import json
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

if __package__:
    from .source_integrity import (
        ROOT,
        SOURCE_HASHES,
        SourceIntegrityError,
        run_with_source_integrity,
    )
    from .source_loader import SourceLoadError
else:
    from source_integrity import (
        ROOT,
        SOURCE_HASHES,
        SourceIntegrityError,
        run_with_source_integrity,
    )
    from source_loader import SourceLoadError

REGISTRY = ROOT / "memory-bank" / "Data" / "indicator-registry.csv"
DISTRICT_REGISTRY = ROOT / "src" / "data" / "generated" / "district-registry.json"
STAGES = (
    ROOT / "data" / "staging" / "udise-core-tables.json",
    ROOT / "data" / "staging" / "supplementary-table-records.json",
)
SCHEMA = ROOT / "data" / "schemas" / "observation.schema.json"
AJV_VALIDATOR = ROOT / "pipeline" / "validate_observation_schema.mjs"
OUTPUT = ROOT / "data" / "reports" / "observation-schema-validation.json"
VALUE_TYPES = ("count", "percent", "ratio/index", "currency", "categorical")
SAMPLE_SIZE = 100
MARKERS = {"-", "NA", "na", "Not available", "*"}


class ObservationSchemaError(RuntimeError):
    pass


def _column_index(column):
    index = 0
    for character in column:
        if character < "A" or character > "Z":
            raise SourceLoadError(f"Invalid source column letter {column!r}.")
        index = index * 26 + ord(character) - ord("A") + 1
    return index - 1


def _read_registry():
    with REGISTRY.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    if not rows:
        raise SourceLoadError("Indicator registry is empty.")
    bindings = defaultdict(list)
    for row in rows:
        key = (row["workbook_code"], row["sheet"])
        if not row.get("indicator_id") or not row.get("column"):
            raise SourceLoadError(f"Invalid registry binding: {row.get('binding_key')!r}.")
        bindings[key].append(row)
    return bindings


def _load_stages():
    expected_hashes = {path.name: digest for path, digest in SOURCE_HASHES.items()}
    tables = {}
    for path in STAGES:
        payload = json.loads(path.read_text(encoding="utf-8"))
        if payload.get("status") != "passed" or payload.get("source_hashes") != expected_hashes:
            raise SourceLoadError(f"{path.name} is missing or has stale source provenance.")
        for table in payload.get("tables", []):
            key = (table.get("workbook_code"), table.get("sheet"))
            if not all(key) or key in tables:
                raise SourceLoadError(f"Missing or duplicate staged table key: {key!r}.")
            tables[key] = table
    return tables


def _district_ids():
    payload = json.loads(DISTRICT_REGISTRY.read_text(encoding="utf-8"))
    wb_up = next(path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_"))
    source = payload.get("source", {})
    if (
        source.get("file") != wb_up.name
        or source.get("sha256") != SOURCE_HASHES[wb_up]
        or source.get("sheet") != "Tab-1"
    ):
        raise SourceLoadError("District registry does not match the verified WB-UP source.")
    districts = payload.get("districts")
    if not isinstance(districts, list) or len(districts) != 75:
        raise SourceLoadError("Verified district registry must contain 75 districts.")
    return {row["canonical_label"]: row["district_id"] for row in districts}


def _dimension_values(table, row, measure_columns):
    headers = table.get("header_paths", {})
    geography_column = table.get("geography_column")
    dimensions = {}
    for column, header_path in headers.items():
        if column == geography_column or column in measure_columns:
            continue
        value_index = _column_index(column)
        if value_index >= len(row["cells"]):
            continue
        value = row["cells"][value_index].get("value")
        if not isinstance(value, str) or not value.strip() or value in MARKERS:
            continue
        parts = [part.strip() for part in header_path if isinstance(part, str) and part.strip()]
        key = " > ".join(parts) or f"column_{column}"
        if key in dimensions:
            key = f"{key} [{column}]"
        dimensions[key] = value
    return dimensions


def build_source_samples():
    bindings_by_table = _read_registry()
    tables = _load_stages()
    district_ids = _district_ids()
    samples = {value_type: [] for value_type in VALUE_TYPES}

    for key, bindings in bindings_by_table.items():
        table = tables.get(key)
        if table is None:
            raise SourceLoadError(f"Registry table {key!r} is absent from raw staging.")
        if not table.get("geography_column"):
            continue
        measure_columns = {binding["column"] for binding in bindings}
        geography_index = _column_index(table["geography_column"])
        workbook_code, sheet = key

        for row in table.get("rows", []):
            cells = row.get("cells", [])
            if geography_index >= len(cells):
                raise SourceLoadError(f"{key!r}: staged row is narrower than its geography column.")
            geography_label = cells[geography_index].get("value")
            if geography_label == "Uttar Pradesh":
                geography = {"type": "state", "id": "up"}
            elif workbook_code == "WB-UP" and geography_label in district_ids:
                geography = {"type": "district", "id": district_ids[geography_label]}
            else:
                continue

            dimensions = None
            for binding in bindings:
                value_type = binding["value_type"]
                if value_type not in samples or len(samples[value_type]) >= SAMPLE_SIZE:
                    continue
                value_index = _column_index(binding["column"])
                if value_index >= len(cells):
                    raise SourceLoadError(
                        f"{binding['binding_key']}: staged row is narrower than its measure column."
                    )
                value = cells[value_index].get("value")

                if value_type == "categorical":
                    if not isinstance(value, str) or not value.strip() or value in MARKERS:
                        continue
                    value_status = "categorical_grade"
                else:
                    if isinstance(value, bool) or not isinstance(value, (int, float)):
                        continue
                    value_status = "observed"

                if dimensions is None:
                    dimensions = _dimension_values(table, row, measure_columns)
                source_row = row.get("source_row")
                if not isinstance(source_row, int) or source_row < 1:
                    raise SourceLoadError(f"{key!r}: invalid staged source row {source_row!r}.")
                samples[value_type].append({
                    "indicator_id": binding["indicator_id"],
                    "geography": geography,
                    "source_period": binding["reference_period"],
                    "estimate_status": None,
                    "dimensions": dimensions,
                    "value": value,
                    "value_status": value_status,
                    "unit": binding["unit"],
                    "unit_status": binding["unit_status"],
                    "provenance": {
                        "binding_key": binding["binding_key"],
                        "workbook_code": workbook_code,
                        "sheet": sheet,
                        "cell": f"{binding['column']}{source_row}",
                    },
                })

        if all(len(samples[value_type]) >= SAMPLE_SIZE for value_type in VALUE_TYPES):
            break

    insufficient = {
        value_type: len(records)
        for value_type, records in samples.items()
        if len(records) < SAMPLE_SIZE
    }
    if insufficient:
        raise SourceLoadError(
            f"Source staging has fewer than {SAMPLE_SIZE} samples for value types: {insufficient}."
        )
    return samples


def validate_samples(samples):
    flattened = [record for value_type in VALUE_TYPES for record in samples[value_type]]
    result = subprocess.run(
        ["node", str(AJV_VALIDATOR)],
        input=json.dumps(flattened, ensure_ascii=False),
        text=True,
        capture_output=True,
        check=False,
    )
    if result.returncode:
        raise ObservationSchemaError(
            f"Ajv rejected source-backed observations: {result.stderr.strip()}"
        )
    try:
        summary = json.loads(result.stdout)
    except json.JSONDecodeError as error:
        raise ObservationSchemaError("Ajv returned invalid validation output.") from error
    if summary != {"valid": True, "validated": len(flattened)}:
        raise ObservationSchemaError(f"Unexpected Ajv validation summary: {summary!r}.")
    return summary


def build_report():
    def validate():
        samples = build_source_samples()
        summary = validate_samples(samples)
        return {
            "status": "passed",
            "schema_sha256": hashlib.sha256(SCHEMA.read_bytes()).hexdigest().upper(),
            "source_hashes": {path.name: digest for path, digest in SOURCE_HASHES.items()},
            "validated_observations": summary["validated"],
            "samples_per_value_type": {
                value_type: len(samples[value_type]) for value_type in VALUE_TYPES
            },
            "pgi_grade_values_are_strings": all(
                isinstance(sample["value"], str)
                for sample in samples["categorical"]
            ),
        }

    return run_with_source_integrity(SOURCE_HASHES, validate)


def main():
    try:
        report = build_report()
    except (
        SourceIntegrityError,
        SourceLoadError,
        ObservationSchemaError,
        OSError,
        csv.Error,
        json.JSONDecodeError,
        subprocess.SubprocessError,
    ) as error:
        print(f"Observation schema validation failed; no report was written: {error}", file=sys.stderr)
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(
        f"Observation schema passed for {report['validated_observations']} source-backed samples "
        f"({SAMPLE_SIZE} per value type)."
    )
    print(f"Validation report: {OUTPUT.relative_to(ROOT)}")
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
