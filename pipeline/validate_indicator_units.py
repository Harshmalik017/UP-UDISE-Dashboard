"""Verify source units, scales, and denominators for resolved indicator bindings."""

import csv
import json
import math
import sys
from contextlib import ExitStack
from pathlib import Path

from openpyxl.utils.cell import column_index_from_string, get_column_letter

if __package__:
    from .core_table_parser import _header_rows, _merged_header_value
    from .source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceLoadError, SourceWorkbookReader
else:
    from core_table_parser import _header_rows, _merged_header_value
    from source_integrity import ROOT, SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceLoadError, SourceWorkbookReader

DATA = ROOT / "memory-bank" / "Data"
INVENTORY = DATA / "table-inventory.csv"
REGISTRY = DATA / "indicator-registry.csv"
REPORT = ROOT / "data" / "reports" / "indicator-unit-validation.json"
TOLERANCE = 1e-8

CURRENCY_SHEETS = {
    ("WB-IN", "Tab-10b"),
    ("WB-IN", "Tab-38"),
    ("WB-IN", "Tab-39"),
    ("WB-IN", "Tab-40"),
    ("WB-IN", "Tab-40b"),
    ("WB-IN", "Tab-40c"),
    ("WB-IN", "Tab-40d"),
    ("WB-UP", "Tab-38"),
    ("WB-UP", "Tab-39"),
    ("WB-UP", "Tab-40"),
}
TAB40A_CURRENCY_COLUMNS = {"B", "D", "F", "J", "K", "L"}
TAB40A_COUNT_COLUMNS = {"G", "H", "I"}
FACILITIES = (
    "ICT Labs",
    "Computer",
    "Digital Projector",
    "Internet",
    "PCs Integrated Teaching Learning Devices",
    "Smart Classrooms",
)


class UnitValidationError(RuntimeError):
    pass


def _read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def _normalise_label(value: str) -> str:
    return " ".join(value.replace("_", " ").casefold().split())


def _originally_flagged(rows: list[dict[str, str]]) -> list[dict[str, str]]:
    flagged = []
    for row in rows:
        sheet = row["sheet"]
        path = row["header_path"]
        leaf = path.rsplit(">", 1)[-1].strip()
        is_rate_binding = (
            (sheet == "Tab-3" and path.startswith("Infrastructure Rate"))
            or (
                sheet in {"Tab-4", "Tab-5", "Tab-6"}
                and (
                    "Digital Infra rate" in path
                    or (
                        "PCs Integrated Teaching Learning Devices" in path
                        and leaf in {"Available", "Not available"}
                    )
                )
            )
            or (sheet == "Tab-33" and path.startswith("Retention Rate by level"))
        )
        is_currency_binding = (
            (
                row["value_type"] == "currency"
                and (row["workbook_code"], sheet) in CURRENCY_SHEETS
            )
            or (sheet == "Tab-40a" and row["workbook_code"] == "WB-IN"
                and row["column"] in TAB40A_CURRENCY_COLUMNS | TAB40A_COUNT_COLUMNS)
        )
        if is_rate_binding or is_currency_binding:
            flagged.append(row)
    return flagged


def _assert_close(actual: float, expected: float, context: str) -> None:
    if not math.isclose(actual, expected, rel_tol=0, abs_tol=TOLERANCE):
        raise UnitValidationError(
            f"{context}: expected {expected:.12g}, found {actual:.12g}"
        )


def _table_data(reader: SourceWorkbookReader, spec: dict[str, str]):
    sheet = spec["sheet"]
    rows = list(reader.iter_rows(sheet))
    header_row_numbers = _header_rows(spec["header_rows"])
    header_rows = {
        row_number: rows[row_number - 1]
        for row_number in header_row_numbers
        if row_number <= len(rows)
    }
    merged_ranges = reader.sheet_info[sheet].merged_ranges
    paths = {}
    for column in range(1, int(spec["max_col"]) + 1):
        parts = []
        for row_number in header_row_numbers:
            value = _merged_header_value(
                row_number,
                column,
                header_rows,
                merged_ranges,
            )
            if value is not None and str(value).strip():
                parts.append(str(value).strip())
        paths[get_column_letter(column)] = parts
    return rows, paths


