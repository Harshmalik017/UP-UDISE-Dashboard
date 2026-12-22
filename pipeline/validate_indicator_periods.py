"""Validate source-aware periods against the catalogues and source titles.

Usage: py -3.11 pipeline\\validate_indicator_periods.py
"""
import collections
import csv
import json
import re
from pathlib import Path

from openpyxl import load_workbook

if __package__:
    from .source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
else:
    from source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "memory-bank" / "Data"
REGISTRY = DATA / "indicator-registry.csv"
INVENTORY = DATA / "table-inventory.csv"
COVERAGE = DATA / "coverage-matrix.csv"
REPORT = ROOT / "data" / "reports" / "indicator-period-validation.json"
BASELINE_BINDING_COUNT = 3847
BASELINE_TABLE_COUNT = 104
TAB40A_WORKBOOK = next(
    path for path in SOURCE_HASHES if path.name.startswith("Tables_Education_Indicators_India_States")
)


class PeriodValidationError(RuntimeError):
    pass


def _read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def _unique_sheet_rows(rows, label):
    indexed = {}
    for row in rows:
        key = (row["workbook_code"], row["sheet"])
        if key in indexed:
            raise PeriodValidationError(f"{label} contains duplicate sheet record {key}.")
        indexed[key] = row
    return indexed


def inspect_tab40a_source():
    workbook = load_workbook(TAB40A_WORKBOOK, read_only=True, data_only=False)
    try:
        sheet = workbook["Tab-40a"]
        title = str(sheet["A1"].value or "")
        header_values = [
            str(value)
            for row in sheet.iter_rows(min_row=1, max_row=4, values_only=True)
            for value in row
            if value is not None
        ]
    finally:
        workbook.close()

    periods = sorted({
        period
        for value in header_values
        for period in re.findall(r"\b(?:19|20)\d{2}[-–/](?:19|20)?\d{2}\b", value)
    })
    if "2022-23" not in title or periods != ["2022-23"]:
        raise PeriodValidationError(
            f"Tab-40a title/header periods are not a single 2022-23 period: {periods}."
        )
    return {"title": title, "header_periods": periods}


