"""Audit indicator IDs and migration lineage without changing the catalogues.

Usage: py -3.11 pipeline\\validate_indicator_registry.py
"""
import collections
import csv
import hashlib
import json
import re
from pathlib import Path

if __package__:
    from .migrate_indicator_ids import MigrationError, full_slug, migrate_rows, normalise_path
    from .source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
else:
    from migrate_indicator_ids import MigrationError, full_slug, migrate_rows, normalise_path
    from source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "memory-bank" / "Data"
REGISTRY = DATA / "indicator-registry.csv"
MIGRATION = DATA / "indicator-id-migration.csv"
REPORT = ROOT / "data" / "reports" / "indicator-id-migration-validation.json"
BASELINE_BINDING_COUNT = 3847
LONG_ID_THRESHOLD = 60
HASH_SUFFIX = re.compile(r"-H[0-9A-F]{10}$")


class RegistryAuditError(RuntimeError):
    pass


def _read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def _canonical_ids(rows):
    identities_by_slug = collections.defaultdict(set)
    for row in rows:
        slug = f"IND-T{row['table_no'].upper()}-{full_slug(row['header_path'])}"
        if row["value_type"] == "percent":
            slug += "-PCT"
        identity = (normalise_path(row["header_path"]), row["value_type"])
        identities_by_slug[slug].add(identity)

    canonical = {}
    for row in rows:
        slug = f"IND-T{row['table_no'].upper()}-{full_slug(row['header_path'])}"
        if row["value_type"] == "percent":
            slug += "-PCT"
        identity = (normalise_path(row["header_path"]), row["value_type"])
        if len(identities_by_slug[slug]) > 1:
            digest = hashlib.sha256(
                f"{identity[0]}\x1f{identity[1]}".encode("utf-8")
            ).hexdigest()[:10].upper()
            slug += f"-H{digest}"
        canonical[row["binding_key"]] = slug
    return canonical


