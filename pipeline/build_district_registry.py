"""Build the canonical district registry from the verified WB-UP Tab-1 dataset."""

import csv
import json
import re
import sys
import unicodedata
from pathlib import Path

if __package__:
    from .source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceLoadError
else:
    from source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceLoadError

ROOT = Path(__file__).resolve().parent.parent
TAB1_INPUT = ROOT / "src" / "data" / "generated" / "up-tab1.json"
ALIAS_INPUT = ROOT / "memory-bank" / "Data" / "district-aliases.csv"
OUTPUT = ROOT / "src" / "data" / "generated" / "district-registry.json"
WB_UP = next(path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_"))
EXPECTED_DISTRICTS = 75
CANONICAL_MATCH = "Canonical (Tab-1 label)"


def _district_id(label: str) -> str:
    normalized = unicodedata.normalize("NFKD", label).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", normalized.lower())).strip("-")
    if not slug:
        raise SourceLoadError(f"District label cannot produce an internal ID: {label!r}")
    return f"dist-{slug}"


def _read_alias_rows():
    with ALIAS_INPUT.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def _build_registry(tab1_payload, alias_rows):
    source = tab1_payload.get("source", {})
    expected_hash = SOURCE_HASHES[WB_UP]
    if (
        source.get("file") != WB_UP.name
        or source.get("sha256") != expected_hash
        or source.get("sheet") != "Tab-1"
    ):
        raise SourceLoadError("Tab-1 dataset provenance does not match the verified WB-UP source.")

    districts = tab1_payload.get("districts")
    if not isinstance(districts, list) or len(districts) != EXPECTED_DISTRICTS:
        count = len(districts) if isinstance(districts, list) else "missing"
        raise SourceLoadError(f"Expected {EXPECTED_DISTRICTS} Tab-1 districts, found {count}.")

    labels = []
    records = []
    for row in districts:
        label = row.get("district") if isinstance(row, dict) else None
        if not isinstance(label, str) or not label or label != label.strip():
            raise SourceLoadError(f"Invalid canonical district label: {label!r}")
        if label == "Uttar Pradesh":
            raise SourceLoadError("The UP aggregate row cannot be included as a district.")
        district_id = _district_id(label)
        labels.append(label)
        records.append({
            "district_id": district_id,
            "canonical_label": label,
            "source_label": label,
            "source_workbook": "WB-UP",
            "source_sheet": "Tab-1",
        })

    if len(set(labels)) != EXPECTED_DISTRICTS:
        raise SourceLoadError("Tab-1 contains duplicate canonical district labels.")
    ids = [record["district_id"] for record in records]
    if len(set(ids)) != EXPECTED_DISTRICTS:
        raise SourceLoadError("Canonical district labels produce duplicate internal IDs.")

    aliases = [
        row for row in alias_rows
        if row.get("match_type") == CANONICAL_MATCH
    ]
    alias_by_label = {}
    for row in aliases:
        label = row.get("canonical_label")
        if not label or label in alias_by_label:
            raise SourceLoadError("Canonical district aliases contain a missing or duplicate label.")
        alias_by_label[label] = row.get("district_id")
    if set(alias_by_label) != set(labels):
        raise SourceLoadError("Canonical alias labels do not match the 75 Tab-1 districts.")
    for record in records:
        if alias_by_label[record["canonical_label"]] != record["district_id"]:
            raise SourceLoadError(
                f"Canonical ID mismatch for {record['canonical_label']!r}."
            )

    return {
        "source": {
            "file": source["file"],
            "sha256": source["sha256"],
            "sheet": source["sheet"],
            "district_name_column": "B",
        },
        "district_count": EXPECTED_DISTRICTS,
        "districts": sorted(records, key=lambda record: record["canonical_label"]),
    }


def build_registry():
    tab1_payload = json.loads(TAB1_INPUT.read_text(encoding="utf-8"))
    return _build_registry(tab1_payload, _read_alias_rows())


def main():
    try:
        payload = run_with_source_integrity(SOURCE_HASHES, build_registry)
    except (SourceIntegrityError, SourceLoadError, OSError, json.JSONDecodeError) as error:
        print(f"District registry generation failed; no output was written: {error}", file=sys.stderr)
        return 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Wrote {OUTPUT} with {payload['district_count']} canonical districts.")
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
