import csv
import unittest

from pipeline.core_table_parser import _read_inventory
from pipeline.migrate_indicator_ids import (
    INVENTORY,
    REGISTRY,
    _source_binding_header_paths,
    migrate_rows,
)
from pipeline.source_integrity import SOURCE_HASHES, run_with_source_integrity
from pipeline.validate_indicator_registry import RegistryAuditError, audit_registry


def _row(binding_key, indicator_id, table_no="1", path="Total", value_type="count"):
    return {
        "binding_key": binding_key,
        "workbook_code": binding_key.split("!", 1)[0],
        "indicator_id": indicator_id,
        "table_no": table_no,
        "header_path": path,
        "value_type": value_type,
    }


class IndicatorRegistryAuditTests(unittest.TestCase):
    def test_finance_and_teacher_header_paths_are_source_resolved(self):
        with REGISTRY.open(encoding="utf-8", newline="") as handle:
            registry_rows = list(csv.DictReader(handle))
        with INVENTORY.open(encoding="utf-8-sig", newline="") as handle:
            inventory_rows = list(csv.DictReader(handle))

        specs = [
            row for row in inventory_rows
            if row["sheet"] in {"Tab-46", "Tab-47"}
        ]
        self.assertEqual(len(specs), 4)
        self.assertTrue(all(row["header_rows"] == "2-3" for row in specs))
        self.assertTrue(all(row["data_start_row"] == "4" for row in specs))

        header_paths = run_with_source_integrity(
            SOURCE_HASHES,
            lambda: _source_binding_header_paths(registry_rows),
        )

        self.assertEqual(len(header_paths), 160)
        self.assertEqual(
            header_paths["WB-IN!Tab-39!E"],
            "2015-16 (ACTUAL) > % AGE TO TOTAL EXP. ON EDUCATION",
        )
        self.assertEqual(
            header_paths["WB-UP!Tab-46!D"],
            "Number of teachers > 0",
        )
        self.assertEqual(
            header_paths["WB-UP!Tab-46!L"],
            "Percent distribution of teachers > 0",
        )
        self.assertEqual(
            header_paths["WB-UP!Tab-47!AB"],
            "Number of schools having multigrade classrooms",
        )

    def test_accepts_canonical_ids_and_idempotent_lineage(self):
        source = [
            _row("WB-IN!Tab-1!A", "IND-T1-TOTAL"),
            _row("WB-UP!Tab-1!A", "IND-T1-TOTAL"),
            _row("WB-IN!Tab-1!B", "IND-T1-SHARED", path="Available"),
            _row("WB-IN!Tab-1!C", "IND-T1-SHARED", path="Not available"),
        ]
        rows, migrations = migrate_rows(source)

        report = audit_registry(rows, migrations, expected_binding_count=4)

        self.assertEqual(report["status"], "passed")
        self.assertEqual(report["distinct_indicator_id_count"], 3)
        self.assertEqual(report["cross_header_path_id_collisions"], 0)
        self.assertEqual(report["availability_pair_count"], 1)
        self.assertTrue(report["live_migration_rerun_idempotent"])

    def test_rejects_noncanonical_full_path_id(self):
        rows = [_row("WB-IN!Tab-1!A", "IND-T1-SHORT", path="A much longer header")]

        with self.assertRaisesRegex(RegistryAuditError, "full header-path slug"):
            audit_registry(rows, [])

    def test_rejects_lineage_target_that_does_not_match_registry(self):
        rows = [_row("WB-IN!Tab-1!A", "IND-T1-TOTAL")]
        migrations = [{
            "old_indicator_id": "IND-T1-OLD",
            "new_indicator_id": "IND-T1-OTHER",
            "binding_key": "WB-IN!Tab-1!A",
        }]

        with self.assertRaisesRegex(RegistryAuditError, "migration rows"):
            audit_registry(rows, migrations)

    def test_rejects_duplicate_migration_binding(self):
        rows = [_row("WB-IN!Tab-1!A", "IND-T1-TOTAL")]
        migration = {
            "old_indicator_id": "IND-T1-OLD",
            "new_indicator_id": "IND-T1-TOTAL",
            "binding_key": "WB-IN!Tab-1!A",
        }

        with self.assertRaisesRegex(RegistryAuditError, "duplicate binding_key"):
            audit_registry(rows, [migration, migration])

    def test_rejects_wrong_baseline_binding_count(self):
        rows = [_row("WB-IN!Tab-1!A", "IND-T1-TOTAL")]

        with self.assertRaisesRegex(RegistryAuditError, "Expected 2 registry bindings"):
            audit_registry(rows, [], expected_binding_count=2)

    def test_keeps_pupil_teacher_ratio_tables_in_separate_id_families(self):
        source = [
            _row("WB-UP!Tab-13!D", "IND-T13-ALL-MANAGEMENT-PRIMARY", "13",
                 "All management > Primary", "ratio/index"),
            _row("WB-UP!Tab-14!D", "IND-T14-ALL-MANAGEMENT-PRIMARY", "14",
                 "All management > Primary", "ratio/index"),
        ]
        rows, migrations = migrate_rows(source)

        report = audit_registry(rows, migrations)

        self.assertEqual(report["ptr_tab13_tab14_shared_id_count"], 0)
        self.assertNotEqual(rows[0]["indicator_id"], rows[1]["indicator_id"])

    def test_rejects_unpaired_availability_labels(self):
        rows = [
            _row(
                "WB-UP!Tab-3!C",
                "IND-T3-FACILITY-AVAILABLE",
                "3",
                "Facility > Available",
            )
        ]

        with self.assertRaisesRegex(RegistryAuditError, "availability groups"):
            audit_registry(rows, [])


if __name__ == "__main__":
    unittest.main()
