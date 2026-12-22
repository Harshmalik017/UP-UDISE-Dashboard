import unittest
from collections import Counter

from pipeline.validate_indicator_units import SOURCE_HASHES, validate_indicator_units


class IndicatorUnitValidationTests(unittest.TestCase):
    def test_source_unit_audit_verifies_scales_and_reports_explicit_blocks(self):
        report = validate_indicator_units()
        summary = report["summary"]
        checks = summary["verified_source_denominators"]

        self.assertEqual(report["status"], "passed_with_explicit_omissions")
        self.assertEqual(summary["originally_flagged_bindings"], 293)
        self.assertEqual(summary["resolved_as_counts"], 27)
        self.assertEqual(summary["verified_percent_bindings"], 38)
        self.assertEqual(summary["verified_currency_bindings"], 228)
        self.assertEqual(len(report["binding_outcomes"]), 293)
        self.assertEqual(len(checks["digital_infrastructure_mapping_mismatches"]), 72)
        self.assertEqual(len(checks["infrastructure_aggregates"]["mismatches"]), 24)
        self.assertEqual(checks["infrastructure_aggregates"]["district_count_sum_checks"], 72)
        self.assertEqual(checks["tab40a_per_child_denominator_cells"], 111)
        self.assertEqual(checks["tab33_numeric_values"], 456)
        self.assertEqual(
            Counter(item["reason"] for item in summary["blocked_bindings"]),
            Counter({
                "Blocked: source header/value mismatch": 72,
                "Blocked: cross-workbook aggregate mismatch": 24,
                "Blocked: denominator unresolved": 2,
            }),
        )
        self.assertEqual(
            set(report["source_sha256"].values()),
            set(SOURCE_HASHES.values()),
        )


if __name__ == "__main__":
    unittest.main()
