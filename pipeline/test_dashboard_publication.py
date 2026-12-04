import unittest

from pipeline.build_dashboard_data import make_observation, period_for, row_dimensions, verify_pgi_distribution
from pipeline.validate_observation_schema import _load_stages


class DashboardPublicationTests(unittest.TestCase):
    def setUp(self):
        self.binding = {
            "indicator_id": "IND-T1-TOTAL", "binding_key": "WB-UP!Tab-1!D",
            "column": "D", "workbook_code": "WB-UP", "sheet": "Tab-1",
            "table_no": "1", "reference_period": "2025-26", "header_path": "Total",
            "value_type": "count", "unit": "count", "unit_status": "inferred from header",
        }
        self.table = {"geography_column": "B", "header_paths": {"A": ["Management"], "B": ["District"], "C": ["Aspirational dist"], "D": ["Total"]}}

    def observation(self, value):
        row = {"source_row": 6, "cells": [{"value": "Other schools"}, {"value": "Agra"}, {"value": None}, {"value": value}]}
        dimensions = row_dimensions(self.table, row, {"D"})
        return make_observation(self.binding, self.table, row, {"type": "district", "id": "dist-agra"}, dimensions)

    def test_preserves_blanks_markers_zeros_negatives_and_source_float_precision(self):
        for value in (None, "-", "NA", "na", "Not available", "*", 0, -8, 98082.00000000015):
            with self.subTest(value=value):
                result = self.observation(value)
                self.assertEqual(result["value"], value)
                self.assertEqual(result["value_status"], "observed" if isinstance(value, (int, float)) else "unresolved_marker")
                self.assertEqual(result["provenance"]["cell"], "D6")
        self.assertEqual(self.observation(0)["dimensions"], {"Management [A]": "Other schools"})

    def test_periods_are_per_series_and_keep_estimate_qualifiers(self):
        binding = {**self.binding, "table_no": "38", "header_path": "2014-15 (RE) > Expenditure"}
        self.assertEqual(period_for(binding), "2014-15 (RE)")
        binding.update(table_no="35", header_path="PGI by year > 2022-23")
        self.assertEqual(period_for(binding), "2022-23")
        binding.update(table_no="44", reference_period="Assessment 2024")
        self.assertEqual(period_for(binding), "Assessment 2024")

    def test_categorical_grades_are_not_converted_to_numbers(self):
        self.binding["value_type"] = "categorical"
        result = self.observation("Akanshi-1")
        self.assertEqual(result["value_status"], "categorical_grade")
        self.assertEqual(result["value"], "Akanshi-1")

    def test_pgi_distribution_matches_district_histories_without_zero_filling_blanks(self):
        checks = verify_pgi_distribution(_load_stages())
        self.assertEqual(len(checks), 28)
        self.assertTrue(any(row["source_value"] is None and row["district_count"] == 0 for row in checks))


if __name__ == "__main__":
    unittest.main()
