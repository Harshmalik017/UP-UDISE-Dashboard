"""Stage raw row grids for the 31 repeated and supplementary source tables."""

import csv
import json
import sys

if __package__:
    from .core_table_parser import (
        INVENTORY,
        _geography_labels,
        _read_inventory,
        _table_spec_data,
    )
    from .source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceLoadError, SourceWorkbookReader
else:
    from core_table_parser import INVENTORY, _geography_labels, _read_inventory, _table_spec_data
    from source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceLoadError, SourceWorkbookReader

OUTPUT = ROOT / "data" / "staging" / "supplementary-table-records.json"
REPORT = ROOT / "data" / "reports" / "supplementary-table-parse-validation.json"
FAILURE_REPORT = ROOT / "data" / "reports" / "supplementary-table-parse-failure.json"
EXPECTED_TABLES = {"WB-IN": 20, "WB-UP": 11}
PARAKH_DISTRICT_SHEETS = {"Tab-41", "Tab-42", "Tab-43", "Tab-44", "Tab-45"}
CANONICAL_MATCH = "Canonical (Tab-1 label)"
PARAKH_ALIAS_MATCH = "Spelling alias (PARAKH variant)"
APPROVED_PARAKH_STATUS = "Workbook-verified; mapping approved in DEC-010"


def _build_district_crosswalks(rows):
    canonical_rows = [row for row in rows if row["match_type"] == CANONICAL_MATCH]
    canonical_ids = {}
    for row in canonical_rows:
        label = row["canonical_label"]
        if label in canonical_ids:
            raise SourceLoadError(f"Duplicate canonical district label in alias catalogue: {label}")
        canonical_ids[label] = row["district_id"]
    if len(canonical_ids) != 75 or len(set(canonical_ids.values())) != 75:
        raise SourceLoadError("The canonical district catalogue must contain 75 unique labels and IDs")

    alias_rows = [row for row in rows if row["match_type"] == PARAKH_ALIAS_MATCH]
    if len(alias_rows) != 6:
        raise SourceLoadError(f"Expected six PARAKH spelling aliases, found {len(alias_rows)}")
    for row in alias_rows:
        if row["review_status"] != APPROVED_PARAKH_STATUS:
            raise SourceLoadError(
                f"PARAKH alias {row['source_label']!r} lacks the approved DEC-010 review status"
            )
        canonical_id = canonical_ids.get(row["canonical_label"])
        if canonical_id is None or canonical_id != row["district_id"]:
            raise SourceLoadError(
                f"PARAKH alias {row['source_label']!r} does not map to its canonical district ID"
            )

    pgi = {}
    parakh = {}
    for row in rows:
        if row["source_workbook"] != "WB-UP":
            continue
        source_sheets = set(row["source_sheets"].split("; "))
        if "Tab-35" in source_sheets:
            if row["source_label"] in pgi:
                raise SourceLoadError(f"Duplicate PGI source district label: {row['source_label']}")
            pgi[row["source_label"]] = row["district_id"]
        if source_sheets & PARAKH_DISTRICT_SHEETS:
            if row["source_label"] in parakh:
                raise SourceLoadError(f"Duplicate PARAKH source district label: {row['source_label']}")
            parakh[row["source_label"]] = row["district_id"]
    if len(set(pgi.values())) != 75 or len(set(parakh.values())) != 75:
        raise SourceLoadError("The reviewed district crosswalk does not cover 75 PGI and PARAKH districts")
    return {"WB-UP-pgi": pgi, "WB-UP-parakh": parakh}


