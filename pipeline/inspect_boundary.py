"""Inspect the immutable candidate; never repair or publish its geometry."""

import csv
import hashlib
import json
import math
from collections import Counter

from shapely import __version__ as shapely_version
from shapely.geometry import shape
from shapely.validation import explain_validity

from source_integrity import ROOT, SOURCE_HASHES, run_with_source_integrity


CANDIDATE = ROOT / "data" / "boundaries" / "up-districts.source.geojson"
EXPECTED_HASH = "95B1A375392C7E013598DC22676CDBB3E42647F353C6CCC597CE89976D81DC33"
REPORT = ROOT / "data" / "reports" / "boundary-readiness.json"


def inspect():
    before = hashlib.sha256(CANDIDATE.read_bytes()).hexdigest().upper()
    if before != EXPECTED_HASH:
        raise ValueError("Boundary candidate hash differs from the recorded source.")
    source = json.loads(CANDIDATE.read_text(encoding="utf-8"))
    if source.get("type") != "FeatureCollection":
        raise ValueError("Boundary candidate must be a FeatureCollection.")
    registry = json.loads((ROOT / "src" / "data" / "generated" / "district-registry.json").read_text(encoding="utf-8"))
    canonical = {row["canonical_label"]: row["district_id"] for row in registry["districts"]}
    with (CANDIDATE.parent / "district-crosswalk.csv").open(encoding="utf-8", newline="") as handle:
        crosswalk = list(csv.DictReader(handle))
    aliases = {}
    for row in crosswalk:
        if row["source_label"] in aliases or canonical.get(row["canonical_label"]) != row["district_id"]:
            raise ValueError("Duplicate or unknown boundary crosswalk entry.")
        aliases[row["source_label"]] = row
    labels, matched_ids, geometries, invalid, joins, rings = [], [], [], [], [], []
    for feature in source["features"]:
        name = feature["properties"]["dtname"]
        labels.append(name)
        geometry = feature["geometry"]
        if geometry["type"] not in {"Polygon", "MultiPolygon"}:
            raise ValueError(f"{name}: unsupported geometry type.")
        polygons = [geometry["coordinates"]] if geometry["type"] == "Polygon" else geometry["coordinates"]
        for polygon in polygons:
            for ring in polygon:
                coordinates_valid = all(
                    len(point) >= 2
                    and all(isinstance(value, (int, float)) and math.isfinite(value) for value in point[:2])
                    and -180 <= point[0] <= 180 and -90 <= point[1] <= 90
                    for point in ring
                )
                rings.append({"district": name, "closed": bool(ring) and ring[0] == ring[-1], "minimum_positions": len(ring) >= 4, "longitude_latitude_range": coordinates_valid})
        polygon = shape(geometry)
        geometries.append((name, polygon))
        if not polygon.is_valid or polygon.is_empty or polygon.area <= 0:
            invalid.append({"district": name, "reason": explain_validity(polygon), "empty": polygon.is_empty, "positive_area": polygon.area > 0})
        alias = aliases.get(name)
        district_id = canonical.get(name) or (alias["district_id"] if alias else None)
        if district_id:
            matched_ids.append(district_id)
        joins.append({"source_label": name, "district_id": district_id, "match": "exact" if name in canonical else "proposed crosswalk" if alias else "unmatched"})
    # Planar degrees-squared areas are diagnostics, not land-area statistics.
    overlaps = []
    if not invalid:
        for index, (left_name, left) in enumerate(geometries):
            for right_name, right in geometries[index + 1:]:
                if left.intersects(right):
                    area = left.intersection(right).area
                    if area > 0:
                        overlaps.append({"districts": [left_name, right_name], "area_degrees_squared": area})
    report = {
        "task_ids": ["MAP-001.1", "MAP-001.2", "MAP-001.3"],
        "status": "geometry_diagnostics_complete",
        "candidate_sha256": before,
        "shapely_version": shapely_version,
        "feature_count": len(labels),
        "distinct_source_names": len(set(labels)),
        "exact_name_matches": sum(join["match"] == "exact" for join in joins),
        "proposed_name_matches": sum(join["match"] == "proposed crosswalk" for join in joins),
        "missing_canonical_ids": sorted(set(canonical.values()) - set(matched_ids)),
        "duplicate_canonical_ids": [name for name, count in Counter(matched_ids).items() if count > 1],
        "joins": joins,
        "rings": rings,
        "invalid_geometries": invalid,
        "overlap_analysis": "skipped because input geometries are invalid" if invalid else "completed; all positive planar intersection areas listed without tolerance",
        "overlaps": overlaps,
        "crs": {"explicit_member": source.get("crs"), "interpretation": "Coordinates are consistent with longitude/latitude; source CRS provenance is not certified."},
        "remaining_gates": [
            "Exact administrative vintage and original CRS provenance remain unverified; limitations accepted for local illustrative use under DEC-024.",
            "Faizabad/Ayodhya is an owner-accepted name-only crosswalk, not certified geometry equivalence.",
            "Manual accessibility, keyboard, responsive and cartographic review remain open.",
            "Public deployment and redistribution review remain outside local illustrative approval.",
        ],
        "source_changed": False,
    }
    after = hashlib.sha256(CANDIDATE.read_bytes()).hexdigest().upper()
    if after != before:
        raise ValueError("Boundary candidate changed during inspection.")
    REPORT.write_text(json.dumps(report, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    print(json.dumps({key: report[key] for key in ["status", "feature_count", "exact_name_matches", "proposed_name_matches", "missing_canonical_ids", "duplicate_canonical_ids", "invalid_geometries", "overlap_analysis"]}, indent=2))


if __name__ == "__main__":
    run_with_source_integrity(SOURCE_HASHES, inspect)
