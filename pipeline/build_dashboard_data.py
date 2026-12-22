"""Publish deterministic, UP-only, source-bound analytical partitions.

Unresolved bindings stay in the omission ledger, never in numeric series.
Run with --check to verify the existing publication without writing files.
"""

import csv
import gzip
import hashlib
import json
import math
import os
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

if __package__:
    from .build_coverage_support import build_support_payload
    from .source_integrity import ROOT, SOURCE_HASHES, run_with_source_integrity
    from .validate_observation_schema import (
        MARKERS, _column_index, _district_ids, _load_stages, validate_samples,
    )
else:
    from build_coverage_support import build_support_payload
    from source_integrity import ROOT, SOURCE_HASHES, run_with_source_integrity
    from validate_observation_schema import (
        MARKERS, _column_index, _district_ids, _load_stages, validate_samples,
    )

OUTPUT = ROOT / "data" / "generated" / "dashboard"
REPORT = ROOT / "data" / "reports" / "dashboard-publication.json"
DOMAINS = {
    "school-profile": {"1", "2", "7", "8"},
    "infrastructure": {"3"},
    "digital-facilities": {"4", "5", "6"},
    "teachers": {"9", "9a", "10", "11", "12", "13", "14", "46", "47"},
    "enrolment": {"15", "16", "24"},
    "inclusion": {"17", "18", "19", "20", "21", "22", "23", "25", "26", "27"},
    "progression": {"28", "29", "30", "31", "32", "33", "34"},
    "pgi": {"35"},
    "parakh": {"41", "42", "43", "44", "45", "45a", "45b", "45c"},
    "finance": {"10a", "10b", "36", "37", "38", "39", "40", "40a", "40b", "40c", "40d"},
}
UNRESOLVED_TABLES = {
    "45": "Proficiency-distribution scale needs source-definition verification (DATA-004.2).",
    "45a": "Formula-derived proficiency semantics remain unresolved (OQ-008 / DATA-011).",
    "45c": "Formula-derived proficiency semantics remain unresolved (OQ-008 / DATA-011).",
}
NON_DIMENSION_HEADERS = {"state", "state/india", "district", "aspirational dist", "aspirational district"}
DEFAULT_TABLES = {
    "school-profile": "WB-UP-T1", "infrastructure": "WB-UP-T3",
    "digital-facilities": "WB-UP-T4", "teachers": "WB-UP-T9",
    "enrolment": "WB-UP-T15", "inclusion": "WB-UP-T17",
    "progression": "WB-UP-T28", "pgi": "WB-UP-T35",
    "parakh": "WB-UP-T44", "finance": "WB-UP-T37",
}


class PublicationError(RuntimeError):
    pass


