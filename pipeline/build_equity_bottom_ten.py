"""Publish the cached Bottom10_Lists rankings without changing the source workbook."""

import argparse
import csv
import json
import sys
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

if __package__:
    from .source_integrity import run_with_source_integrity
else:
    from source_integrity import run_with_source_integrity

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "src" / "data" / "generated" / "equity-bottom-ten.json"
SOURCE_FILE = "Uttar_Pradesh_District_Equity_Analysis_and_PAB_2025-26_2026-27_UNICEF_9th_Dec_2026.xlsx"
SOURCE_HASH = "8BA5F1CC4B0EAEA55FE2B833008AB264CD0FC0FC8EACFA1C1001CA5FCA093A26"
PARAMETERS = [
    "Learning",
    "Learning Gen Loc Mgmt",
    "Learning Social",
    "Transition",
    "Dropout Retention",
    "Gender",
    "SC",
    "Muslim Minority",
    "CWSN",
    "Infrastructure",
    "Digital",
    "Teachers",
    "Access ECCE Poverty",
]
SHEET_PARAMETERS = {
    "R01_Learning": PARAMETERS[0],
    "R02_Learning_Gen_Loc_Mgmt": PARAMETERS[1],
    "R03_Learning_Social": PARAMETERS[2],
    "R04_Transition": PARAMETERS[3],
    "R05_Dropout_Retention": PARAMETERS[4],
    "R06_Gender": PARAMETERS[5],
    "R07_SC": PARAMETERS[6],
    "R09_Muslim_Minority": PARAMETERS[7],
    "R10_CWSN": PARAMETERS[8],
    "R11_Infrastructure": PARAMETERS[9],
    "R12_Digital": PARAMETERS[10],
    "R13_Teachers": PARAMETERS[11],
    "R14_Access_ECCE_Poverty": PARAMETERS[12],
}
HEADERS = ["Sheet", "Code", "Indicator", "Worse when", "UP value"] + [
    f"#{rank}" for rank in range(1, 11)
]


def district_aliases():
    with (ROOT / "memory-bank" / "Data" / "district-aliases.csv").open(
        encoding="utf-8-sig", newline=""
    ) as handle:
        rows = list(csv.DictReader(handle))
    aliases = {}
    for row in rows:
        for label in (row["source_label"], row["canonical_label"]):
            previous = aliases.setdefault(label, row["district_id"])
            if previous != row["district_id"]:
                raise ValueError(f"Ambiguous district alias: {label!r}")
    return aliases


def parse_indicator(row, source_row, aliases):
    if len(row) != 15:
        raise ValueError(f"Bottom10_Lists row {source_row}: expected 15 columns.")
    sheet, code, title, worse_when, up_value, *names = row
    if not all(isinstance(value, str) and value for value in (sheet, code, title)):
        raise ValueError(f"Bottom10_Lists row {source_row}: missing indicator metadata.")
    if worse_when not in ("Lower", "Higher"):
        raise ValueError(f"{code}: unknown Worse when value {worse_when!r}.")
    if sheet == "R08_ST":
        return None
    if sheet not in SHEET_PARAMETERS:
        raise ValueError(f"Unmapped ranking sheet: {sheet!r}")
    if sheet == "R14_Access_ECCE_Poverty" and code not in {f"A{index}" for index in range(1, 8)}:
        raise ValueError(f"Unknown access indicator {code!r}.")
    parameter = SHEET_PARAMETERS[sheet]
    districts = []
    for rank, name in enumerate(names, 1):
        if name not in aliases:
            raise ValueError(f"{code} rank {rank}: unknown or missing district {name!r}.")
        districts.append({"district_id": aliases[name], "source_label": name})
    if len({district["district_id"] for district in districts}) != 10:
        raise ValueError(f"{code}: expected ten distinct districts.")
    return {
        "code": code,
        "parameter": parameter,
        "title": title,
        "worse_when": worse_when,
        "up_value": up_value,
        "source_sheet": sheet,
        "source_row": source_row,
        "districts": districts,
    }


