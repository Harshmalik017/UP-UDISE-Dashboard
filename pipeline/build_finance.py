"""Publish every PAB worksheet cell from the immutable equity workbook."""

import argparse
import json
import math
from pathlib import Path

from openpyxl import load_workbook

if __package__:
    from .build_equity_bottom_ten import SOURCE_FILE, SOURCE_HASH
    from .source_integrity import run_with_source_integrity
else:
    from build_equity_bottom_ten import SOURCE_FILE, SOURCE_HASH
    from source_integrity import run_with_source_integrity

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "src" / "data" / "generated" / "finance.json"
SHEETS = {
    "PAB_Overview": ("2025-26", "Budget overview", [(4, 8), (11, 16), (19, 24), (26, 30)]),
    "PAB_Components": ("2025-26", "Major components", [(4, 18)]),
    "PAB_Equity_Lines": ("2025-26", "Equity activity lines", [(4, 41)]),
    "PAB_Spillover_Key": ("2025-26", "Spill-over and surrender", [(4, 36)]),
    "PAB26_Overview": ("2026-27", "Budget overview", [(5, 9), (14, 20), (23, 29), (33, 38)]),
    "PAB26_Components": ("2026-27", "Major components", [(4, 18)]),
    "PAB26_SubComponents": ("2026-27", "Sub-components", [(5, 53), (56, 96)]),
    "PAB26_Equity_Lines": ("2026-27", "Equity activity lines", [(4, 39)]),
    "PAB26_Spillover_Progress": ("2026-27", "Progress on earlier works", [(4, 28)]),
    "PAB26_Key_Issues": ("2026-27", "Key issues and directions", [(4, 25)]),
    "PAB26_District_Alloc": ("2026-27", "District allocations and targeting", [(4, 81), (85, 97)]),
    "Equity_PAB_Linkage": ("Equity linkage", "Equity findings and planning", [(4, 20)]),
}
FORMATS = {"General", "#,##0", "#,##0.00", "0", "0.0", "0.00", "0.0%", r"\+0.00;\-0.00"}


def extract_sheet(formulas, cached, group, label, tables):
    rows = []
    for row_number, (source_row, value_row) in enumerate(
        zip(formulas.iter_rows(), cached.iter_rows(), strict=True), 1
    ):
        cells = []
        for source, value in zip(source_row, value_row, strict=True):
            if source.value is None:
                continue
            if source.data_type == "e" or value.data_type == "e":
                raise ValueError(f"{formulas.title}!{source.coordinate}: Excel error.")
            if source.number_format not in FORMATS:
                raise ValueError(f"{formulas.title}!{source.coordinate}: unsupported number format.")
            raw = value.value
            if not isinstance(raw, (str, int, float, type(None))):
                raise ValueError(f"{formulas.title}!{source.coordinate}: unsupported cell type.")
            if isinstance(raw, float) and not math.isfinite(raw):
                raise ValueError(f"{formulas.title}!{source.coordinate}: non-finite value.")
            cells.append({
                "column": source.column_letter,
                "value": raw,
                "format": source.number_format,
                "formula": source.value if source.data_type == "f" else None,
            })
        if cells:
            rows.append({"number": row_number, "cells": cells})
    for header, end in tables:
        if not any(row["number"] == header for row in rows) or end > formulas.max_row:
            raise ValueError(f"{formulas.title}: table boundaries changed.")
    return {
        "name": formulas.title,
        "group": group,
        "label": label,
        "column_count": formulas.max_column,
        "tables": [{"header": header, "end": end} for header, end in tables],
        "rows": rows,
    }


def extract(path):
    formulas = load_workbook(path, read_only=True, data_only=False)
    cached = load_workbook(path, read_only=True, data_only=True)
    try:
        names = [name for name in formulas.sheetnames if "PAB" in name.upper()]
        if names != list(SHEETS):
            raise ValueError(f"PAB worksheet inventory changed: {names!r}")
        return {
            "schema_version": 1,
            "source": {"file": SOURCE_FILE, "sha256": SOURCE_HASH},
            "sheets": [
                extract_sheet(formulas[name], cached[name], *SHEETS[name])
                for name in names
            ],
        }
    finally:
        formulas.close()
        cached.close()


def publication_bytes(path):
    return run_with_source_integrity(
        {path: SOURCE_HASH},
        lambda: (json.dumps(extract(path), ensure_ascii=True, indent=2, allow_nan=False) + "\n").encode(),
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    if args.source.name != SOURCE_FILE:
        parser.error(f"Expected source filename: {SOURCE_FILE}")
    contents = publication_bytes(args.source)
    if args.check:
        if OUTPUT.read_bytes() != contents:
            raise SystemExit("Finance publication is stale; run the extractor without --check.")
        print("Finance publication matches all 12 hash-verified source worksheets.")
    else:
        OUTPUT.write_bytes(contents)
        print(f"Published all 12 PAB worksheets to {OUTPUT.relative_to(ROOT)}.")


if __name__ == "__main__":
    main()