def _column_for(paths, predicate: str, context: str) -> str:
    matches = [
        column
        for column, parts in paths.items()
        if predicate in " > ".join(parts)
    ]
    if len(matches) != 1:
        raise UnitValidationError(
            f"{context}: expected one source column containing {predicate!r}, "
            f"found {matches}"
        )
    return matches[0]


def _cell_value(rows, row_number: int, column: str):
    column_index = column_index_from_string(column) - 1
    row = rows[row_number - 1]
    return row[column_index].value if column_index < len(row) else None


def _numeric(value) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def _verify_tab3(spec, rows, paths):
    all_schools_column = _column_for(paths, "No.of all schools", "Tab-3 all-schools denominator")
    secondary_schools_column = _column_for(
        paths,
        "No.of secondary schools",
        "Tab-3 secondary-schools denominator",
    )
    percentage_columns = [
        (column, parts)
        for column, parts in paths.items()
        if parts and parts[0] == "Percentage of:"
    ]
    if len(percentage_columns) != 17:
        raise UnitValidationError(
            f"{spec['table_inventory_id']}: expected 17 percentage columns, "
            f"found {len(percentage_columns)}"
        )
    checked = 0
    for column, parts in percentage_columns:
        facility = parts[-1]
        available_column = _column_for(
            paths,
            f" > {facility} > Available",
            f"{spec['table_inventory_id']} {facility} available count",
        )
        denominator_column = (
            secondary_schools_column
            if _normalise_label(facility) == "secondary schools having tinkering labs"
            else all_schools_column
        )
        for row_number in range(int(spec["data_start_row"]), int(spec["data_end_row"]) + 1):
            numerator = _cell_value(rows, row_number, available_column)
            denominator = _cell_value(rows, row_number, denominator_column)
            percentage = _cell_value(rows, row_number, column)
            if all(_numeric(value) for value in (numerator, denominator, percentage)):
                if denominator <= 0:
                    raise UnitValidationError(
                        f"{spec['table_inventory_id']} row {row_number}: "
                        f"non-positive denominator {denominator}"
                    )
                _assert_close(
                    percentage,
                    numerator / denominator * 100,
                    f"{spec['table_inventory_id']} row {row_number} {column}",
                )
                checked += 1

    rate_column = _column_for(paths, "Infrastructure Rate", "Tab-3 infrastructure rate")
    available_column = _column_for(
        paths,
        "Total Infrastructure > Total Infrastructure > Available",
        "Tab-3 total available infrastructure",
    )
    total_column = _column_for(
        paths,
        "Total Infrastructure > Total Infrastructure > Total Infrastructure",
        "Tab-3 total infrastructure denominator",
    )
    rate_checks = 0
    for row_number in range(int(spec["data_start_row"]), int(spec["data_end_row"]) + 1):
        numerator = _cell_value(rows, row_number, available_column)
        denominator = _cell_value(rows, row_number, total_column)
        rate = _cell_value(rows, row_number, rate_column)
        if all(_numeric(value) for value in (numerator, denominator, rate)):
            _assert_close(
                rate,
                numerator / denominator * 100,
                f"{spec['table_inventory_id']} row {row_number} infrastructure rate",
            )
            rate_checks += 1
    return {"facility_percentage_cells": checked, "infrastructure_rate_cells": rate_checks}