def read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def encoded(payload):
    return (json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode("utf-8")


def period_for(binding):
    if binding["table_no"] == "35":
        return binding["header_path"].split(">")[-1].strip()
    if binding["table_no"] in {"37", "38", "39", "40"}:
        match = re.search(r"\b(?:19|20)\d{2}-\d{2}\b(?:\s*\((?:RE|BE|ACTUAL)\))?", binding["header_path"], re.I)
        if match:
            return match.group(0)
    return binding["reference_period"]

def verify_pgi_distribution(stages):
    source = stages[("WB-IN", "Tab-35")]
    district = stages[("WB-UP", "Tab-35")]
    state_rows = [row for row in source["rows"] if row["cells"][0]["value"] == "Uttar Pradesh"]
    if len(state_rows) != 1 or len(district["rows"]) != 75:
        raise PublicationError("PGI distribution requires one state row and 75 district grades.")
    checks = []
    for column, parts in source["header_paths"].items():
        if column == "A" or not parts:
            continue
        year = parts[-1]
        district_column = next((key for key, path in district["header_paths"].items() if path and path[-1] == year), None)
        if district_column is None:
            raise PublicationError(f"PGI distribution year has no district history: {year}.")
        labels = [row["cells"][_column_index(district_column)]["value"] for row in district["rows"]]
        expected = 75 if parts[0] == "Number of districts" else labels.count(parts[-2])
        value = state_rows[0]["cells"][_column_index(column)]["value"]
        if value is None:
            if expected != 0:
                raise PublicationError(f"PGI {column}: missing source count for {expected} district grades.")
        elif value != expected:
            raise PublicationError(f"PGI {column}: source count {value} differs from district count {expected}.")
        checks.append({"column": column, "year": year, "source_value": value, "district_count": expected})
    if len(checks) != 28:
        raise PublicationError("PGI distribution did not verify all 28 source columns.")
    return checks


def row_dimensions(table, row, measure_columns):
    result = {}
    for column, parts in table["header_paths"].items():
        if column in measure_columns or column == table["geography_column"]:
            continue
        header = " > ".join(str(part).strip() for part in parts if str(part).strip())
        if not header or header.casefold() in NON_DIMENSION_HEADERS:
            continue
        value = row["cells"][_column_index(column)]["value"]
        if value is not None and value not in MARKERS:
            result[f"{header} [{column}]"] = str(value)
    return result


def make_observation(binding, table, row, geography, dimensions):
    cell = row["cells"][_column_index(binding["column"])]
    value = cell["value"]
    if cell.get("formula"):
        raise PublicationError(f"{binding['binding_key']}: unverified formula cannot be published.")
    if value is None or value in MARKERS:
        status = "unresolved_marker"
    elif binding["value_type"] == "categorical" and isinstance(value, str):
        status = "categorical_grade"
    elif isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value):
        status = "observed"
    else:
        raise PublicationError(f"{binding['binding_key']}: unexpected value {value!r}.")
    period = period_for(binding)
    qualifier = re.search(r"\((RE|BE|ACTUAL|Budget Estimate)\)", binding["header_path"], re.I)
    return {
        "indicator_id": binding["indicator_id"],
        "geography": geography,
        "source_period": period,
        "estimate_status": qualifier.group(1) if qualifier else None,
        "dimensions": dimensions,
        "value": value,
        "value_status": status,
        "unit": binding["unit"],
        "unit_status": binding["unit_status"],
        "provenance": {
            "binding_key": binding["binding_key"],
            "workbook_code": binding["workbook_code"],
            "sheet": binding["sheet"],
            "cell": f"{binding['column']}{row['source_row']}",
        },
    }


