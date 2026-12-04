"""Parse the raw row grids for the 73 UDISE+ core tables without publishing them."""

import csv
import json
import re
import sys
from datetime import date, datetime, time
from typing import Any

from openpyxl.utils.cell import get_column_letter, range_boundaries

if __package__:
    from .source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceCell, SourceLoadError, SourceWorkbookReader
else:
    from source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceCell, SourceLoadError, SourceWorkbookReader

INVENTORY = ROOT / "memory-bank" / "Data" / "table-inventory.csv"
OUTPUT = ROOT / "data" / "staging" / "udise-core-tables.json"
REPORT = ROOT / "data" / "reports" / "core-table-parse-validation.json"
FAILURE_REPORT = ROOT / "data" / "reports" / "core-table-parse-failure.json"
EXPECTED_TABLES = {"WB-IN": 37, "WB-UP": 36}
MARKER_TOKENS = {"-", "NA", "na", "Not available", "*"}
def _read_inventory(source_family: str | None = "UDISE+ core") -> list[dict[str, str]]:
    with INVENTORY.open(encoding="utf-8-sig", newline="") as handle:
        return [
            row
            for row in csv.DictReader(handle)
            if source_family is None or row["source_family"] == source_family
        ]


def _as_text(value: Any) -> str | None:
    return str(value).strip() if value is not None else None


def _header_rows(spec: str) -> list[int]:
    result = []
    for section in spec.split(","):
        bounds = [int(value) for value in section.strip().split("-")]
        if len(bounds) == 1:
            result.append(bounds[0])
        elif len(bounds) == 2 and bounds[0] <= bounds[1]:
            result.extend(range(bounds[0], bounds[1] + 1))
        else:
            raise ValueError(f"Invalid header row range: {spec}")
    return result


def _geography_labels(readers: dict[str, SourceWorkbookReader], inventory: list[dict[str, str]]):
    wb_in_tab1 = next(
        row for row in inventory
        if row["workbook_code"] == "WB-IN" and row["sheet"] == "Tab-1"
    )
    wb_up_tab1 = next(
        row for row in inventory
        if row["workbook_code"] == "WB-UP" and row["sheet"] == "Tab-1"
    )
    result = {"WB-IN": set(), "WB-UP": set()}
    for code, spec in (("WB-IN", wb_in_tab1), ("WB-UP", wb_up_tab1)):
        for row_number, row in enumerate(readers[code].iter_rows("Tab-1"), start=1):
            if row_number < int(spec["data_start_row"]):
                continue
            values = [cell.value for cell in row]
            if code == "WB-IN":
                label = _as_text(values[0] if values else None)
                has_measure = any(
                    isinstance(value, (int, float)) and not isinstance(value, bool)
                    for value in values[1:]
                )
            else:
                state = _as_text(values[0] if values else None)
                label = _as_text(values[1] if len(values) > 1 else None)
                has_measure = state == "Uttar Pradesh" and label not in (None, "Uttar Pradesh")
            if label and has_measure:
                result[code].add(label)
    if len(result["WB-IN"]) != 37:
        raise SourceLoadError(
            f"Expected 37 India/state/UT labels from WB-IN Tab-1, found {len(result['WB-IN'])}"
        )
    if len(result["WB-UP"]) != 75:
        raise SourceLoadError(
            f"Expected 75 district labels from WB-UP Tab-1, found {len(result['WB-UP'])}"
        )
    result["WB-UP"].add("Uttar Pradesh")
    result["WB-UP-states"] = set(result["WB-IN"])
    return result


def _merged_header_value(
    row_number: int,
    column_number: int,
    rows_by_number: dict[int, tuple[SourceCell, ...]],
    merged_ranges: tuple[str, ...],
):
    row = rows_by_number.get(row_number, ())
    cell = row[column_number - 1] if column_number <= len(row) else None
    if cell is not None and cell.value is not None:
        return cell.value
    for merged_range in merged_ranges:
        min_col, min_row, max_col, max_row = range_boundaries(merged_range)
        if min_row <= row_number <= max_row and min_col <= column_number <= max_col:
            anchor_row = rows_by_number.get(min_row, ())
            anchor = anchor_row[min_col - 1] if min_col <= len(anchor_row) else None
            if anchor is not None:
                return anchor.value
    return None


