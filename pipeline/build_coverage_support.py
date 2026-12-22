"""Build UI-facing table support metadata from the canonical catalogues."""

import csv
import hashlib
import json
import sys
from pathlib import Path

if __package__:
    from .source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceLoadError
else:
    from source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceLoadError

ROOT = Path(__file__).resolve().parent.parent
COVERAGE_INPUT = ROOT / "memory-bank" / "Data" / "coverage-matrix.csv"
INVENTORY_INPUT = ROOT / "memory-bank" / "Data" / "table-inventory.csv"
OUTPUT = ROOT / "data" / "generated" / "coverage-support.json"
REQUIRED_COVERAGE_FIELDS = (
    "coverage_id",
    "workbook_code",
    "sheet",
    "source_family",
    "reference_period",
    "geographic_grain",
    "up_state_row_present",
    "district_support",
    "history_support",
    "missing_marker_tokens",
    "limitations",
)


def _read_csv(path, required_fields):
    with path.open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames is None or not set(required_fields).issubset(reader.fieldnames):
            raise SourceLoadError(f"{path.name} is missing required columns.")
        return list(reader)


def _table_key(row):
    return row.get("workbook_code"), row.get("sheet")


def _build_support_payload(coverage_rows, inventory_rows, coverage_sha256):
    if not coverage_rows:
        raise SourceLoadError("Coverage matrix is empty.")

    inventory_by_key = {}
    for row in inventory_rows:
        key = _table_key(row)
        if not all(key) or key in inventory_by_key:
            raise SourceLoadError(f"Table inventory has a missing or duplicate table key: {key!r}.")
        inventory_by_key[key] = row

    records = []
    seen_coverage_ids = set()
    seen_table_keys = set()
    for row in coverage_rows:
        missing = [field for field in REQUIRED_COVERAGE_FIELDS if not row.get(field)]
        if missing:
            raise SourceLoadError(
                f"Coverage row {_table_key(row)!r} is missing values for {', '.join(missing)}."
            )
        key = _table_key(row)
        coverage_id = row["coverage_id"]
        if key in seen_table_keys or coverage_id in seen_coverage_ids:
            raise SourceLoadError(f"Coverage matrix has a duplicate table or ID: {key!r}.")
        seen_table_keys.add(key)
        seen_coverage_ids.add(coverage_id)

        inventory = inventory_by_key.get(key)
        if inventory is None:
            raise SourceLoadError(f"Coverage table {key!r} is absent from the table inventory.")
        for field in ("source_family", "reference_period", "geographic_grain"):
            if row[field] != inventory.get(field):
                raise SourceLoadError(
                    f"{key!r}: coverage {field} does not match the table inventory."
                )

        state_row = row["up_state_row_present"]
        if state_row not in ("Yes", "No"):
            raise SourceLoadError(f"{key!r}: invalid UP state row flag {state_row!r}.")
        district_decision = row["district_support"]
        if district_decision.startswith("Yes:"):
            district_supported = True
        elif district_decision.startswith("No:"):
            district_supported = False
        else:
            raise SourceLoadError(f"{key!r}: invalid district support decision.")

        history_decision = row["history_support"]
        if history_decision.startswith("Multi-year"):
            history_supported = True
            history_status = "multi_period"
        elif history_decision.startswith("Single"):
            history_supported = False
            history_status = "single_period_only"
        else:
            raise SourceLoadError(f"{key!r}: invalid history support decision.")

        records.append({
            "coverage_id": coverage_id,
            "workbook_code": row["workbook_code"],
            "sheet": row["sheet"],
            "state": {
                "source_row_present": state_row == "Yes",
                "status": (
                    "candidate_requires_binding_verification"
                    if state_row == "Yes"
                    else "absent"
                ),
            },
            "district": {
                "supported_at_source_grain": district_supported,
                "status": "supported" if district_supported else "unsupported",
                "reason": district_decision,
            },
            "history": {
                "supports_multiple_periods": history_supported,
                "status": history_status,
                "classification": history_decision,
            },
            "filters": {
                "table_metadata": {
                    "source_family": row["source_family"],
                    "reference_period": row["reference_period"],
                    "geographic_grain": row["geographic_grain"],
                },
                "dimension_combinations": "not_certified_by_coverage_matrix",
                "reject_unlisted_combinations": True,
            },
            "missing_marker_tokens": row["missing_marker_tokens"],
            "limitations": row["limitations"],
        })

    if seen_table_keys != set(inventory_by_key):
        missing = sorted(set(inventory_by_key) - seen_table_keys)
        extra = sorted(seen_table_keys - set(inventory_by_key))
        raise SourceLoadError(
            f"Coverage/inventory table sets differ; missing={missing}, extra={extra}."
        )

    return {
        "status": "passed",
        "schema_version": 1,
        "source_hashes": {path.name: digest for path, digest in SOURCE_HASHES.items()},
        "coverage_matrix_sha256": coverage_sha256,
        "coverage_count": len(records),
        "coverage": records,
    }


def build_support_payload():
    coverage_rows = _read_csv(COVERAGE_INPUT, REQUIRED_COVERAGE_FIELDS)
    inventory_rows = _read_csv(
        INVENTORY_INPUT,
        ("workbook_code", "sheet", "source_family", "reference_period", "geographic_grain"),
    )
    coverage_sha256 = hashlib.sha256(COVERAGE_INPUT.read_bytes()).hexdigest().upper()
    return _build_support_payload(coverage_rows, inventory_rows, coverage_sha256)


def main():
    try:
        payload = run_with_source_integrity(SOURCE_HASHES, build_support_payload)
    except (SourceIntegrityError, SourceLoadError, OSError, csv.Error) as error:
        print(f"Coverage support generation failed; no output was written: {error}", file=sys.stderr)
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    unsupported = sum(not row["district"]["supported_at_source_grain"] for row in payload["coverage"])
    print(
        f"Wrote {OUTPUT} with {payload['coverage_count']} tables; "
        f"{unsupported} do not support district observations."
    )
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