def _verify_digital_infrastructure(spec, rows, paths):
    groups = sorted({
        parts[0]
        for parts in paths.values()
        if parts and parts[0] in {"All management", "State Government"}
    })
    checks = 0
    proportion_checks = 0
    mapping_mismatches = []
    for group in groups:
        total_column = _column_for(
            paths,
            f"{group} > Number of schools",
            f"{spec['table_inventory_id']} {group} school count",
        )
        rate_column = _column_for(
            paths,
            f"{group} > Digital Infra rate",
            f"{spec['table_inventory_id']} {group} digital infrastructure rate",
        )
        count_columns = [
            (column, parts)
            for column, parts in paths.items()
            if parts
            and parts[0] == group
            and "Digital Infrastructure facilities" in parts
            and parts[-1] in {"Available", "Not available"}
        ]
        if len(count_columns) != 12:
            raise UnitValidationError(
                f"{spec['table_inventory_id']} {group}: expected 12 facility count "
                f"columns, found {len(count_columns)}"
            )
        proportion_columns = []
        for proportion_column, parts in paths.items():
            if not parts or parts[0] != group or "Proportion of:" not in parts:
                continue
            header_facility = _normalise_label(parts[-1])
            proportion_columns.append(proportion_column)
            proportion_rows = [
                row_number
                for row_number in range(
                    int(spec["data_start_row"]),
                    int(spec["data_end_row"]) + 1,
                )
                if _numeric(_cell_value(rows, row_number, total_column))
                and _numeric(_cell_value(rows, row_number, proportion_column))
            ]
            matched_counts = []
            for count_column, count_parts in count_columns:
                matched = 0
                compared = 0
                for row_number in range(
                    int(spec["data_start_row"]),
                    int(spec["data_end_row"]) + 1,
                ):
                    numerator = _cell_value(rows, row_number, count_column)
                    denominator = _cell_value(rows, row_number, total_column)
                    proportion = _cell_value(rows, row_number, proportion_column)
                    if all(_numeric(value) for value in (numerator, denominator, proportion)):
                        if denominator <= 0:
                            raise UnitValidationError(
                                f"{spec['table_inventory_id']} row {row_number}: "
                                f"non-positive denominator {denominator}"
                            )
                        compared += 1
                        if math.isclose(
                            proportion,
                            numerator / denominator * 100,
                            rel_tol=0,
                            abs_tol=TOLERANCE,
                        ):
                            matched += 1
                if compared == len(proportion_rows) and compared and matched == compared:
                    matched_counts.append((count_column, count_parts))

            expected_match = [
                (column, count_parts)
                for column, count_parts in matched_counts
                if _normalise_label(count_parts[-2]) == header_facility
                and count_parts[-1] == "Available"
            ]
            if len(matched_counts) != 1 or len(expected_match) != 1:
                mapping_mismatches.append(
                    {
                        "binding_key": (
                            f"{spec['workbook_code']}!{spec['sheet']}!{proportion_column}"
                        ),
                        "header_path": " > ".join(parts),
                        "matching_source_columns": [
                            {
                                "column": column,
                                "header_path": " > ".join(count_parts),
                            }
                            for column, count_parts in matched_counts
                        ],
                    }
                )

            for row_number in range(
                int(spec["data_start_row"]),
                int(spec["data_end_row"]) + 1,
            ):
                denominator = _cell_value(rows, row_number, total_column)
                proportion = _cell_value(rows, row_number, proportion_column)
                if _numeric(proportion):
                    if not 0 <= proportion <= 100:
                        raise UnitValidationError(
                            f"{spec['table_inventory_id']} row {row_number} "
                            f"{proportion_column}: outside percent scale ({proportion})"
                        )
                    proportion_checks += 1
                if _numeric(denominator) and denominator <= 0:
                    raise UnitValidationError(
                        f"{spec['table_inventory_id']} row {row_number}: "
                        f"non-positive denominator {denominator}"
                    )

        if len(proportion_columns) != len(FACILITIES):
            raise UnitValidationError(
                f"{spec['table_inventory_id']} {group}: expected "
                f"{len(FACILITIES)} proportion columns, found {len(proportion_columns)}"
            )
        for row_number in range(int(spec["data_start_row"]), int(spec["data_end_row"]) + 1):
            proportions = [_cell_value(rows, row_number, column) for column in proportion_columns]
            rate = _cell_value(rows, row_number, rate_column)
            if all(_numeric(value) for value in proportions + [rate]):
                _assert_close(
                    rate,
                    sum(proportions) / len(proportions),
                    f"{spec['table_inventory_id']} row {row_number} {group} rate",
                )
                checks += 1
    return {
        "proportion_cells": proportion_checks,
        "digital_rate_cells": checks,
        "mapping_mismatches": mapping_mismatches,
    }