def audit_periods(registry, inventory, coverage, tab40a_source, expected_binding_count=None):
    inventory_by_sheet = _unique_sheet_rows(inventory, "Table inventory")
    coverage_by_sheet = _unique_sheet_rows(coverage, "Coverage matrix")
    inventory_sheets = set(inventory_by_sheet)
    if inventory_sheets != set(coverage_by_sheet):
        raise PeriodValidationError("Inventory and coverage matrix sheet sets differ.")
    if expected_binding_count is not None and len(registry) != expected_binding_count:
        raise PeriodValidationError(
            f"Expected {expected_binding_count} registry bindings, found {len(registry)}."
        )
    registry_sheets = {(row["workbook_code"], row["sheet"]) for row in registry}
    if registry_sheets != inventory_sheets:
        raise PeriodValidationError(
            "Registry sheet set does not match the table inventory "
            f"({len(inventory_sheets - registry_sheets)} missing, "
            f"{len(registry_sheets - inventory_sheets)} extra)."
        )

    periods_by_id = collections.defaultdict(set)
    bindings_by_family = collections.Counter()
    period_mismatches = []
    for row in registry:
        if not row["reference_period"].strip():
            raise PeriodValidationError(f"Missing period for {row['binding_key']}.")
        key = (row["workbook_code"], row["sheet"])
        if key not in inventory_by_sheet or key not in coverage_by_sheet:
            raise PeriodValidationError(f"No inventory/coverage period for {key}.")
        expected = inventory_by_sheet[key]["reference_period"]
        covered = coverage_by_sheet[key]["reference_period"]
        if row["reference_period"] != expected or row["reference_period"] != covered:
            period_mismatches.append(row["binding_key"])
        periods_by_id[row["indicator_id"]].add(row["reference_period"])
        bindings_by_family[row["source_family"]] += 1

    if period_mismatches:
        raise PeriodValidationError(
            f"{len(period_mismatches)} registry periods disagree with inventory/coverage."
        )
    multi_period_ids = [key for key, periods in periods_by_id.items() if len(periods) > 1]
    if multi_period_ids:
        raise PeriodValidationError(
            f"{len(multi_period_ids)} indicator IDs span multiple reference periods."
        )

    family_checks = {
        "UDISE+ core": lambda period: period == "2025-26",
        "CAMS background survey": lambda period: period == "2022-23",
        "CMS household survey": lambda period: period.startswith("Survey 2025"),
        "District PGI": lambda period: all(
            year in period for year in ("2022-23", "2023-24", "2024-25", "2025-26")
        ),
        "PARAKH Rashtriya Sarvekshan": lambda period: (
            period.startswith("Assessment 2024 (not 2025-26;")
        ),
        "Government education expenditure (percentage)": lambda period: (
            "2005-06" in period and "2025-26" in period and "RE/BE" in period
        ),
    }
    for family, check in family_checks.items():
        for row in registry:
            if row["source_family"] == family and not check(row["reference_period"]):
                raise PeriodValidationError(
                    f"Unexpected period for {family} binding {row['binding_key']}."
                )

    tab40a = [
        row for row in registry
        if row["workbook_code"] == "WB-IN" and row["sheet"] == "Tab-40a"
    ]
    inventory_tab40a = inventory_by_sheet.get(("WB-IN", "Tab-40a"))
    coverage_tab40a = coverage_by_sheet.get(("WB-IN", "Tab-40a"))
    if tab40a and (
        len(tab40a) != 11
        or any(row["reference_period"] != "2022-23" for row in tab40a)
        or not inventory_tab40a
        or inventory_tab40a["reference_period"] != "2022-23"
        or not coverage_tab40a
        or coverage_tab40a["reference_period"] != "2022-23"
        or coverage_tab40a["history_support"] != "Single period"
        or tab40a_source["header_periods"] != ["2022-23"]
    ):
        raise PeriodValidationError("Tab-40a must be represented as a single 2022-23 period.")

    tab37 = [row for row in registry if row["sheet"] == "Tab-37"]
    if tab37 and (
        len(tab37) != 42
        or any(
            "2005-06" not in row["reference_period"]
            or "2025-26" not in row["reference_period"]
            for row in tab37
        )
        or not any("2024-25 (RE)" in row["header_path"] for row in tab37)
        or not any("2025-26 (BE)" in row["header_path"] for row in tab37)
    ):
        raise PeriodValidationError("Tab-37 period range or RE/BE qualifiers are incomplete.")

    period_counts = collections.Counter(row["reference_period"] for row in registry)
    return {
        "status": "passed",
        "registry_binding_count": len(registry),
        "table_inventory_count": len(inventory_by_sheet),
        "coverage_matrix_count": len(coverage_by_sheet),
        "distinct_indicator_id_count": len(periods_by_id),
        "distinct_reference_period_count": len(period_counts),
        "reference_period_binding_counts": dict(sorted(period_counts.items())),
        "bindings_by_source_family": dict(sorted(bindings_by_family.items())),
        "parakh_assessment_2024_binding_count": bindings_by_family[
            "PARAKH Rashtriya Sarvekshan"
        ],
        "tab37_percentage_binding_count": len(tab37),
        "tab40a_single_period_binding_count": len(tab40a),
        "tab40a_source_title": tab40a_source["title"] if tab40a else None,
        "tab40a_source_header_periods": tab40a_source["header_periods"] if tab40a else [],
        "registry_inventory_coverage_period_mismatches": len(period_mismatches),
        "indicator_ids_with_multiple_periods": len(multi_period_ids),
    }


def _audit_live_catalogues():
    registry = _read_csv(REGISTRY)
    inventory = _read_csv(INVENTORY)
    coverage = _read_csv(COVERAGE)
    if len(inventory) != BASELINE_TABLE_COUNT or len(coverage) != BASELINE_TABLE_COUNT:
        raise PeriodValidationError(
            f"Expected {BASELINE_TABLE_COUNT} inventory and coverage rows."
        )
    tab40a_source = inspect_tab40a_source()
    return audit_periods(
        registry,
        inventory,
        coverage,
        tab40a_source,
        expected_binding_count=BASELINE_BINDING_COUNT,
    )


def main() -> int:
    try:
        summary = run_with_source_integrity(SOURCE_HASHES, _audit_live_catalogues)
    except (OSError, KeyError, SourceIntegrityError, PeriodValidationError) as error:
        print(f"Indicator period validation failed: {error}")
        return 1

    summary["source_sha256"] = {
        path.name: digest for path, digest in SOURCE_HASHES.items()
    }
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(
        f"Period validation passed: {summary['registry_binding_count']} bindings, "
        f"{summary['distinct_reference_period_count']} period labels, "
        f"{summary['parakh_assessment_2024_binding_count']} PARAKH bindings labelled 2024."
    )
    print(f"Validation report: {REPORT.relative_to(ROOT)}")
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
