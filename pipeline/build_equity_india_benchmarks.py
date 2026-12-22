"""Reconcile same-measure India benchmarks without modifying source workbooks."""

import argparse
import csv
import json
import math
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import column_index_from_string

if __package__:
    from .build_equity_bottom_ten import district_aliases
    from .source_integrity import SOURCE_HASHES, WB_IN, WB_UP, run_with_source_integrity
else:
    from build_equity_bottom_ten import district_aliases
    from source_integrity import SOURCE_HASHES, WB_IN, WB_UP, run_with_source_integrity

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "src" / "data" / "generated" / "equity-india-benchmarks.json"

# Two terms mean the first reported percentage minus the second, in percentage points.
BINDINGS = {
    "L1": [(41, "B")], "L2": [(41, "O")],
    "L3": [(42, "B")], "L4": [(42, "O")],
    "L5": [(43, "B")], "L6": [(43, "O")],
    "L7": [(45, "F")], "L8": [(45, "N")], "L9": [(45, "Z")],
    "L10": [(43, "B"), (41, "B")], "L11": [(43, "O"), (41, "O")],
    "G1": [(42, "D")], "G2": [(42, "Q")],
    "G3": [(43, "D")], "G4": [(43, "Q")],
    "G5": [(42, "D"), (42, "C")], "G6": [(42, "Q"), (42, "P")],
    "G7": [(43, "D"), (43, "C")], "G8": [(43, "Q"), (43, "P")],
    "G9": [(43, "E")], "G10": [(43, "R")],
    "G11": [(43, "E"), (43, "F")], "G12": [(43, "R"), (43, "S")],
    "G13": [(42, "L")], "G14": [(42, "Y")],
    "G15": [(43, "L")], "G16": [(43, "Y")],
    "G17": [(43, "L"), (43, "N")], "G18": [(43, "Y"), (43, "AA")],
    "S1": [(41, "G")], "S2": [(41, "T")],
    "S3": [(42, "G")], "S4": [(42, "T")],
    "S5": [(43, "G")], "S6": [(43, "T")],
    "S7": [(41, "G"), (41, "J")], "S8": [(41, "T"), (41, "W")],
    "S9": [(42, "G"), (42, "J")], "S10": [(42, "T"), (42, "W")],
    "S11": [(43, "G"), (43, "J")], "S12": [(43, "T"), (43, "W")],
    "S13": [(43, "I"), (43, "J")], "S14": [(43, "V"), (43, "W")],
    "C5": [(43, "G")], "C6": [(43, "T")],
    "C7": [(43, "G"), (43, "J")], "C8": [(43, "T"), (43, "W")],
    "T1": [(31, "D")], "T2": [(31, "C")],
    "T3": [(31, "V")], "T4": [(31, "T")], "T5": [(31, "U")],
    "T6": [(31, "AN")], "T7": [(31, "AL")], "T8": [(31, "AM")],
    "D1": [(30, "V")], "D2": [(30, "T")], "D3": [(30, "U")],
    "D4": [(30, "BF")], "D5": [(30, "BD")], "D6": [(30, "BE")],
}


def calculate(values):
    if not values or len(values) > 2:
        raise ValueError("Expected one direct value or two difference terms.")
    if any(type(value) not in (int, float) or not math.isfinite(value) for value in values):
        raise ValueError(f"Benchmark requires reported numeric values, found {values!r}.")
    return values[0] if len(values) == 1 else values[0] - values[1]


def require_equal(actual, expected, context):
    if actual == expected and type(actual) is type(expected):
        return
    if (
        type(actual) in (int, float) and type(expected) in (int, float)
        and math.isclose(actual, expected, rel_tol=0, abs_tol=1e-8)
    ):
        return
    raise ValueError(f"{context}: source {actual!r} differs from snapshot {expected!r}.")


def read_csv(name):
    with (ROOT / "memory-bank" / "Data" / name).open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def one_row(rows, predicate, context):
    matches = [(index, row) for index, row in enumerate(rows, 1) if predicate(row)]
    if len(matches) != 1:
        raise ValueError(f"{context}: expected one row, found {len(matches)}.")
    return matches[0]


