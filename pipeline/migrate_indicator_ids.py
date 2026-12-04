"""Migrate indicator IDs without losing binding-level lineage.

Usage: py -3.11 pipeline\\migrate_indicator_ids.py
"""
import copy
import csv
import collections
import hashlib
import re
from contextlib import ExitStack
from pathlib import Path

if __package__:
    from .core_table_parser import _read_inventory, _table_header_paths
    from .source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from .source_loader import SourceWorkbookReader
else:
    from core_table_parser import _read_inventory, _table_header_paths
    from source_integrity import SOURCE_HASHES, SourceIntegrityError, run_with_source_integrity
    from source_loader import SourceWorkbookReader

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "memory-bank" / "Data"
REGISTRY = DATA / "indicator-registry.csv"
MIGRATION = DATA / "indicator-id-migration.csv"
INVENTORY = DATA / "table-inventory.csv"
SUFFIX = "-PCT"
TAB37_UNIT_STATUS = "verified from source table title (percentage of government expenditure)"
RATE_UNIT_STATUS = "verified from source values and denominator (percent)"
COUNT_UNIT_STATUS = "verified from source header and integer values"
TAB33_UNIT_STATUS = "verified from official source label (Retention Rate %)"
PROPORTION_UNIT_STATUS = "verified from source header and percent scale; mapping blocked"
DIGITAL_RATE_UNIT_STATUS = "verified from source values (mean of six percentages)"
WB_IN_CONFLICTING_INFRA_COLUMNS = {"F", "G", "H", "I", "Z", "AA", "AB", "AC"}
TITLE_PERCENT_TABLES = {
    "10A": "Percentage of students",
    "23": "Percentage of divyang",
    "25": "Gross Enrolment Ratio",
    "26": "Age Specific Enrolment Rate",
    "28": "Promotion rate",
    "29": "Repetition rate",
    "30": "Dropout rate",
    "31": "Transition rate",
    "32": "Retention rate",
    "41": "Average Performance of Students",
    "42": "Average Performance of Students",
    "43": "Average Performance of Students",
    "44": "Percentage of Proficient Students",
    "45A": "Percentage of Proficient Students",
    "45B": "Percentage of Proficient Students",
    "45C": "Percentage of Proficient Students",
}

CURRENCY_UNITS = {
    ("WB-IN", "Tab-10b"): (
        "Rupees per student",
        "verified from source table title (Rupees per student)",
    ),
    ("WB-IN", "Tab-38"): (
        "Rupees in crore",
        "verified from source table title (Rs. Crore)",
    ),
    ("WB-IN", "Tab-39"): (
        "Rupees in thousands",
        "verified from source table title (Rupees in Thousands)",
    ),
    ("WB-IN", "Tab-40"): (
        "Rupees in thousands",
        "verified from source table title (Rupees in Thousands)",
    ),
    ("WB-IN", "Tab-40b"): (
        "Rupees per student",
        "verified from source table title (Rupees per student)",
    ),
    ("WB-IN", "Tab-40c"): (
        "Rupees per student",
        "verified from source table title (Rupees per student)",
    ),
    ("WB-IN", "Tab-40d"): (
        "Rupees per student",
        "verified from source table title (Rupees per student)",
    ),
    ("WB-UP", "Tab-38"): (
        "Rupees in crore",
        "verified from source table title (Rs. Crore)",
    ),
    ("WB-UP", "Tab-39"): (
        "Rupees in thousands",
        "verified from source table title (Rupees in Thousands)",
    ),
    ("WB-UP", "Tab-40"): (
        "Rupees in thousands",
        "verified from source table title (Rupees in Thousands)",
    ),
}


class MigrationError(RuntimeError):
    pass


def normalise_path(path: str) -> str:
    return re.sub(r"\s+", " ", path.replace("_", " ")).strip()


def full_slug(path: str) -> str:
    return re.sub(r"[^A-Z0-9]+", "-", normalise_path(path).upper()).strip("-")