def _district_crosswalks():
    alias_file = ROOT / "memory-bank" / "Data" / "district-aliases.csv"
    with alias_file.open(encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    return _build_district_crosswalks(rows)


def _check_district_rows(record, crosswalk):
    rows = record["rows"]
    district_rows = []
    unknown_labels = []
    for row in rows:
        label = row["cells"][1]["value"]
        if label == "Uttar Pradesh":
            continue
        if label in crosswalk:
            district_rows.append(crosswalk[label])
        elif label is not None:
            unknown_labels.append(label)

    expected_ids = set(crosswalk.values())
    actual_ids = set(district_rows)
    duplicates = sorted({district_id for district_id in district_rows if district_rows.count(district_id) > 1})
    missing = sorted(expected_ids - actual_ids)
    if unknown_labels or duplicates or missing or len(district_rows) != 75:
        raise SourceLoadError(
            f"{record['table_inventory_id']}: district rows failed crosswalk checks "
            f"(rows={len(district_rows)}, unknown={unknown_labels}, duplicates={duplicates}, "
            f"missing={missing})"
        )
    return {"table_inventory_id": record["table_inventory_id"], "district_count": len(actual_ids)}


def _parse_supplementary_tables():
    all_inventory = _read_inventory(None)
    inventory = [
        row for row in all_inventory if row["source_family"] != "UDISE+ core"
    ]
    counts = {
        code: sum(row["workbook_code"] == code for row in inventory)
        for code in EXPECTED_TABLES
    }
    if counts != EXPECTED_TABLES:
        raise SourceLoadError(
            f"Expected 31 supplementary tables (20 WB-IN, 11 WB-UP), found {counts}"
        )

    table_ids = [row["table_inventory_id"] for row in inventory]
    if len(table_ids) != len(set(table_ids)):
        raise SourceLoadError("Duplicate table_inventory_id in supplementary inventory")

    in_path = next(path for path in SOURCE_HASHES if path.name.startswith("Tables_"))
    up_path = next(path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_"))
    report_directory = REPORT.parent
    with SourceWorkbookReader("WB-IN", in_path, INVENTORY, report_directory) as wb_in:
        with SourceWorkbookReader("WB-UP", up_path, INVENTORY, report_directory) as wb_up:
            readers = {"WB-IN": wb_in, "WB-UP": wb_up}
            labels = _geography_labels(readers, all_inventory)
            crosswalks = _district_crosswalks()
            labels["WB-UP-pgi"] = set(crosswalks["WB-UP-pgi"])
            labels["WB-UP-parakh"] = set(crosswalks["WB-UP-parakh"])
            parsed = []
            district_roster_checks = []
            duplicate_paths = {}
            for spec in inventory:
                code = spec["workbook_code"]
                grain = spec["geographic_grain"]
                is_district_table = code == "WB-UP" and grain.startswith("District")
                if code == "WB-IN":
                    label_key = "WB-IN"
                elif is_district_table and spec["source_family"] == "PARAKH Rashtriya Sarvekshan":
                    label_key = "WB-UP-parakh"
                elif is_district_table:
                    label_key = (
                        "WB-UP-parakh"
                        if spec["source_family"] == "PARAKH Rashtriya Sarvekshan"
                        else "WB-UP-pgi"
                    )
                else:
                    label_key = "WB-UP-states"
                record = _table_spec_data(
                    readers[code],
                    spec,
                    labels[label_key],
                    use_registered_end_without_row_geography=(
                        code == "WB-UP" and "state aggregate only" in grain
                    ),
                )
                parsed.append(record)
                if is_district_table:
                    district_roster_checks.append(
                        _check_district_rows(record, crosswalks[label_key])
                    )
                for column_letter, parts in record["header_paths"].items():
                    if parts:
                        key = " | ".join(parts)
                        duplicate_paths.setdefault(key, []).append(
                            f"{code}!{spec['sheet']}!{column_letter}"
                        )

    extent_mismatches = [
        {
            "table_inventory_id": table["table_inventory_id"],
            "registered_end_row": table["registered_body"]["end_row"],
            "parsed_end_row": table["parsed_body"]["end_row"],
            "additional_geographic_rows": table["parsed_body"]["end_row"]
            - table["registered_body"]["end_row"],
        }
        for table in parsed
        if table["registered_body"]["end_row"] != table["parsed_body"]["end_row"]
    ]
    core_stage = ROOT / "data" / "staging" / "udise-core-tables.json"
    try:
        core_data = json.loads(core_stage.read_text(encoding="utf-8"))
    except FileNotFoundError as error:
        raise SourceLoadError("Core-table staging is required for the combined header audit") from error
    expected_hashes = {path.name: digest for path, digest in SOURCE_HASHES.items()}
    if core_data.get("status") != "passed" or core_data.get("source_hashes") != expected_hashes:
        raise SourceLoadError("Core-table staging is missing or stale for the combined header audit")
    for table in core_data["tables"]:
        code = table["workbook_code"]
        for column_letter, parts in table["header_paths"].items():
            if parts:
                key = " | ".join(parts)
                duplicate_paths.setdefault(key, []).append(
                    f"{code}!{table['sheet']}!{column_letter}"
                )
    duplicate_header_paths = [
        {"header_path": path, "bindings": bindings}
        for path, bindings in duplicate_paths.items()
        if len(bindings) > 1
    ]
    rows_by_workbook = {code: 0 for code in EXPECTED_TABLES}
    markers_by_workbook = {code: {} for code in EXPECTED_TABLES}
    formulas_by_workbook = {code: 0 for code in EXPECTED_TABLES}
    cached_formulas_by_workbook = {code: 0 for code in EXPECTED_TABLES}
    for table in parsed:
        code = table["workbook_code"]
        rows_by_workbook[code] += table["parsed_body"]["row_count"]
        for row in table["rows"]:
            for cell in row["cells"]:
                value = cell["value"]
                if cell.get("value_status") == "source_marker":
                    markers_by_workbook[code][value] = (
                        markers_by_workbook[code].get(value, 0) + 1
                    )
                if cell.get("formula") is not None:
                    formulas_by_workbook[code] += 1
                    if value is not None:
                        cached_formulas_by_workbook[code] += 1
    return {
        "tables": parsed,
        "summary": {
            "table_count": len(parsed),
            "table_count_by_workbook": counts,
            "parsed_rows_by_workbook": rows_by_workbook,
            "marker_counts_by_workbook": markers_by_workbook,
            "formula_cells_by_workbook": formulas_by_workbook,
            "formula_cached_values_by_workbook": cached_formulas_by_workbook,
            "registered_body_extent_mismatches": extent_mismatches,
            "district_roster_checks": district_roster_checks,
            "duplicate_header_path_groups_checked": len(duplicate_header_paths),
            "header_audit_table_count": len(parsed) + len(core_data["tables"]),
            "duplicate_header_paths": duplicate_header_paths,
        },
    }


def main():
    try:
        result = run_with_source_integrity(SOURCE_HASHES, _parse_supplementary_tables)
    except (SourceIntegrityError, SourceLoadError) as error:
        FAILURE_REPORT.parent.mkdir(parents=True, exist_ok=True)
        FAILURE_REPORT.write_text(
            json.dumps({"status": "failed", "error": str(error)}, ensure_ascii=False, indent=2)
            + "\n",
            encoding="utf-8",
            newline="\n",
        )
        print(f"Supplementary parse failed: {error}", file=sys.stderr)
        return 1

    REPORT.parent.mkdir(parents=True, exist_ok=True)
    if result["summary"]["registered_body_extent_mismatches"]:
        REPORT.write_text(
            json.dumps(
                {"status": "failed", "summary": result["summary"]},
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
            newline="\n",
        )
        print(
            "Supplementary parse found stale inventory extents; no staged records were written.",
            file=sys.stderr,
        )
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(
            {
                "status": "passed",
                "source_hashes": {path.name: SOURCE_HASHES[path] for path in SOURCE_HASHES},
                **result,
            },
            ensure_ascii=False,
            indent=2,
            default=str,
        )
        + "\n",
        encoding="utf-8",
        newline="\n",
    )
    REPORT.write_text(
        json.dumps({"status": "passed", "summary": result["summary"]}, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Parsed {result['summary']['table_count']} supplementary tables.")
    print(f"Records: {OUTPUT}")
    print(f"Report: {REPORT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
