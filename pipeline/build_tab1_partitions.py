"""Split the verified Tab-1 dataset into UP-only state and district partitions."""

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
TAB1_INPUT = ROOT / "src" / "data" / "generated" / "up-tab1.json"
DISTRICT_REGISTRY = ROOT / "src" / "data" / "generated" / "district-registry.json"
OUTPUTS = {
    "state": ROOT / "src" / "data" / "generated" / "partitions" / "school-profile" / "state" / "2025-26.json",
    "district": ROOT / "src" / "data" / "generated" / "partitions" / "school-profile" / "district" / "2025-26.json",
}
WB_UP = next(path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_"))
EXPECTED_DISTRICTS = 75


def _build_partitions(tab1_payload, district_registry):
    source = tab1_payload.get("source", {})
    if (
        source.get("file") != WB_UP.name
        or source.get("sha256") != SOURCE_HASHES[WB_UP]
        or source.get("sheet") != "Tab-1"
    ):
        raise SourceLoadError("Tab-1 input does not match the verified WB-UP source.")

    registry_source = district_registry.get("source", {})
    if (
        registry_source.get("file") != WB_UP.name
        or registry_source.get("sha256") != SOURCE_HASHES[WB_UP]
        or registry_source.get("sheet") != "Tab-1"
    ):
        raise SourceLoadError("District registry does not match the verified WB-UP source.")

    district_rows = tab1_payload.get("districts")
    registry_rows = district_registry.get("districts")
    if (
        tab1_payload.get("levels") != ["Primary", "Upper Primary", "Secondary", "Higher Secondary"]
        or not isinstance(district_rows, list)
        or len(district_rows) != EXPECTED_DISTRICTS
        or district_registry.get("district_count") != EXPECTED_DISTRICTS
        or not isinstance(registry_rows, list)
        or len(registry_rows) != EXPECTED_DISTRICTS
    ):
        raise SourceLoadError("Tab-1 data and district registry must contain the verified 75-district shape.")

    canonical_labels = {row.get("canonical_label") for row in registry_rows}
    observed_labels = [row.get("district") for row in district_rows]
    if (
        None in canonical_labels
        or len(canonical_labels) != EXPECTED_DISTRICTS
        or len(set(observed_labels)) != EXPECTED_DISTRICTS
        or set(observed_labels) != canonical_labels
    ):
        raise SourceLoadError("Tab-1 district labels do not match the canonical district registry.")

    state = tab1_payload.get("state")
    if (
        not isinstance(state, dict)
        or state.get("state") != "Uttar Pradesh"
        or state.get("district") != "Uttar Pradesh"
        or not isinstance(tab1_payload.get("reconciliation"), str)
        or not tab1_payload["reconciliation"]
    ):
        raise SourceLoadError("Tab-1 state row or reconciliation evidence is invalid.")

    for row in district_rows:
        if (
            not isinstance(row, dict)
            or row.get("state") != "Uttar Pradesh"
            or row.get("district") not in canonical_labels
        ):
            raise SourceLoadError("A Tab-1 district partition row is outside the verified UP district roster.")

    source_hashes = {path.name: digest for path, digest in SOURCE_HASHES.items()}
    shared = {
        "domain": "school-profile",
        "source_period": "2025-26",
        "source": source,
        "source_hashes": source_hashes,
        "levels": tab1_payload["levels"],
        "reconciliation": tab1_payload["reconciliation"],
    }
    return {
        "state": {
            **shared,
            "grain": "state",
            "observations": [state],
        },
        "district": {
            **shared,
            "grain": "district",
            "observations": district_rows,
        },
    }


def build_partitions():
    tab1_payload = json.loads(TAB1_INPUT.read_text(encoding="utf-8"))
    district_registry = json.loads(DISTRICT_REGISTRY.read_text(encoding="utf-8"))
    return _build_partitions(tab1_payload, district_registry)


def main():
    try:
        partitions = run_with_source_integrity(SOURCE_HASHES, build_partitions)
    except (SourceIntegrityError, SourceLoadError, OSError, json.JSONDecodeError) as error:
        print(f"Tab-1 partition generation failed; no output was written: {error}", file=sys.stderr)
        return 1

    for grain, payload in partitions.items():
        output = OUTPUTS[grain]
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
            newline="\n",
        )
        print(f"Wrote {output.relative_to(ROOT)} with {len(payload['observations'])} {grain} row(s).")
    print("Both source workbooks unchanged; only the verified WB-UP Tab-1 data is included.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
