import unittest

from pipeline.build_coverage_support import _build_support_payload
from pipeline.source_integrity import SOURCE_HASHES
from pipeline.source_loader import SourceLoadError


def _rows():
    return [
        {
            "coverage_id": "COV-WB-IN-T40A",
            "workbook_code": "WB-IN",
            "sheet": "Tab-40a",
            "source_family": "Education finance",
            "reference_period": "2022-23",
            "geographic_grain": "State/UT list (India workbook; includes UP rows)",
            "up_state_row_present": "Yes",
            "district_support": (
                "No: state/UT grain; UP row requires binding verification before state-level UI use"
            ),
            "history_support": "Single reference period (see reference_period)",
            "missing_marker_tokens": "None observed",
            "limitations": "Budget Estimate qualifiers are in source headers.",
        },
        {
            "coverage_id": "COV-WB-UP-T41",
            "workbook_code": "WB-UP",
            "sheet": "Tab-41",
            "source_family": "PARAKH Rashtriya Sarvekshan",
            "reference_period": "Assessment 2024",
            "geographic_grain": "District (75 canonical districts; name-verified)",
            "up_state_row_present": "Yes",
            "district_support": "Yes: district observations (75 canonical districts matched)",
            "history_support": "Single reference period (see reference_period)",
            "missing_marker_tokens": "None observed",
            "limitations": "None recorded in this pass",
        },
        {
            "coverage_id": "COV-WB-UP-T35",
            "workbook_code": "WB-UP",
            "sheet": "Tab-35",
            "source_family": "District PGI",
            "reference_period": "Grades 2022-23 to 2025-26 (categorical)",
            "geographic_grain": "District PGI grade labels (75 districts; state row)",
            "up_state_row_present": "Yes",
            "district_support": "Yes: district observations (75 canonical districts matched)",
            "history_support": "Multi-year categorical grades",
            "missing_marker_tokens": "None observed",
            "limitations": "Grades are categorical labels.",
        },
    ]


def _inventory(rows=None):
    rows = rows or _rows()
    return [
        {
            "workbook_code": row["workbook_code"],
            "sheet": row["sheet"],
            "source_family": row["source_family"],
            "reference_period": row["reference_period"],
            "geographic_grain": row["geographic_grain"],
        }
        for row in rows
    ]


class CoverageSupportTests(unittest.TestCase):
    def test_builds_distinct_safe_support_flags_and_exact_filter_metadata(self):
        rows = _rows()
        payload = _build_support_payload(rows, _inventory(rows), "A" * 64)

        self.assertEqual(payload["coverage_count"], 3)
        wb_in = payload["coverage"][0]
        self.assertEqual(
            wb_in["state"]["status"],
            "candidate_requires_binding_verification",
        )
        self.assertEqual(wb_in["district"]["status"], "unsupported")
        self.assertFalse(wb_in["history"]["supports_multiple_periods"])
        self.assertEqual(wb_in["filters"]["table_metadata"]["reference_period"], "2022-23")
        self.assertTrue(wb_in["filters"]["reject_unlisted_combinations"])
        self.assertEqual(
            payload["source_hashes"],
            {path.name: digest for path, digest in SOURCE_HASHES.items()},
        )

    def test_multi_year_categorical_history_is_preserved(self):
        rows = _rows()
        payload = _build_support_payload(rows, _inventory(rows), "A" * 64)

        pgi = payload["coverage"][2]
        self.assertTrue(pgi["district"]["supported_at_source_grain"])
        self.assertTrue(pgi["history"]["supports_multiple_periods"])
        self.assertEqual(pgi["history"]["status"], "multi_period")
        self.assertEqual(
            pgi["history"]["classification"],
            "Multi-year categorical grades",
        )

    def test_marks_an_absent_up_state_row_explicitly(self):
        rows = _rows()
        rows[0]["up_state_row_present"] = "No"
        payload = _build_support_payload(rows, _inventory(rows), "A" * 64)

        self.assertFalse(payload["coverage"][0]["state"]["source_row_present"])
        self.assertEqual(payload["coverage"][0]["state"]["status"], "absent")

    def test_rejects_mismatched_inventory_metadata(self):
        rows = _rows()
        inventory = _inventory(rows)
        inventory[0]["reference_period"] = "2020-21 to 2022-23"

        with self.assertRaises(SourceLoadError):
            _build_support_payload(rows, inventory, "A" * 64)

    def test_rejects_coverage_tables_missing_from_inventory(self):
        rows = _rows()

        with self.assertRaises(SourceLoadError):
            _build_support_payload(rows, _inventory(rows[:-1]), "A" * 64)

    def test_rejects_ambiguous_support_labels(self):
        rows = _rows()
        rows[0]["district_support"] = "Maybe: unknown"

        with self.assertRaises(SourceLoadError):
            _build_support_payload(rows, _inventory(), "A" * 64)


if __name__ == "__main__":
    unittest.main()