def extract(india_path, district_path):
    registry = read_csv("indicator-registry.csv")
    inventory = read_csv("table-inventory.csv")
    aliases = {name.strip().casefold(): value for name, value in district_aliases().items()}
    snapshot = json.loads((OUTPUT.parent / "equity-bottom-ten.json").read_text(encoding="utf-8"))
    india = load_workbook(india_path, read_only=True, data_only=True)
    try:
        district = load_workbook(district_path, read_only=True, data_only=True)
        try:
            index = list(india["Table Index"].values)
            sheets = {}
            for table in sorted({term[0] for terms in BINDINGS.values() for term in terms}):
                sheet = f"Tab-{table}"
                national_rows = list(india[sheet].values)
                district_rows = list(district[sheet].values)
                for workbook, rows in (("WB-IN", national_rows), ("WB-UP", district_rows)):
                    records = [r for r in inventory if r["workbook_code"] == workbook and r["sheet"] == sheet]
                    if len(records) != 1 or rows[0][0] != records[0]["sheet_title_A1"]:
                        raise ValueError(f"{workbook} {sheet}: worksheet title changed.")
                    if workbook == "WB-IN":
                        _, index_row = one_row(index, lambda r: str(r[0]) == str(table), sheet)
                        if index_row[1] != records[0]["index_title"]:
                            raise ValueError(f"{sheet}: Table Index title changed.")
                national_row, national = one_row(national_rows, lambda r: r[0] == "India", sheet)
                _, national_up = one_row(national_rows, lambda r: r[0] == "Uttar Pradesh", sheet)
                _, district_up = one_row(
                    district_rows,
                    lambda r: r[:2] == ("Uttar Pradesh", "Uttar Pradesh"),
                    sheet,
                )
                values = {}
                for row in district_rows:
                    label = row[1]
                    if isinstance(label, str) and label.strip().casefold() in aliases:
                        district_id = aliases[label.strip().casefold()]
                        if district_id in values:
                            raise ValueError(f"{sheet}: duplicate district {district_id}.")
                        values[district_id] = row
                if set(values) != set(aliases.values()):
                    raise ValueError(f"{sheet}: incomplete canonical district coverage.")
                sheets[table] = (national_row, national, national_up, district_up, values)

            benchmarks = []
            for indicator in snapshot["indicators"]:
                code = indicator["code"]
                if code not in BINDINGS:
                    continue
                terms = BINDINGS[code]
                expected_unit = "percent" if len(terms) == 1 else "percentage points"
                if indicator["unit"] != expected_unit:
                    raise ValueError(f"{code}: incompatible benchmark unit.")
                sources, state_values, local_state_values, district_terms, periods = [], [], [], [], set()
                for table, column in terms:
                    sheet = f"Tab-{table}"
                    key = f"WB-IN!{sheet}!{column}"
                    bindings = [r for r in registry if r["binding_key"] == key]
                    if len(bindings) != 1:
                        raise ValueError(f"{key}: missing or duplicate registry binding.")
                    binding = bindings[0]
                    matches = [
                        r for r in registry
                        if r["workbook_code"] == "WB-UP" and r["sheet"] == sheet
                        and r["indicator_id"] == binding["indicator_id"]
                        and r["reference_period"] == binding["reference_period"]
                        and r["unit"] == binding["unit"]
                        and r["binding_status"] == "Resolved from header path"
                    ]
                    # Tab-45's registry says count; retain it and the heading's inferred-percent status.
                    if (
                        binding["binding_status"] != "Resolved from header path"
                        or binding["unit"] != ("count" if table == 45 else "percent")
                        or len(matches) != 1
                    ):
                        raise ValueError(f"{key}: incompatible or ambiguous district binding.")
                    period = "Assessment 2024" if table >= 41 else "2025-26"
                    label = "PARAKH RS 2024" if table >= 41 else "UDISE+ 2025-26"
                    if not binding["reference_period"].startswith(period) or indicator["source_label"] != label:
                        raise ValueError(f"{code}: source period mismatch.")
                    periods.add(period)
                    row, national, national_up, district_up, values = sheets[table]
                    national_column = column_index_from_string(column) - 1
                    local_column = column_index_from_string(matches[0]["column"]) - 1
                    sources.append({
                        "binding_key": key, "cell": f"{sheet}!{column}{row}",
                        "value": national[national_column], "registry_unit": binding["unit"],
                    })
                    state_values.append(national_up[national_column])
                    local_state_values.append(district_up[local_column])
                    district_terms.append({d: r[local_column] for d, r in values.items()})
                if len(periods) != 1:
                    raise ValueError(f"{code}: mixed benchmark periods.")
                require_equal(calculate(state_values), indicator["up_value"], f"{code} WB-IN UP")
                require_equal(calculate(local_state_values), indicator["up_value"], f"{code} WB-UP UP")
                for district_id, entry in indicator["district_values"].items():
                    raw = [values[district_id] for values in district_terms]
                    value = raw[0] if len(raw) == 1 else calculate(raw)
                    require_equal(value, entry["value"], f"{code} {district_id}")
                benchmarks.append({
                    "code": code, "title": indicator["title"],
                    "source_label": indicator["source_label"], "unit": indicator["unit"],
                    "unit_status": indicator["unit_status"],
                    "up_value": indicator["up_value"],
                    "value": calculate([r["value"] for r in sources]),
                    "period": next(iter(periods)),
                    "calculation": "reported" if len(terms) == 1 else "difference",
                    "sources": sources,
                })
            if {r["code"] for r in benchmarks} != set(BINDINGS):
                raise ValueError("India benchmark codes differ from the equity snapshot.")
            return {
                "sources": [
                    {"workbook": code, "filename": path.name, "sha256": SOURCE_HASHES[path]}
                    for code, path in (("WB-IN", WB_IN), ("WB-UP", WB_UP))
                ],
                "benchmarks": benchmarks,
            }
        finally:
            district.close()
    finally:
        india.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source_directory", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    india_path = args.source_directory / WB_IN.name
    district_path = args.source_directory / WB_UP.name
    data = run_with_source_integrity(
        {india_path: SOURCE_HASHES[WB_IN], district_path: SOURCE_HASHES[WB_UP]},
        lambda: extract(india_path, district_path),
    )
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if OUTPUT.read_text(encoding="utf-8") != text:
            raise ValueError("India benchmark snapshot is stale.")
        print(f"Verified {len(data['benchmarks'])} India benchmarks against both source workbooks.")
    else:
        with OUTPUT.open("w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
        print(f"Wrote {len(data['benchmarks'])} reconciled India benchmarks to {OUTPUT.name}.")


if __name__ == "__main__":
    main()