def _table_header_paths(spec, all_rows, merged_ranges):
    header_row_numbers = _header_rows(spec["header_rows"])
    header_rows = {
        row_number: all_rows[row_number - 1]
        for row_number in header_row_numbers
        if row_number <= len(all_rows)
    }
    header_paths = {}
    for column_number in range(1, int(spec["max_col"]) + 1):
        parts = []
        for row_number in header_row_numbers:
            value = _merged_header_value(
                row_number,
                column_number,
                header_rows,
                merged_ranges,
            )
            if value is not None and str(value).strip():
                text = str(value).strip()
                if not parts or parts[-1] != text:
                    parts.append(text)
        header_paths[get_column_letter(column_number)] = parts
    if spec["sheet"] in {"Tab-39", "Tab-40"}:
        percentage_columns = [
            column_number
            for column_number in range(1, int(spec["max_col"]) + 1)
            if header_paths[get_column_letter(column_number)]
            and header_paths[get_column_letter(column_number)][-1]
            == "% AGE TO TOTAL EXP. ON EDUCATION"
        ]
        if len(percentage_columns) != 9:
            raise SourceLoadError(
                f"{spec['table_inventory_id']}: expected nine annual percentage "
                f"columns, found {len(percentage_columns)}"
            )
        for column_number in percentage_columns:
            year_parts = header_paths.get(get_column_letter(column_number - 1), [])
            if not year_parts or not re.search(r"\b\d{4}-\d{2}\b", year_parts[-1]):
                raise SourceLoadError(
                    f"{spec['table_inventory_id']}!{get_column_letter(column_number)}: "
                    f"adjacent year header is missing or invalid ({year_parts})"
                )
            header_paths[get_column_letter(column_number)] = [
                year_parts[-1],
                *header_paths[get_column_letter(column_number)],
            ]
    return header_paths


def _value_json(value: Any):
    if isinstance(value, (date, datetime, time)):
        return value.isoformat()
    return value


def _cell_json(cell: SourceCell | None):
    if cell is None:
        return {"value": None, "value_status": "blank"}
    result = {"value": _value_json(cell.value)}
    if cell.formula is not None:
        result["formula"] = cell.formula
    if cell.value is None:
        result["value_status"] = "blank"
    elif isinstance(cell.value, str) and cell.value in MARKER_TOKENS:
        result["value_status"] = "source_marker"
    return result


def _table_spec_data(
    reader: SourceWorkbookReader,
    spec: dict[str, str],
    labels: set[str],
    use_registered_end_without_row_geography: bool = False,
):
    sheet = spec["sheet"]
    start = int(spec["data_start_row"])
    expected_end = int(spec["data_end_row"])
    dimension_count = int(spec["dimension_columns"])
    is_district_table = (
        spec["workbook_code"] == "WB-UP"
        and spec["geographic_grain"].startswith("District")
    )
    max_column = int(spec["max_col"])
    all_rows = list(reader.iter_rows(sheet))
    info = reader.sheet_info[sheet]
    header_paths = _table_header_paths(spec, all_rows, info.merged_ranges)

    if is_district_table:
        district_columns = [
            column_number
            for column_number, parts in enumerate(header_paths.values(), start=1)
            if column_number <= dimension_count
            and any(part.casefold() in {"district", "districts"} for part in parts)
        ]
        if len(district_columns) != 1:
            raise SourceLoadError(
                f"{spec['table_inventory_id']}: expected one district header among its "
                f"{dimension_count} dimension columns, found {district_columns}"
            )
        geography_column = district_columns[0]
    else:
        geography_column = 1

    last_geography_row = None
    row_count = len(all_rows)
    for row_number, row in enumerate(all_rows, start=1):
        if row_number < start:
            continue
        column_index = geography_column - 1
        label = _as_text(row[column_index].value if column_index < len(row) else None)
        if label in labels:
            last_geography_row = row_number
    if last_geography_row is None:
        if not use_registered_end_without_row_geography:
            raise SourceLoadError(f"{spec['table_inventory_id']}: no source geography rows found")
        last_geography_row = expected_end
    if expected_end > row_count:
        raise SourceLoadError(
            f"{spec['table_inventory_id']}: registered end row {expected_end} exceeds "
            f"the streamed worksheet rows {row_count}"
        )

    start_index = start - 1
    end_index = last_geography_row
    body_rows = all_rows[start_index:end_index]
    if not body_rows:
        raise SourceLoadError(f"{spec['table_inventory_id']}: parsed body is empty")

    record = {
        "table_inventory_id": spec["table_inventory_id"],
        "workbook_code": spec["workbook_code"],
        "sheet": sheet,
        "source_family": spec["source_family"],
        "reference_period": spec["reference_period"],
        "geographic_grain": spec["geographic_grain"],
        "dimension_columns": dimension_count,
        "measure_columns": int(spec["measure_columns"]),
        "registered_body": {"start_row": start, "end_row": expected_end},
        "parsed_body": {
            "start_row": start,
            "end_row": last_geography_row,
            "row_count": len(body_rows),
            "column_count": max_column,
            "end_detection": (
                "source geography row"
                if last_geography_row != expected_end or any(
                    _as_text(row[geography_column - 1].value)
                    in labels
                    for row in body_rows
                    if geography_column - 1 < len(row)
                )
                else "registered state aggregate range"
            ),
        },
        "geography_column": get_column_letter(geography_column),
        "header_paths": header_paths,
        "merged_ranges": list(info.merged_ranges),
        "rows": [
            {
                "source_row": row_number,
                "cells": [
                    _cell_json(row[column_number - 1] if column_number <= len(row) else None)
                    for column_number in range(1, max_column + 1)
                ],
            }
            for row_number, row in enumerate(body_rows, start=start)
        ],
    }
    return record