def _full_id(row):
    indicator_id = f"IND-T{row['table_no'].upper()}-{full_slug(row['header_path'])}"
    if row["value_type"] == "percent":
        indicator_id += SUFFIX
    return indicator_id


def migrate_rows(source_rows, existing_migrations=(), source_header_paths=None):
    source_by_key = {row["binding_key"]: row for row in source_rows}
    rows = [copy.deepcopy(row) for row in source_rows]
    source_header_paths = source_header_paths or {}
    binding_keys = [row["binding_key"] for row in rows]
    if len(binding_keys) != len(set(binding_keys)):
        raise MigrationError("Registry contains duplicate binding_key values.")

    for row in rows:
        source_path = source_header_paths.get(row["binding_key"])
        if source_path is None:
            continue
        if not source_path.strip():
            raise MigrationError(
                f"Source header path is empty for {row['binding_key']}."
            )
        row["header_path"] = source_path
        if row["binding_status"].startswith("Unresolved: duplicate header path"):
            row["binding_status"] = "Resolved from header path"

    previous_by_key = {}
    for migration in existing_migrations:
        key = migration["binding_key"]
        if key in previous_by_key:
            raise MigrationError(f"Migration map contains duplicate binding_key: {key}")
        previous_by_key[key] = dict(migration)

    for row in rows:
        if row["table_no"] == "37" and row["value_type"] == "currency":
            row["value_type"] = "percent"
            row["unit"] = "percent"
            row["unit_status"] = TAB37_UNIT_STATUS

    for row in rows:
        path = row["header_path"]
        sheet = row.get("sheet", "")
        table_no = row["table_no"].upper()
        leaf = path.rsplit(">", 1)[-1].strip()

        if table_no in TITLE_PERCENT_TABLES:
            row["value_type"] = "percent"
            row["unit"] = "percent"
            row["unit_status"] = "verified from source table title (percentage or enrolment/progression rate)"
            if table_no in {"41", "42", "43"}:
                row["unit_status"] = "verified from NCERT PRS 2024 UP report (average percentage performance)"

        if table_no == "34" and "Population In lakhs" in path:
            row["unit"] = "persons in lakh"
            row["unit_status"] = "verified from source header (Population In lakhs)"

        if (
            table_no in {"4", "5", "6"}
            and "Digital Infrastructure facilities" in path
            and leaf in {"Available", "Not available"}
        ) or (
            table_no == "40A"
            and sheet == "Tab-40a"
            and path.startswith("Total enrolment,")
        ):
            row["value_type"] = "count"
            row["unit"] = "count"
            row["unit_status"] = COUNT_UNIT_STATUS

        if sheet == "Tab-40a" and path.startswith("Total budget expenditure"):
            row["unit"] = "Rupees in thousands"
            row["unit_status"] = "verified from source header (,000)"
        elif sheet == "Tab-40a" and path.startswith("Per child expenditure"):
            row["unit"] = "Rupees per child"
            row["unit_status"] = "verified from source header (Rupees per child)"
        elif row["value_type"] == "currency":
            unit = CURRENCY_UNITS.get((row.get("workbook_code", ""), sheet))
            if unit is not None:
                row["unit"], row["unit_status"] = unit

        if sheet == "Tab-3" and path.startswith("Infrastructure Rate"):
            row["value_type"] = "percent"
            row["unit"] = "percent"
            row["unit_status"] = (
                "verified from source data (available / total infrastructure)"
            )
        elif sheet == "Tab-3" and path.startswith("Percentage of:"):
            row["unit"] = "percent"
            row["unit_status"] = RATE_UNIT_STATUS
        elif sheet in {"Tab-4", "Tab-5", "Tab-6"}:
            if "Proportion of:" in path:
                row["value_type"] = "percent"
                row["unit"] = "percent"
                row["unit_status"] = PROPORTION_UNIT_STATUS
                row["binding_status"] = "Blocked: source header/value mismatch"
            elif "Digital Infra rate" in path:
                row["value_type"] = "percent"
                row["unit"] = "percent"
                row["unit_status"] = DIGITAL_RATE_UNIT_STATUS
        elif sheet == "Tab-33":
            row["value_type"] = "percent"
            row["unit"] = "percent"
            row["unit_status"] = TAB33_UNIT_STATUS

        if (
            row.get("workbook_code") == "WB-IN"
            and sheet in {"Tab-4", "Tab-5", "Tab-6"}
            and row.get("column") in WB_IN_CONFLICTING_INFRA_COLUMNS
        ):
            row["unit"] = "count"
            row["unit_status"] = COUNT_UNIT_STATUS
            row["binding_status"] = "Blocked: cross-workbook aggregate mismatch"

        if table_no == "40A" and "Total exp. (%)" in path:
            row["unit"] = "percent"
            row["unit_status"] = "source header states percent; denominator unresolved"
            row["binding_status"] = "Blocked: denominator unresolved"

    for row in rows:
        if row["value_type"] == "percent" and not row["indicator_id"].endswith(SUFFIX):
            row["indicator_id"] += SUFFIX
        elif row["value_type"] != "percent" and row["indicator_id"].endswith(SUFFIX):
            row["indicator_id"] = row["indicator_id"][:-len(SUFFIX)]

    identities_by_id = collections.defaultdict(set)
    for row in rows:
        path = normalise_path(row["header_path"])
        identities_by_id[row["indicator_id"]].add((path, row["value_type"]))

    full_identities = collections.defaultdict(set)
    for row in rows:
        full_identities[_full_id(row)].add(
            (normalise_path(row["header_path"]), row["value_type"])
        )

    hashed_identities = set()
    for full_id, identities in full_identities.items():
        if len(identities) > 1:
            hashed_identities.update(identities)

    final_ids = {}
    for row in rows:
        current = row["indicator_id"]
        path = normalise_path(row["header_path"])
        identity = (path, row["value_type"])
        full_id = _full_id(row)
        current_base = current[:-len(SUFFIX)] if (
            row["value_type"] == "percent" and current.endswith(SUFFIX)
        ) else current
        full_base = full_id[:-len(SUFFIX)] if row["value_type"] == "percent" else full_id
        truncated_prefix = full_base.startswith(current_base) and len(full_base) > len(current_base)
        needs_rebuild = (
            len(identities_by_id[current]) > 1
            or truncated_prefix
            or identity in hashed_identities
            or row["binding_key"] in source_header_paths
        )
        if needs_rebuild:
            final_id = full_id
            if identity in hashed_identities:
                disambiguator = hashlib.sha256(
                    f"{path}\x1f{row['value_type']}".encode("utf-8")
                ).hexdigest()[:10].upper()
                final_id += f"-H{disambiguator}"
        else:
            final_id = current
        row["indicator_id"] = final_id
        final_ids[row["binding_key"]] = final_id

    identities_by_final_id = collections.defaultdict(set)
    for row in rows:
        identities_by_final_id[row["indicator_id"]].add(
            (normalise_path(row["header_path"]), row["value_type"])
        )
    collisions = [key for key, identities in identities_by_final_id.items() if len(identities) > 1]
    if collisions:
        raise MigrationError(f"ID migration leaves semantic collisions: {collisions[:5]}")

    merged = dict(previous_by_key)
    for row in rows:
        key = row["binding_key"]
        previous = previous_by_key.get(key)
        old_id = previous["old_indicator_id"] if previous else source_by_key[key]["indicator_id"]
        new_id = final_ids[key]
        if previous or old_id != new_id:
            merged[key] = {
                "old_indicator_id": old_id,
                "new_indicator_id": new_id,
                "binding_key": key,
            }

    migration_rows = sorted(merged.values(), key=lambda item: item["binding_key"])
    return rows, migration_rows