def audit_registry(rows, migrations, expected_binding_count=None):
    binding_keys = [row["binding_key"] for row in rows]
    if len(binding_keys) != len(set(binding_keys)):
        raise RegistryAuditError("Registry contains duplicate binding_key values.")
    if expected_binding_count is not None and len(rows) != expected_binding_count:
        raise RegistryAuditError(
            f"Expected {expected_binding_count} registry bindings, found {len(rows)}."
        )

    by_id = collections.defaultdict(set)
    types_by_id = collections.defaultdict(set)
    for row in rows:
        by_id[row["indicator_id"]].add(
            (normalise_path(row["header_path"]), row["value_type"])
        )
        types_by_id[row["indicator_id"]].add(row["value_type"])
    path_collisions = sum(len(identities) > 1 for identities in by_id.values())
    type_collisions = sum(len(types) > 1 for types in types_by_id.values())
    if path_collisions or type_collisions:
        raise RegistryAuditError(
            f"ID collisions found: {path_collisions} header-path, "
            f"{type_collisions} value-type."
        )

    availability_groups = collections.defaultdict(set)
    path_type_variants = collections.defaultdict(set)
    ids_by_table = collections.defaultdict(set)
    ids_by_workbook = collections.defaultdict(set)
    for row in rows:
        parts = [part.strip() for part in row["header_path"].split(">")]
        if parts and parts[-1].casefold() in ("available", "not available"):
            parent = normalise_path(" > ".join(parts[:-1])).casefold()
            key = (row["workbook_code"], row["table_no"], parent)
            availability_groups[key].add(parts[-1].casefold())
        path_key = (row["table_no"], normalise_path(row["header_path"]).casefold())
        path_type_variants[path_key].add(row["value_type"])
        ids_by_table[row["table_no"]].add(row["indicator_id"])
        ids_by_workbook[(row["workbook_code"], row["indicator_id"])].add(
            row["binding_key"]
        )

    unpaired_availability = sum(
        labels != {"available", "not available"}
        for labels in availability_groups.values()
    )
    if unpaired_availability:
        raise RegistryAuditError(
            f"{unpaired_availability} availability groups lack an Available/Not available pair."
        )
    ptr_id_overlap = len(ids_by_table["13"] & ids_by_table["14"])
    if ptr_id_overlap:
        raise RegistryAuditError(
            f"PTR Tab-13 and Tab-14 share {ptr_id_overlap} indicator IDs."
        )

    canonical_ids = _canonical_ids(rows)
    mismatches = [
        row["binding_key"]
        for row in rows
        if row["indicator_id"] != canonical_ids[row["binding_key"]]
    ]
    if mismatches:
        raise RegistryAuditError(
            f"{len(mismatches)} IDs do not match their full header-path slug."
        )

    registry_by_key = {row["binding_key"]: row for row in rows}
    migration_keys = [row["binding_key"] for row in migrations]
    if len(migration_keys) != len(set(migration_keys)):
        raise RegistryAuditError("Migration map contains duplicate binding_key values.")
    stale_lineage = [
        row["binding_key"]
        for row in migrations
        if row["binding_key"] not in registry_by_key
        or registry_by_key[row["binding_key"]]["indicator_id"] != row["new_indicator_id"]
        or row["old_indicator_id"] == row["new_indicator_id"]
    ]
    if stale_lineage:
        raise RegistryAuditError(
            f"{len(stale_lineage)} migration rows are stale, missing, or unchanged."
        )

    rerun_rows, rerun_migrations = migrate_rows(rows, migrations)
    if rerun_rows != rows or rerun_migrations != migrations:
        raise RegistryAuditError("Migration is not idempotent on the live catalogues.")

    targets_by_old_id = collections.defaultdict(set)
    for row in migrations:
        targets_by_old_id[row["old_indicator_id"]].add(row["new_indicator_id"])
    long_ids = {indicator_id for indicator_id in by_id if len(indicator_id) >= LONG_ID_THRESHOLD}

    return {
        "status": "passed",
        "registry_binding_count": len(rows),
        "distinct_indicator_id_count": len(by_id),
        "migration_lineage_row_count": len(migrations),
        "distinct_original_id_count": len(targets_by_old_id),
        "distinct_final_id_count_in_lineage": len({
            row["new_indicator_id"] for row in migrations
        }),
        "original_ids_split_across_targets": sum(
            len(targets) > 1 for targets in targets_by_old_id.values()
        ),
        "maximum_targets_per_original_id": max(
            (len(targets) for targets in targets_by_old_id.values()),
            default=0,
        ),
        "availability_pair_count": len(availability_groups),
        "unpaired_availability_group_count": unpaired_availability,
        "same_table_header_type_variant_count": sum(
            len(types) > 1 for types in path_type_variants.values()
        ),
        "same_workbook_repeated_id_group_count": sum(
            len(binding_keys) > 1 for binding_keys in ids_by_workbook.values()
        ),
        "ptr_tab13_tab14_shared_id_count": ptr_id_overlap,
        "long_id_threshold_characters": LONG_ID_THRESHOLD,
        "long_distinct_id_count": len(long_ids),
        "bindings_with_long_ids": sum(
            row["indicator_id"] in long_ids for row in rows
        ),
        "cross_header_path_id_collisions": path_collisions,
        "cross_value_type_id_collisions": type_collisions,
        "full_slug_mismatches": len(mismatches),
        "stale_lineage_rows": len(stale_lineage),
        "live_migration_rerun_idempotent": True,
    }


def _audit_live_catalogues():
    rows = _read_csv(REGISTRY)
    migrations = _read_csv(MIGRATION)
    return audit_registry(rows, migrations, BASELINE_BINDING_COUNT)


def main() -> int:
    try:
        summary = run_with_source_integrity(SOURCE_HASHES, _audit_live_catalogues)
    except (OSError, SourceIntegrityError, MigrationError, RegistryAuditError) as error:
        print(f"Indicator registry audit failed: {error}")
        return 1

    summary["source_sha256"] = {
        path.name: digest for path, digest in SOURCE_HASHES.items()
    }
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(
        f"Registry audit passed: {summary['registry_binding_count']} bindings, "
        f"{summary['distinct_indicator_id_count']} IDs, "
        f"{summary['migration_lineage_row_count']} lineage rows; "
        f"{summary['long_distinct_id_count']} distinct IDs are at least "
        f"{LONG_ID_THRESHOLD} characters."
    )
    print(f"Validation report: {REPORT.relative_to(ROOT)}")
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
