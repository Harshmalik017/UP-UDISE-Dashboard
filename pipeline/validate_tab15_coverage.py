"""Verify the absent Lalitpur Tab-15 management block without creating observations."""

import json
import sys
from pathlib import Path

if __package__:
    from .source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceLoadError
else:
    from source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceLoadError

CORE_STAGE = ROOT / "data" / "staging" / "udise-core-tables.json"
DISTRICT_REGISTRY = ROOT / "src" / "data" / "generated" / "district-registry.json"
OUTPUT = ROOT / "data" / "reports" / "tab15-lalitpur-coverage-validation.json"
EXPECTED_DISTRICTS = 75


def _column_index(header_paths, label, table_id):
    columns = [
        column
        for column, parts in header_paths.items()
        if any(part.strip().casefold() == label.casefold() for part in parts)
    ]
    if len(columns) != 1:
        raise SourceLoadError(
            f"{table_id}: expected one {label!r} header path, found {columns}"
        )
    return list(header_paths).index(columns[0])


def _build_report(core_data, registry):
    expected_hashes = {path.name: digest for path, digest in SOURCE_HASHES.items()}
    if core_data.get("status") != "passed" or core_data.get("source_hashes") != expected_hashes:
        raise SourceLoadError("Core-table staging is missing or has stale source provenance.")

    registry_source = registry.get("source", {})
    wb_up = next(path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_"))
    if registry_source.get("file") != wb_up.name or registry_source.get("sha256") != SOURCE_HASHES[wb_up]:
        raise SourceLoadError("District registry does not match the verified WB-UP workbook.")
    districts = registry.get("districts")
    if (
        registry.get("district_count") != EXPECTED_DISTRICTS
        or not isinstance(districts, list)
        or len(districts) != EXPECTED_DISTRICTS
    ):
        raise SourceLoadError("Canonical district registry must contain exactly 75 districts.")
    district_ids = {row["canonical_label"]: row["district_id"] for row in districts}
    if len(district_ids) != EXPECTED_DISTRICTS:
        raise SourceLoadError("Canonical district labels are not unique.")
    for label in ("Agra", "Lalitpur"):
        if label not in district_ids:
            raise SourceLoadError(f"{label} is absent from the canonical district registry.")

    matches = [
        table for table in core_data.get("tables", [])
        if table.get("table_inventory_id") == "WB-UP-T15"
    ]
    if len(matches) != 1:
        raise SourceLoadError(f"Expected exactly one WB-UP-T15 stage, found {len(matches)}.")
    table = matches[0]
    header_paths = table.get("header_paths", {})
    management_index = _column_index(header_paths, "Management", "WB-UP-T15")
    district_index = _column_index(header_paths, "District", "WB-UP-T15")
    if table.get("geography_column") != list(header_paths)[district_index]:
        raise SourceLoadError("WB-UP-T15 geography column does not match its District header.")

    rows = table.get("rows", [])
    if table.get("parsed_body", {}).get("row_count") != len(rows):
        raise SourceLoadError("WB-UP-T15 parsed row count does not match its raw rows.")
    district_rows = {"Agra": [], "Lalitpur": []}
    for row in rows:
        cells = row["cells"]
        if district_index >= len(cells) or management_index >= len(cells):
            raise SourceLoadError("WB-UP-T15 row is narrower than its registered dimensions.")
        district = cells[district_index]["value"]
        if district in district_rows:
            district_rows[district].append(cells[management_index]["value"])

    expected_rows = {"Agra": 60, "Lalitpur": 50}
    for label, count in expected_rows.items():
        if len(district_rows[label]) != count:
            raise SourceLoadError(
                f"WB-UP-T15 expected {count} source rows for {label}, found {len(district_rows[label])}."
            )
    agra_other_rows = district_rows["Agra"].count("Other schools")
    lalitpur_other_rows = district_rows["Lalitpur"].count("Other schools")
    if agra_other_rows != 10 or lalitpur_other_rows != 0:
        raise SourceLoadError(
            "WB-UP-T15 Other schools check failed: "
            f"Agra rows={agra_other_rows}, Lalitpur rows={lalitpur_other_rows}."
        )

    return {
        "status": "passed",
        "source_hashes": expected_hashes,
        "table_inventory_id": "WB-UP-T15",
        "district_row_counts": expected_rows,
        "coverage_exceptions": [
            {
                "district_id": district_ids["Lalitpur"],
                "district_label": "Lalitpur",
                "management": "Other schools",
                "coverage_status": "unsupported_source_absent",
                "source_row_count": lalitpur_other_rows,
                "generated_observation_count": 0,
            }
        ],
    }


def build_report():
    core_data = json.loads(CORE_STAGE.read_text(encoding="utf-8"))
    registry = json.loads(DISTRICT_REGISTRY.read_text(encoding="utf-8"))
    return _build_report(core_data, registry)


def main():
    try:
        payload = run_with_source_integrity(SOURCE_HASHES, build_report)
    except (SourceIntegrityError, SourceLoadError, OSError, json.JSONDecodeError) as error:
        print(f"Tab-15 coverage validation failed; no report was written: {error}", file=sys.stderr)
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Wrote {OUTPUT}; Lalitpur Other schools remains unsupported with no generated rows.")
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
