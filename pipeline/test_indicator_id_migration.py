import unittest

from pipeline.migrate_indicator_ids import MigrationError, migrate_rows


def _row(binding_key, indicator_id, table_no="1", path="Total", value_type="count"):
    return {
        "binding_key": binding_key,
        "indicator_id": indicator_id,
        "workbook_code": binding_key.split("!", 1)[0],
        "sheet": f"Tab-{table_no}",
        "column": binding_key.rsplit("!", 1)[-1],
        "table_no": table_no,
        "header_path": path,
        "value_type": value_type,
        "unit": "count",
        "unit_status": "inferred from header",
        "binding_status": "Resolved from header path",
    }


class IndicatorIdMigrationTests(unittest.TestCase):
    def test_title_rates_are_not_counts_and_ger_is_not_capped(self):
        rows = [
            _row("WB-UP!Tab-25!D", "IND-T25-TOTAL", "25", "Total"),
            _row("WB-UP!Tab-28!D", "IND-T28-TOTAL", "28", "Total"),
            _row("WB-IN!Tab-10a!B", "IND-T10A-RURAL", "10a", "Rural"),
            _row("WB-UP!Tab-44!D", "IND-T44-LANGUAGE", "44", "Language"),
        ]
        migrated, lineage = migrate_rows(rows)
        self.assertTrue(all(row["value_type"] == "percent" for row in migrated))
        self.assertTrue(all(row["indicator_id"].endswith("-PCT") for row in migrated))
        self.assertEqual(migrate_rows(migrated, lineage), (migrated, lineage))

    def test_expands_truncated_ids_and_preserves_original_lineage(self):
        source = _row(
            "WB-IN!Tab-1!A",
            "IND-T1-VERY-LONG-HEADER",
            path="Very long header suffix",
        )
        existing = [{
            "old_indicator_id": "IND-T1-ORIGINAL",
            "new_indicator_id": source["indicator_id"],
            "binding_key": source["binding_key"],
        }]

        migrated, lineage = migrate_rows([source], existing)

        self.assertEqual(
            migrated[0]["indicator_id"],
            "IND-T1-VERY-LONG-HEADER-SUFFIX",
        )
        self.assertEqual(lineage[0]["old_indicator_id"], "IND-T1-ORIGINAL")
        self.assertEqual(lineage[0]["new_indicator_id"], migrated[0]["indicator_id"])

    def test_separates_same_id_with_different_header_paths(self):
        rows = [
            _row("WB-IN!Tab-1!A", "IND-T1-SHARED", path="Available"),
            _row("WB-IN!Tab-1!B", "IND-T1-SHARED", path="Not available"),
        ]

        migrated, _ = migrate_rows(rows)

        self.assertEqual(
            [row["indicator_id"] for row in migrated],
            ["IND-T1-AVAILABLE", "IND-T1-NOT-AVAILABLE"],
        )

    def test_percent_typing_is_suffixed_and_rerun_is_idempotent(self):
        rows = [
            _row("WB-IN!Tab-37!A", "IND-T37-EXPENDITURE", "37", "Expenditure", "currency"),
            _row("WB-IN!Tab-1!B", "IND-T1-TOTAL", "1", "Total", "count"),
        ]

        first_rows, first_lineage = migrate_rows(rows)
        second_rows, second_lineage = migrate_rows(first_rows, first_lineage)

        self.assertEqual(first_rows, second_rows)
        self.assertEqual(first_lineage, second_lineage)
        self.assertEqual(first_rows[0]["value_type"], "percent")
        self.assertEqual(first_rows[0]["indicator_id"], "IND-T37-EXPENDITURE-PCT")
        self.assertEqual(first_rows[1]["indicator_id"], "IND-T1-TOTAL")

    def test_corrects_facility_counts_and_removes_percent_id_suffix(self):
        source = _row(
            "WB-UP!Tab-4!L",
            "IND-T4-FACILITY-AVAILABLE-PCT",
            "4",
            "All management > Digital Infrastructure facilities > "
            "PCs Integrated Teaching Learning Devices > Available",
            "percent",
        )

        migrated, lineage = migrate_rows([source])
        rerun, rerun_lineage = migrate_rows(migrated, lineage)

        self.assertEqual(migrated[0]["value_type"], "count")
        self.assertEqual(migrated[0]["unit"], "count")
        self.assertEqual(migrated[0]["unit_status"], "verified from source header and integer values")
        self.assertEqual(migrated[0]["indicator_id"], "IND-T4-FACILITY-AVAILABLE")
        self.assertEqual(migrated, rerun)
        self.assertEqual(lineage, rerun_lineage)

    def test_source_header_rows_resolve_teacher_distribution_duplicates(self):
        rows = [
            _row(
                "WB-UP!Tab-46!D",
                "IND-T46-NUMBER-OF-TEACHERS-DUP2",
                "46",
                "Number of teachers [dup2]",
                "count",
            ),
            _row(
                "WB-UP!Tab-46!L",
                "IND-T46-PERCENT-DISTRIBUTION-OF-TEACHERS-DUP2-PCT",
                "46",
                "Percent distribution of teachers [dup2]",
                "percent",
            ),
        ]
        source_paths = {
            "WB-UP!Tab-46!D": "Number of teachers > 0",
            "WB-UP!Tab-46!L": "Percent distribution of teachers > 0",
        }

        migrated, lineage = migrate_rows(
            rows,
            source_header_paths=source_paths,
        )
        by_key = {row["binding_key"]: row for row in migrated}

        self.assertEqual(by_key["WB-UP!Tab-46!D"]["header_path"], source_paths["WB-UP!Tab-46!D"])
        self.assertEqual(
            by_key["WB-UP!Tab-46!D"]["binding_status"],
            "Resolved from header path",
        )
        self.assertEqual(
            by_key["WB-UP!Tab-46!D"]["indicator_id"],
            "IND-T46-NUMBER-OF-TEACHERS-0",
        )
        self.assertEqual(
            by_key["WB-UP!Tab-46!L"]["indicator_id"],
            "IND-T46-PERCENT-DISTRIBUTION-OF-TEACHERS-0-PCT",
        )
        self.assertEqual(len(lineage), 2)

    def test_finance_percentage_ids_include_the_adjacent_source_year(self):
        source = _row(
            "WB-IN!Tab-39!E",
            "IND-T39-PERCENT-DUP2-PCT",
            "39",
            "% AGE TO TOTAL EXP. ON EDUCATION [dup2]",
            "percent",
        )

        migrated, lineage = migrate_rows(
            [source],
            source_header_paths={
                "WB-IN!Tab-39!E": (
                    "2015-16 (ACTUAL) > % AGE TO TOTAL EXP. ON EDUCATION"
                )
            },
        )

        self.assertEqual(
            migrated[0]["header_path"],
            "2015-16 (ACTUAL) > % AGE TO TOTAL EXP. ON EDUCATION",
        )
        self.assertEqual(
            migrated[0]["indicator_id"],
            "IND-T39-2015-16-ACTUAL-AGE-TO-TOTAL-EXP-ON-EDUCATION-PCT",
        )
        self.assertEqual(migrated[0]["binding_status"], "Resolved from header path")
        self.assertEqual(lineage[0]["old_indicator_id"], source["indicator_id"])

    def test_resolves_currency_scales_and_tab40a_enrollment_type(self):
        rows = [
            _row(
                "WB-IN!Tab-39!B",
                "IND-T39-2014-15",
                "39",
                "2014-15 (RE)",
                "currency",
            ),
            _row(
                "WB-IN!Tab-40a!G",
                "IND-T40A-ENROLMENT",
                "40a",
                "Total enrolment, 2022-23 (Govt.+Aided) > Elementary2",
                "currency",
            ),
            _row(
                "WB-IN!Tab-40a!J",
                "IND-T40A-PER-CHILD",
                "40a",
                "Per child expenditure (Rs.) > Elementary",
                "currency",
            ),
        ]

        migrated, _ = migrate_rows(rows)
        by_key = {row["binding_key"]: row for row in migrated}

        self.assertEqual(by_key["WB-IN!Tab-39!B"]["unit"], "Rupees in thousands")
        self.assertEqual(by_key["WB-IN!Tab-39!B"]["unit_status"],
                         "verified from source table title (Rupees in Thousands)")
        self.assertEqual(by_key["WB-IN!Tab-40a!G"]["value_type"], "count")
        self.assertEqual(by_key["WB-IN!Tab-40a!G"]["unit"], "count")
        self.assertEqual(by_key["WB-IN!Tab-40a!J"]["unit"], "Rupees per child")

    def test_marks_tab40a_percentages_blocked_until_denominator_is_verified(self):
        source = _row(
            "WB-IN!Tab-40a!C",
            "IND-T40A-TOTAL-EXP-PCT",
            "40a",
            "Total budget expenditure1 on education (,000), 2022-23 "
            "(Budget Estimate) > Elementary Education > Total exp. (%)",
            "percent",
        )

        migrated, _ = migrate_rows([source])

        self.assertEqual(migrated[0]["unit"], "percent")
        self.assertEqual(
            migrated[0]["unit_status"],
            "source header states percent; denominator unresolved",
        )
        self.assertEqual(migrated[0]["binding_status"], "Blocked: denominator unresolved")

    def test_blocks_unverified_digital_proportion_mapping_and_wb_in_conflict(self):
        rows = [
            _row(
                "WB-IN!Tab-4!O",
                "IND-T4-ICT-LABS-PCT",
                "4",
                "All management > Proportion of: > Proportion of: > ICT Labs",
                "percent",
            ),
            _row(
                "WB-IN!Tab-4!F",
                "IND-T4-DIGITAL-PROJECTOR-AVAILABLE",
                "4",
                "All management > Digital Infrastructure facilities > "
                "Digital Projector > Available",
                "count",
            ),
            _row(
                "WB-UP!Tab-4!H",
                "IND-T4-DIGITAL-PROJECTOR-AVAILABLE",
                "4",
                "All management > Digital Infrastructure facilities > "
                "Digital Projector > Available",
                "count",
            ),
        ]

        migrated, _ = migrate_rows(rows)
        by_key = {row["binding_key"]: row for row in migrated}

        self.assertEqual(
            by_key["WB-IN!Tab-4!O"]["binding_status"],
            "Blocked: source header/value mismatch",
        )
        self.assertEqual(
            by_key["WB-IN!Tab-4!F"]["binding_status"],
            "Blocked: cross-workbook aggregate mismatch",
        )
        self.assertEqual(
            by_key["WB-UP!Tab-4!H"]["binding_status"],
            "Resolved from header path",
        )

    def test_slug_collisions_get_stable_disambiguators(self):
        rows = [
            _row("WB-IN!Tab-1!A", "IND-T1-OLD-A", path="A/B"),
            _row("WB-IN!Tab-1!B", "IND-T1-OLD-B", path="A-B"),
        ]

        first_rows, first_lineage = migrate_rows(rows)
        second_rows, second_lineage = migrate_rows(first_rows, first_lineage)

        ids = [row["indicator_id"] for row in first_rows]
        self.assertEqual(len(set(ids)), 2)
        self.assertTrue(all("-H" in indicator_id for indicator_id in ids))
        self.assertEqual(first_rows, second_rows)
        self.assertEqual(first_lineage, second_lineage)

    def test_rejects_duplicate_binding_keys(self):
        rows = [
            _row("WB-IN!Tab-1!A", "IND-T1-A"),
            _row("WB-IN!Tab-1!A", "IND-T1-B"),
        ]

        with self.assertRaises(MigrationError):
            migrate_rows(rows)


if __name__ == "__main__":
    unittest.main()