def _parse_core_tables():
    inventory = _read_inventory()
    table_ids = [row["table_inventory_id"] for row in inventory]
    if len(table_ids) != len(set(table_ids)):
        raise SourceLoadError("Duplicate table_inventory_id in the core table inventory")
    counts = {
        code: sum(row["workbook_code"] == code for row in inventory)
        for code in EXPECTED_TABLES
    }
    if counts != EXPECTED_TABLES:
        raise SourceLoadError(f"Expected 73 core tables (37 WB-IN, 36 WB-UP), found {counts}")

    parsed = []
    report_directory = REPORT.parent
    in_path = next(path for path in SOURCE_HASHES if path.name.startswith("Tables_"))
    up_path = next(path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_"))
    with SourceWorkbookReader("WB-IN", in_path, INVENTORY, report_directory) as wb_in:
        with SourceWorkbookReader("WB-UP", up_path, INVENTORY, report_directory) as wb_up:
            readers = {"WB-IN": wb_in, "WB-UP": wb_up}
            labels = _geography_labels(readers, inventory)
            duplicate_paths = {}
            for spec in inventory:
                code = spec["workbook_code"]
                is_district_table = (
                    code == "WB-UP" and spec["geographic_grain"].startswith("District")
                )
                label_key = code if is_district_table or code == "WB-IN" else "WB-UP-states"
                record = _table_spec_data(
                    readers[code],
                    spec,
                    labels[label_key],
                )
                parsed.append(record)
                for column_letter, parts in record["header_paths"].items():
                    if not parts:
                        continue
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
    duplicate_header_paths = [
        {"header_path": path, "bindings": bindings}
        for path, bindings in duplicate_paths.items()
        if len(bindings) > 1
    ]
    row_count_by_workbook = {code: 0 for code in EXPECTED_TABLES}
    marker_counts_by_workbook = {code: {} for code in EXPECTED_TABLES}
    formula_cells_by_workbook = {code: 0 for code in EXPECTED_TABLES}
    blank_cells_by_workbook = {code: 0 for code in EXPECTED_TABLES}
    for table in parsed:
        code = table["workbook_code"]
        row_count_by_workbook[code] += table["parsed_body"]["row_count"]
        for row in table["rows"]:
            for cell in row["cells"]:
                value = cell["value"]
                if value is None:
                    blank_cells_by_workbook[code] += 1
                elif isinstance(value, str) and value in MARKER_TOKENS:
                    marker_counts_by_workbook[code][value] = (
                        marker_counts_by_workbook[code].get(value, 0) + 1
                    )
                if cell.get("formula") is not None:
                    formula_cells_by_workbook[code] += 1
    return {
        "tables": parsed,
        "summary": {
            "table_count": len(parsed),
            "table_count_by_workbook": counts,
            "parsed_rows_by_workbook": row_count_by_workbook,
            "marker_counts_by_workbook": marker_counts_by_workbook,
            "formula_cells_by_workbook": formula_cells_by_workbook,
            "blank_cells_by_workbook": blank_cells_by_workbook,
            "registered_body_extent_mismatches": extent_mismatches,
            "duplicate_header_path_groups_checked": len(duplicate_header_paths),
            "duplicate_header_paths": duplicate_header_paths,
        },
    }


def build_core_tables():
    return run_with_source_integrity(SOURCE_HASHES, _parse_core_tables)


def main():
    try:
        result = build_core_tables()
    except (SourceIntegrityError, SourceLoadError) as error:
        FAILURE_REPORT.parent.mkdir(parents=True, exist_ok=True)
        FAILURE_REPORT.write_text(
            json.dumps({"status": "failed", "error": str(error)}, ensure_ascii=False, indent=2)
            + "\n",
            encoding="utf-8",
            newline="\n",
        )
        print(f"Core table parse failed: {error}", file=sys.stderr)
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
            "Core table parse found stale inventory extents; no staged records were written.",
            file=sys.stderr,
        )
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(
            {
                "status": "passed",
                "source_hashes": {
                    path.name: SOURCE_HASHES[path]
                    for path in SOURCE_HASHES
                },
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
    print(f"Parsed {result['summary']['table_count']} UDISE+ core tables.")
    print(f"Records: {OUTPUT}")
    print(f"Report: {REPORT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