def _verify_infrastructure_aggregates(readers, inventory_by_key):
    mismatches = []
    district_sum_checks = 0
    for sheet in ("Tab-4", "Tab-5", "Tab-6"):
        in_spec = inventory_by_key[("WB-IN", sheet)]
        up_spec = inventory_by_key[("WB-UP", sheet)]
        in_rows, in_paths = _table_data(readers["WB-IN"], in_spec)
        up_rows, up_paths = _table_data(readers["WB-UP"], up_spec)
        in_up_row = next(
            row_number
            for row_number in range(
                int(in_spec["data_start_row"]),
                int(in_spec["data_end_row"]) + 1,
            )
            if _cell_value(in_rows, row_number, "A") == "Uttar Pradesh"
        )
        up_state_row = next(
            row_number
            for row_number in range(
                int(up_spec["data_start_row"]),
                int(up_spec["data_end_row"]) + 1,
            )
            if _cell_value(up_rows, row_number, "A") == "Uttar Pradesh"
            and _cell_value(up_rows, row_number, "B") == "Uttar Pradesh"
        )
        up_columns_by_path = {
            tuple(parts): column
            for column, parts in up_paths.items()
            if parts
        }
        for in_column, parts in in_paths.items():
            if not parts or parts[0] not in {"All management", "State Government"}:
                continue
            up_column = up_columns_by_path.get(tuple(parts))
            if up_column is None:
                continue
            in_value = _cell_value(in_rows, in_up_row, in_column)
            up_value = _cell_value(up_rows, up_state_row, up_column)
            if _numeric(in_value) and _numeric(up_value) and in_value != up_value:
                mismatches.append(
                    {
                        "binding_key": f"WB-IN!{sheet}!{in_column}",
                        "header_path": " > ".join(parts),
                        "wb_in_up_value": in_value,
                        "wb_up_state_value": up_value,
                    }
                )

        district_rows = [
            row_number
            for row_number in range(
                int(up_spec["data_start_row"]),
                int(up_spec["data_end_row"]) + 1,
            )
            if _cell_value(up_rows, row_number, "A") == "Uttar Pradesh"
            and _cell_value(up_rows, row_number, "B") not in (None, "Uttar Pradesh")
        ]
        if len(district_rows) != 75:
            raise UnitValidationError(
                f"{up_spec['table_inventory_id']}: expected 75 UP district rows, "
                f"found {len(district_rows)}"
            )
        count_columns = [
            (column, parts)
            for column, parts in up_paths.items()
            if parts
            and parts[0] in {"All management", "State Government"}
            and "Digital Infrastructure facilities" in parts
            and parts[-1] in {"Available", "Not available"}
        ]
        for column, parts in count_columns:
            values = [_cell_value(up_rows, row_number, column) for row_number in district_rows]
            if len(values) != 75 or not all(_numeric(value) for value in values):
                raise UnitValidationError(
                    f"{up_spec['table_inventory_id']} {column}: "
                    "district count column does not have 75 numeric values"
                )
            state_value = _cell_value(up_rows, up_state_row, column)
            if not _numeric(state_value) or sum(values) != state_value:
                raise UnitValidationError(
                    f"{up_spec['table_inventory_id']} {column}: district sum does not "
                    "match the source UP aggregate"
                )
            district_sum_checks += 1
    if len(mismatches) != 24:
        raise UnitValidationError(
            f"Expected 24 cross-workbook UP aggregate mismatches in Tabs 4-6, "
            f"found {len(mismatches)}"
        )
    return {
        "mismatches": mismatches,
        "district_count_sum_checks": district_sum_checks,
    }


def _verify_tab40a(spec, rows):
    checks = 0
    for budget_column, enrolment_column, per_child_column in (
        ("B", "G", "J"),
        ("D", "H", "K"),
        ("F", "I", "L"),
    ):
        for row_number in range(int(spec["data_start_row"]), int(spec["data_end_row"]) + 1):
            budget = _cell_value(rows, row_number, budget_column)
            enrolment = _cell_value(rows, row_number, enrolment_column)
            per_child = _cell_value(rows, row_number, per_child_column)
            if all(_numeric(value) for value in (budget, enrolment, per_child)):
                if not float(enrolment).is_integer() or enrolment <= 0:
                    raise UnitValidationError(
                        f"Tab-40a row {row_number}: invalid enrolment denominator {enrolment}"
                    )
                _assert_close(
                    per_child,
                    budget * 1000 / enrolment,
                    f"Tab-40a row {row_number} {budget_column}/{enrolment_column}/{per_child_column}",
                )
                checks += 1
    return checks