def build_payloads():
    stages = _load_stages()
    pgi_checks = verify_pgi_distribution(stages)
    coverage = {(row["workbook_code"], row["sheet"]): row for row in build_support_payload()["coverage"]}
    roster = _district_ids()
    aliases = read_csv(ROOT / "memory-bank" / "Data" / "district-aliases.csv")
    for alias in aliases:
        if alias["source_label"] not in roster:
            roster[alias["source_label"]] = alias["district_id"]
    inventory = {row["table_inventory_id"]: row for row in read_csv(ROOT / "memory-bank" / "Data" / "table-inventory.csv")}
    registry = read_csv(ROOT / "memory-bank" / "Data" / "indicator-registry.csv")
    bindings_by_table = defaultdict(list)
    for binding in registry:
        bindings_by_table[(binding["workbook_code"], binding["sheet"])].append(binding)

    files, summaries, omissions, all_records = {}, [], [], []
    cross_workbook = defaultdict(dict)
    additive_checks = []
    for key, table in sorted(stages.items()):
        spec = inventory[table["table_inventory_id"]]
        bindings = bindings_by_table[key]
        measures = {binding["column"] for binding in bindings}
        selected_rows = []
        geography_index = _column_index(table["geography_column"])
        for row in table["rows"]:
            name = row["cells"][geography_index]["value"]
            if name == "Uttar Pradesh":
                if not coverage[key]["state"]["source_row_present"]:
                    raise PublicationError(f"{key}: state row contradicts the coverage matrix.")
                geography = {"type": "state", "id": "up"}
            elif key[0] == "WB-UP" and name in roster:
                if not coverage[key]["district"]["supported_at_source_grain"]:
                    raise PublicationError(f"{key}: district row contradicts the coverage matrix.")
                geography = {"type": "district", "id": roster[name]}
            else:
                continue
            selected_rows.append((row, geography, row_dimensions(table, row, measures)))
        records, included = [], []
        for binding in sorted(bindings, key=lambda item: item["binding_key"]):
            reason = None
            if binding["binding_status"].startswith("Blocked:"):
                reason = binding["binding_status"]
            elif spec["table_no"] in UNRESOLVED_TABLES:
                reason = UNRESOLVED_TABLES[spec["table_no"]]
            candidates = []
            if not reason:
                try:
                    candidates = [
                        make_observation(binding, table, row, geography, dimensions)
                        for row, geography, dimensions in selected_rows
                    ]
                except PublicationError as error:
                    reason = str(error)
            if reason:
                omissions.append({"table_id": spec["table_inventory_id"], "binding_key": binding["binding_key"], "indicator_id": binding["indicator_id"], "reason": reason})
                continue
            if not candidates:
                omissions.append({"table_id": spec["table_inventory_id"], "binding_key": binding["binding_key"], "indicator_id": binding["indicator_id"], "reason": "No UP observation at source grain."})
                continue
            included.append(binding)
            records.extend(candidates)
            for record in candidates:
                if record["geography"]["type"] == "state":
                    identity = (record["indicator_id"], record["source_period"], record["unit"], json.dumps(record["dimensions"], sort_keys=True))
                    cross_workbook[identity][key[0]] = record
            # Only the independently verified Tab-1 disjoint school levels/totals are certified additive here.
            if key == ("WB-UP", "Tab-1") and binding["value_type"] == "count":
                state = [record["value"] for record in candidates if record["geography"]["id"] == "up"]
                districts = [record["value"] for record in candidates if record["geography"]["type"] == "district"]
                if len(state) != 1 or len(districts) != 75 or sum(districts) != state[0]:
                    raise PublicationError(f"{binding['binding_key']}: exact district-sum reconciliation failed.")
                additive_checks.append({"binding_key": binding["binding_key"], "district_count": 75, "state": state[0], "district_sum": sum(districts), "tolerance": 0})

        domain = next(domain for domain, numbers in DOMAINS.items() if spec["table_no"] in numbers)
        filename = f"{spec['table_inventory_id']}.json"
        payload = {"table_id": spec["table_inventory_id"], "bindings": included, "observations": records}
        content = encoded(payload)
        files[filename] = content
        summaries.append({
            "table_id": spec["table_inventory_id"], "domain": domain, "file": filename,
            "title": spec["sheet_title_A1"], "note": spec["note_text_sample"],
            "workbook_code": key[0], "sheet": key[1],
            "source_period": spec["reference_period"],
            "binding_count": len(included), "observation_count": len(records),
            "district_count": len({record["geography"]["id"] for record in records if record["geography"]["type"] == "district"}),
            "state_count": sum(record["geography"]["type"] == "state" for record in records),
            "history_supported": coverage[key]["history"]["supports_multiple_periods"],
            "district_coverage_reason": coverage[key]["district"]["reason"],
            "bytes": len(content), "gzip_bytes": len(gzip.compress(content, mtime=0)),
            "sha256": hashlib.sha256(content).hexdigest(),
        })
        all_records.extend(records)

    # Validate the entire emitted observation set, not just a sample.
    by_type = defaultdict(list)
    by_type["count"] = all_records
    validate_samples(by_type)
    seen = set()
    for record in all_records:
        identity = (record["provenance"]["binding_key"], record["geography"]["id"], record["source_period"], json.dumps(record["dimensions"], sort_keys=True))
        if identity in seen:
            raise PublicationError(f"Duplicate observation identity: {identity!r}")
        seen.add(identity)
    comparisons = []
    for identity, pair in sorted(cross_workbook.items()):
        if set(pair) == {"WB-IN", "WB-UP"}:
            left, right = pair["WB-IN"], pair["WB-UP"]
            comparisons.append({
                "indicator_id": identity[0], "source_period": identity[1],
                "wb_in": left["value"], "wb_up": right["value"],
                "equal": left["value"] == right["value"], "tolerance": 0,
                "bindings": [left["provenance"]["binding_key"], right["provenance"]["binding_key"]],
            })
    if not all_records or not comparisons or len(additive_checks) != 10:
        raise PublicationError("Publication has no meaningful validation/reconciliation coverage.")
    report = {
        "status": "partial", "source_hashes": {path.name: digest for path, digest in SOURCE_HASHES.items()},
        "observations": len(all_records), "value_status_counts": dict(Counter(record["value_status"] for record in all_records)),
        "omissions": omissions, "cross_workbook_comparisons": comparisons,
        "cross_workbook_conflicts": sum(not row["equal"] for row in comparisons),
        "additive_checks": additive_checks,
        "pgi_distribution_checks": pgi_checks,
        "limitations": [
            "Unresolved source bindings remain omitted; this is not complete Phase Two data acceptance.",
            "Exact equality is used for cross-workbook copied observations, not an assumed rounded-rate tolerance.",
            "Only Tab-1 has certified additive checks here; other counts are not assumed additive.",
            "WB-UP and WB-IN are independently labelled source series, not silently merged or substituted.",
            "Inferred units remain labelled inferred; source scale verification is incomplete.",
        ],
    }
    highlights = {}
    for domain, table_id in DEFAULT_TABLES.items():
        partition = json.loads(files[f"{table_id}.json"])
        if not partition["bindings"]:
            continue
        binding = partition["bindings"][0]
        observations = [row for row in partition["observations"] if row["provenance"]["binding_key"] == binding["binding_key"]]
        dimension_tuple = observations[0]["dimensions"]
        for record in observations:
            if record["dimensions"] == dimension_tuple:
                highlights.setdefault(record["geography"]["id"], []).append({
                    "domain": domain, "table_id": table_id,
                    "binding": binding, "observation": record,
                })
    files["factsheets.json"] = encoded({"areas": highlights})
    files["dictionary.json"] = encoded(registry)
    factsheets_hash = hashlib.sha256(files["factsheets.json"]).hexdigest()
    dictionary_hash = hashlib.sha256(files["dictionary.json"]).hexdigest()
    for summary in summaries:
        original = summary["file"]
        summary["file"] = f"{summary['table_id']}.{summary['sha256']}.json"
        files[summary["file"]] = files.pop(original)
    factsheets_file = f"factsheets.{factsheets_hash}.json"
    dictionary_file = f"dictionary.{dictionary_hash}.json"
    files[factsheets_file] = files.pop("factsheets.json")
    files[dictionary_file] = files.pop("dictionary.json")
    manifest = {
        "schema_version": 1, "status": "partial",
        "source_hashes": report["source_hashes"], "tables": summaries,
        "omissions": omissions, "limitations": report["limitations"],
        "default_tables": DEFAULT_TABLES,
        "factsheets_sha256": factsheets_hash, "factsheets_file": factsheets_file,
        "dictionary_sha256": dictionary_hash, "dictionary_file": dictionary_file,
    }
    files["manifest.json"] = encoded(manifest)
    return files, report