def _source_binding_header_paths(registry_rows):
    inventory = _read_inventory(None)
    specs = [
        row
        for row in inventory
        if row["sheet"] in {"Tab-39", "Tab-40", "Tab-46", "Tab-47"}
    ]
    if len(specs) != 8:
        raise MigrationError(
            f"Expected eight finance/teacher source tables, found {len(specs)}."
        )

    registry_by_sheet = collections.defaultdict(list)
    for row in registry_rows:
        if row["sheet"] in {"Tab-39", "Tab-40", "Tab-46", "Tab-47"}:
            registry_by_sheet[(row["workbook_code"], row["sheet"])].append(row)

    source_paths = {}
    source_files = {
        "WB-IN": next(
            path for path in SOURCE_HASHES if path.name.startswith("Tables_")
        ),
        "WB-UP": next(
            path for path in SOURCE_HASHES if path.name.startswith("Uttar Pradesh_")
        ),
    }
    with ExitStack() as stack:
        readers = {
            code: stack.enter_context(
                SourceWorkbookReader(
                    code,
                    path,
                    INVENTORY,
                    ROOT / "data" / "reports",
                )
            )
            for code, path in source_files.items()
        }
        for spec in inventory:
            expected_title = TITLE_PERCENT_TABLES.get(spec["table_no"].upper())
            if expected_title:
                first_row = next(readers[spec["workbook_code"]].iter_rows(spec["sheet"]))
                title = str(first_row[0].value)
                if expected_title.casefold() not in title.casefold():
                    raise MigrationError(
                        f"{spec['table_inventory_id']}: expected source title {expected_title!r}, found {title!r}."
                    )
        for spec in specs:
            code = spec["workbook_code"]
            rows = list(readers[code].iter_rows(spec["sheet"]))
            paths = _table_header_paths(
                spec,
                rows,
                readers[code].sheet_info[spec["sheet"]].merged_ranges,
            )
            for binding in registry_by_sheet[(code, spec["sheet"])]:
                parts = paths.get(binding["column"], [])
                if not parts:
                    raise MigrationError(
                        f"Source header is missing for {binding['binding_key']}."
                    )
                source_paths[binding["binding_key"]] = " > ".join(parts)

    expected_keys = {
        row["binding_key"]
        for row in registry_rows
        if row["sheet"] in {"Tab-39", "Tab-40", "Tab-46", "Tab-47"}
    }
    if set(source_paths) != expected_keys:
        raise MigrationError(
            "Source header paths do not cover every Tab-46/47 registry binding."
        )
    paths_by_sheet = collections.defaultdict(list)
    for binding_key, header_path in source_paths.items():
        workbook, sheet, _ = binding_key.split("!")
        paths_by_sheet[(workbook, sheet)].append(normalise_path(header_path).casefold())
    duplicates = {
        key: paths
        for key, paths in paths_by_sheet.items()
        if len(paths) != len(set(paths))
    }
    if duplicates:
        raise MigrationError(
            f"Source header paths are still duplicated in finance/teacher tables: {duplicates}"
        )
    return source_paths


def _read_inputs():
    with REGISTRY.open(encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        fields = reader.fieldnames
        rows = list(reader)
    existing_migrations = []
    if MIGRATION.exists():
        with MIGRATION.open(encoding="utf-8", newline="") as handle:
            existing_migrations = list(csv.DictReader(handle))
    source_header_paths = _source_binding_header_paths(rows)
    migrated, migration_rows = migrate_rows(
        rows,
        existing_migrations,
        source_header_paths,
    )
    return fields, migrated, migration_rows


def main() -> int:
    try:
        fields, rows, migration_rows = run_with_source_integrity(SOURCE_HASHES, _read_inputs)
    except (OSError, SourceIntegrityError, MigrationError) as error:
        print(f"Indicator ID migration failed; no catalogues were written: {error}")
        return 1

    with REGISTRY.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    with MIGRATION.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["old_indicator_id", "new_indicator_id", "binding_key"],
            lineterminator="\n",
        )
        writer.writeheader()
        writer.writerows(migration_rows)

    ids = {row["indicator_id"] for row in rows}
    print(
        f"bindings {len(rows)}, ids {len(ids)}, map rows {len(migration_rows)}, "
        "semantic ID collisions 0"
    )
    print("Both source workbooks unchanged.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