def enrich_indicator(indicator, rows, aliases):
    code = indicator["code"]
    columns = [
        index for index, header in enumerate(rows[3])
        if isinstance(header, str) and header.startswith(f"{code}. ")
    ]
    if len(columns) != 1:
        raise ValueError(f"{code}: expected one matching value column.")
    column = columns[0]
    header = rows[3][column]
    if rows[4][column] != f"Worse when {indicator['worse_when'].upper()}":
        raise ValueError(f"{code}: ranking-sheet direction differs from Bottom10_Lists.")
    source_label = rows[5][column]
    if not isinstance(source_label, str) or not source_label:
        raise ValueError(f"{code}: missing source/period heading.")
    if "(pts)" in header:
        unit = "percentage points"
    elif "%" in header:
        unit = "percent"
    elif "PTR" in header or "ratio" in header or "schools per" in header:
        unit = "ratio/index"
    else:
        raise ValueError(f"{code}: unit is not explicit in the source heading.")
    values = {}
    state_values = []
    for row_index, row in enumerate(rows, 1):
        label = row[0]
        cell = f"{get_column_letter(column + 1)}{row_index}"
        if label == "Uttar Pradesh (state value)":
            state_values.append((row[column], cell))
        if label in aliases:
            district_id = aliases[label]
            if district_id in values:
                raise ValueError(f"{code}: duplicate source district {label!r}.")
            values[district_id] = (row[column], cell)
    if len(values) != 75 or len(state_values) != 1:
        raise ValueError(f"{code}: expected 75 source districts and one UP row.")
    if state_values[0][0] != indicator["up_value"]:
        raise ValueError(f"{code}: ranking-sheet UP value differs from Bottom10_Lists.")
    indicator.update({
        "source_label": source_label,
        "value_header": header,
        "unit": unit,
        "unit_status": "inferred_from_source_heading",
        "up_value_cell": state_values[0][1],
        "district_values": {
            district_id: {"value": value, "value_cell": cell}
            for district_id, (value, cell) in values.items()
        },
    })
    for district in indicator["districts"]:
        value, cell = values[district["district_id"]]
        district.update({"value": value, "value_cell": cell})
    return indicator


def build_payload(source):
    aliases = district_aliases()
    workbook = load_workbook(source, read_only=True, data_only=True)
    try:
        sheet = workbook["Bottom10_Lists"]
        rows = list(sheet.iter_rows(values_only=True))
        if list(rows[3]) != HEADERS:
            raise ValueError("Bottom10_Lists headers do not match the recorded contract.")
        if len(rows[4:]) != 128:
            raise ValueError("Expected 128 source indicator rows before excluding ST.")
        indicators = [
            indicator
            for index, row in enumerate(rows[4:], 5)
            if (indicator := parse_indicator(row, index, aliases)) is not None
        ]
        if (
            len(indicators) != 120
            or len({row["code"] for row in indicators}) != 120
            or {row["parameter"] for row in indicators} != set(PARAMETERS)
            or sum(row[0] == "R08_ST" for row in rows[4:]) != 8
        ):
            raise ValueError("Expected 120 distinct indicator codes in 13 parameters, excluding eight ST rows.")
        ranking_sheets = {
            name: list(workbook[name].iter_rows(values_only=True))
            for name in dict.fromkeys(row["source_sheet"] for row in indicators)
        }
        for indicator in indicators:
            enrich_indicator(indicator, ranking_sheets[indicator["source_sheet"]], aliases)
        return {
            "source": {
                "file": SOURCE_FILE,
                "sha256": SOURCE_HASH,
                "sheet": "Bottom10_Lists",
                "excluded_sheet": "R08_ST",
                "excluded_indicators": 8,
            },
            "parameters": PARAMETERS,
            "indicators": indicators,
        }
    finally:
        workbook.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workbook", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    try:
        payload = run_with_source_integrity(
            {args.workbook: SOURCE_HASH}, lambda: build_payload(args.workbook)
        )
        contents = json.dumps(payload, ensure_ascii=True, indent=2, allow_nan=False) + "\n"
        if args.check:
            if OUTPUT.read_text(encoding="utf-8") != contents:
                raise ValueError("Published bottom-ten data differs from the verified source.")
        else:
            OUTPUT.write_text(contents, encoding="utf-8", newline="\n")
    except (OSError, ValueError, KeyError, RuntimeError) as error:
        print(f"Equity bottom-ten publication failed: {error}", file=sys.stderr)
        return 1
    print("Verified 120 indicators, 13 parameters, 75 district values per indicator and ten districts per list; source hash unchanged.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
