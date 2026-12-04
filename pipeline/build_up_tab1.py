"""Build verified Uttar Pradesh district data for Tab-1 (school distribution by level).

Reads the immutable UP district workbook read-only, checks both source workbooks before
and after processing, reconciles the workbook's own totals and percentages, and writes
derived JSON.
Marker tokens are kept raw and never coerced to zero.

Run from the project root: py -3.11 pipeline\\build_up_tab1.py
"""
import json
import sys
from pathlib import Path

import openpyxl

if __package__:
    from .source_integrity import SOURCE_HASHES, WB_UP, SourceIntegrityError, run_with_source_integrity
else:
    from source_integrity import SOURCE_HASHES, WB_UP, SourceIntegrityError, run_with_source_integrity

ROOT = Path(__file__).resolve().parent.parent
WORKBOOK = WB_UP
WORKBOOK_SHA256 = SOURCE_HASHES[WORKBOOK]
OUTPUT = ROOT / "src" / "data" / "generated" / "up-tab1.json"
SHEET = "Tab-1"
LEVELS = ["Primary", "Upper Primary", "Secondary", "Higher Secondary"]
# Column indexes from the verified header rows (rows 2-3 of Tab-1).
MGMT_COUNTS, MGMT_TOTAL, MGMT_PCTS = range(3, 7), 7, range(8, 12)
GOVT_COUNTS, GOVT_TOTAL, GOVT_PCTS = range(12, 16), 16, range(17, 21)
EXPECTED_DISTRICTS = 75
def is_number(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def read_rows():
    workbook = openpyxl.load_workbook(WORKBOOK, read_only=True, data_only=True)
    try:
        return [list(row) for row in workbook[SHEET].iter_rows(values_only=True)]
    finally:
        workbook.close()


def district_record(row):
    def block(count_cols, total_col, pct_cols):
        counts = {lvl: row[c] for lvl, c in zip(LEVELS, count_cols)}
        pcts = {lvl: row[c] for lvl, c in zip(LEVELS, pct_cols)}
        return {"counts": counts, "total": row[total_col], "percentages": pcts}

    return {
        "state": row[0],
        "district": row[1],
        "aspirational": row[2] == "Yes",
        "allManagement": block(MGMT_COUNTS, MGMT_TOTAL, MGMT_PCTS),
        "stateGovernment": block(GOVT_COUNTS, GOVT_TOTAL, GOVT_PCTS),
    }


def check_block(name, block, errors):
    counts = list(block["counts"].values())
    total = block["total"]
    if all(is_number(v) for v in counts) and is_number(total):
        if sum(counts) != total:
            errors.append(f"{name}: level counts sum {sum(counts)} != total {total}")
        for lvl, pct in block["percentages"].items():
            if is_number(pct) and total and abs(block["counts"][lvl] / total * 100 - pct) > 1e-6:
                errors.append(f"{name}: {lvl} percentage {pct} does not match count/total")


def build_payload():
    rows = read_rows()
    state_row = next((r for r in rows if r[0] == "Uttar Pradesh" and r[1] == "Uttar Pradesh"), None)
    district_rows = [r for r in rows[4:] if r[0] == "Uttar Pradesh" and r[1] not in (None, "Uttar Pradesh")]
    if state_row is None:
        print("State row not found in Tab-1.", file=sys.stderr)
        return None

    records = [district_record(r) for r in district_rows]
    state = district_record(state_row)
    errors = []
    if len(records) != EXPECTED_DISTRICTS:
        errors.append(f"expected {EXPECTED_DISTRICTS} districts, found {len(records)}")
    names = [r["district"] for r in records]
    if len(set(names)) != len(names):
        errors.append("duplicate district names")

    for rec in records + [state]:
        label = f"{rec['district']}"
        check_block(f"{label} all management", rec["allManagement"], errors)
        check_block(f"{label} state government", rec["stateGovernment"], errors)

    for key in ("allManagement", "stateGovernment"):
        for lvl in LEVELS:
            district_sum = sum(r[key]["counts"][lvl] for r in records)
            state_value = state[key]["counts"][lvl]
            if district_sum != state_value:
                errors.append(f"{key} {lvl}: districts sum {district_sum} != state {state_value}")
        district_total = sum(r[key]["total"] for r in records)
        if district_total != state[key]["total"]:
            errors.append(f"{key} total: districts sum {district_total} != state {state[key]['total']}")

    if errors:
        print(f"RECONCILIATION FAILED: {len(errors)} issue(s). Nothing was written.", file=sys.stderr)
        for err in errors:
            print(f" - {err}", file=sys.stderr)
        return None

    return {
        "source": {
            "file": WORKBOOK.name,
            "sha256": WORKBOOK_SHA256,
            "sheet": SHEET,
            "title": str(rows[0][0]),
        },
        "levels": LEVELS,
        "state": state,
        "districts": sorted(records, key=lambda r: r["district"]),
        "reconciliation": "All district counts and totals sum to the workbook state row; percentages match count/total.",
    }


def main():
    try:
        payload = run_with_source_integrity(SOURCE_HASHES, build_payload)
    except SourceIntegrityError as error:
        print(f"Source hash verification failed; nothing was written: {error}", file=sys.stderr)
        return 1
    if payload is None:
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"Wrote {OUTPUT} with {len(payload['districts'])} districts and reconciliation passed.")
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