def main():
    try:
        files, report = run_with_source_integrity(SOURCE_HASHES, build_payloads)
        # A second independent extraction must be byte-identical before promotion.
        repeated, _ = run_with_source_integrity(SOURCE_HASHES, build_payloads)
        if files != repeated:
            raise PublicationError("Repeated extraction produced different bytes.")
        if "--check" in sys.argv:
            for name, content in files.items():
                if not (OUTPUT / name).exists() or (OUTPUT / name).read_bytes() != content:
                    raise PublicationError(f"Missing or stale published partition: {name}")
        else:
            OUTPUT.mkdir(parents=True, exist_ok=True)
            for name, content in files.items():
                if name == "manifest.json":
                    continue
                (OUTPUT / name).write_bytes(content)
            # Content-addressed payloads are complete before the one atomic pointer change.
            temporary_manifest = OUTPUT / "manifest.pending.json"
            temporary_manifest.write_bytes(files["manifest.json"])
            os.replace(temporary_manifest, OUTPUT / "manifest.json")
            REPORT.write_bytes(encoded(report))
        print(f"Validated {report['observations']} UP-only observations across 104 partitions; two runs byte-identical.")
        print(f"Explicit omissions: {len(report['omissions'])}; exact cross-workbook conflicts: {report['cross_workbook_conflicts']}. Dataset remains partial.")
    except (OSError, ValueError, RuntimeError) as error:
        failure = ROOT / "data" / "reports" / "dashboard-publication-failure.json"
        failure.write_bytes(encoded({"status": "failed", "error": str(error)}))
        print(f"Dashboard publication failed; existing publication not replaced: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