def validate_indicator_units():
    rows = _read_csv(REGISTRY)
    inventory = _read_csv(INVENTORY)
    inventory_by_key = {
        (row["workbook_code"], row["sheet"]): row
        for row in inventory
    }
    flagged = _originally_flagged(rows)
    if len(flagged) != 293:
        raise UnitValidationError(
            f"Expected 293 originally flagged bindings, found {len(flagged)}"
        )
    unresolved_unit_flags = [
        row["binding_key"]
        for row in flagged
        if "verify" in row["unit_status"].casefold()
    ]
    if unresolved_unit_flags:
        raise UnitValidationError(
            f"Originally flagged bindings remain unresolved: {unresolved_unit_flags[:10]}"
        )

    counts = [row for row in flagged if row["value_type"] == "count"]
    rates = [row for row in flagged if row["value_type"] == "percent"]
    currencies = [row for row in flagged if row["value_type"] == "currency"]
    if (len(counts), len(rates), len(currencies)) != (27, 38, 228):
        raise UnitValidationError(
            "Resolved type counts differ from expected: "
            f"count={len(counts)}, percent={len(rates)}, currency={len(currencies)}"
        )
    if any(row["unit"] != "count" for row in counts):
        raise UnitValidationError("A corrected count binding has a non-count unit.")
    if any(row["unit"] != "percent" for row in rates):
        raise UnitValidationError("A verified rate binding has a non-percent unit.")

    for row in currencies:
        sheet_title = inventory_by_key[(row["workbook_code"], row["sheet"])]["sheet_title_A1"]
        if row["unit"] == "Rupees in crore" and "Rs. Crore" not in sheet_title:
            raise UnitValidationError(f"{row['binding_key']}: currency scale lacks title evidence")
        if row["unit"] == "Rupees in thousands" and not (
            "Rupees in Thousands" in sheet_title or ",000" in row["header_path"]
        ):
            raise UnitValidationError(f"{row['binding_key']}: thousand scale lacks source evidence")
        if row["unit"] == "Rupees per student" and not (
            "Rupees" in sheet_title and "per student" in sheet_title
        ):
            raise UnitValidationError(f"{row['binding_key']}: per-student unit lacks title evidence")
        if row["unit"] == "Rupees per child" and not (
            "Per child expenditure (Rs.)" in row["header_path"]
        ):
            raise UnitValidationError(f"{row['binding_key']}: per-child unit lacks header evidence")

    workbook_paths = {
        path: ("WB-IN" if path.name.startswith("Tables_") else "WB-UP")
        for path in SOURCE_HASHES
    }

    def inspect_sources():
        results = {
            "tab3": {},
            "digital_infrastructure_proportion_cells": 0,
            "digital_infrastructure_rate_cells": 0,
            "digital_infrastructure_mapping_mismatches": [],
            "tab33_numeric_values": 0,
        }
        with ExitStack() as stack:
            readers = {
                code: stack.enter_context(
                    SourceWorkbookReader(code, path, INVENTORY, REPORT.parent)
                )
                for path, code in workbook_paths.items()
            }
            for code, reader in readers.items():
                for sheet in ("Tab-3",):
                    spec = inventory_by_key[(code, sheet)]
                    table_rows, paths = _table_data(reader, spec)
                    results["tab3"][code] = _verify_tab3(spec, table_rows, paths)
                for sheet in ("Tab-4", "Tab-5", "Tab-6"):
                    spec = inventory_by_key[(code, sheet)]
                    table_rows, paths = _table_data(reader, spec)
                    digital_checks = _verify_digital_infrastructure(
                        spec,
                        table_rows,
                        paths,
                    )
                    results["digital_infrastructure_proportion_cells"] += (
                        digital_checks["proportion_cells"]
                    )
                    results["digital_infrastructure_rate_cells"] += (
                        digital_checks["digital_rate_cells"]
                    )
                    results["digital_infrastructure_mapping_mismatches"].extend(
                        digital_checks["mapping_mismatches"]
                    )
                if code == "WB-IN":
                    spec = inventory_by_key[(code, "Tab-40a")]
                    table_rows, _ = _table_data(reader, spec)
                    results["tab40a_per_child_denominator_cells"] = _verify_tab40a(
                        spec,
                        table_rows,
                    )
                spec = inventory_by_key[(code, "Tab-33")]
                table_rows, _ = _table_data(reader, spec)
                for row_number in range(
                    int(spec["data_start_row"]),
                    int(spec["data_end_row"]) + 1,
                ):
                    for column in range(2, 14):
                        value = _cell_value(
                            table_rows,
                            row_number,
                            get_column_letter(column),
                        )
                        if _numeric(value):
                            if not 0 <= value <= 100:
                                raise UnitValidationError(
                                    f"{spec['table_inventory_id']} row {row_number}: "
                                    f"retention rate outside 0-100 percent ({value})"
                                )
                            results["tab33_numeric_values"] += 1
            results["infrastructure_aggregates"] = _verify_infrastructure_aggregates(
                readers,
                inventory_by_key,
            )
        return results

    source_checks = run_with_source_integrity(SOURCE_HASHES, inspect_sources)
    expected_mapping_blocks = {
        row["binding_key"]
        for row in rows
        if row["binding_status"] == "Blocked: source header/value mismatch"
    }
    detected_mapping_blocks = {
        item["binding_key"]
        for item in source_checks["digital_infrastructure_mapping_mismatches"]
    }
    if detected_mapping_blocks != expected_mapping_blocks:
        raise UnitValidationError(
            "Digital-infrastructure header/value mismatch bindings differ from the "
            "explicit registry blocks."
        )
    expected_aggregate_blocks = {
        item["binding_key"]
        for item in source_checks["infrastructure_aggregates"]["mismatches"]
    }
    registry_aggregate_blocks = {
        row["binding_key"]
        for row in rows
        if row["binding_status"] == "Blocked: cross-workbook aggregate mismatch"
    }
    if expected_aggregate_blocks != registry_aggregate_blocks:
        raise UnitValidationError(
            "Cross-workbook aggregate mismatch bindings differ from the explicit registry blocks."
        )

    blocked = [
        {
            "binding_key": row["binding_key"],
            "header_path": row["header_path"],
            "reason": row["binding_status"],
        }
        for row in rows
        if row["binding_status"].startswith("Blocked:")
        or row["binding_status"].startswith("Unresolved")
    ]
    blocked_by_status = {}
    for row in rows:
        if row["binding_status"].startswith("Blocked:") or row["binding_status"].startswith(
            "Unresolved"
        ):
            status = row["binding_status"]
            blocked_by_status[status] = blocked_by_status.get(status, 0) + 1
    expected_blocked_by_status = {
        "Blocked: source header/value mismatch": 72,
        "Blocked: cross-workbook aggregate mismatch": 24,
        "Blocked: denominator unresolved": 2,
    }
    if blocked_by_status != expected_blocked_by_status:
        raise UnitValidationError(
            "Blocked binding counts differ from the source audit: "
            f"{blocked_by_status}"
        )

    outcomes = [
        {
            "binding_key": row["binding_key"],
            "header_path": row["header_path"],
            "value_type": row["value_type"],
            "unit": row["unit"],
            "unit_status": row["unit_status"],
            "binding_status": row["binding_status"],
        }
        for row in sorted(flagged, key=lambda item: item["binding_key"])
    ]
    return {
        "status": "passed_with_explicit_omissions" if blocked else "passed",
        "source_sha256": {path.name: digest for path, digest in SOURCE_HASHES.items()},
        "summary": {
            "originally_flagged_bindings": len(flagged),
            "resolved_as_counts": len(counts),
            "verified_percent_bindings": len(rates),
            "verified_currency_bindings": len(currencies),
            "verified_source_denominators": source_checks,
            "blocked_bindings": blocked,
        },
        "binding_outcomes": outcomes,
    }


def main() -> int:
    try:
        report = validate_indicator_units()
    except (OSError, SourceIntegrityError, SourceLoadError, UnitValidationError) as error:
        print(f"Indicator unit validation failed: {error}", file=sys.stderr)
        return 1
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    summary = report["summary"]
    print(
        f"Verified source units and scales for {summary['originally_flagged_bindings']} "
        f"originally flagged bindings; {len(summary['blocked_bindings'])} bindings "
        "remain explicitly blocked or unresolved."
    )
    print(f"Validation report: {REPORT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
