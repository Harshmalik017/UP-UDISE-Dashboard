import unittest

from pipeline.validate_indicator_periods import PeriodValidationError, audit_periods


def _registry_row(
    binding_key="WB-UP!Tab-1!B",
    indicator_id="IND-T1-TOTAL",
    workbook_code="WB-UP",
    sheet="Tab-1",
    source_family="UDISE+ core",
    period="2025-26",
):
    return {
        "binding_key": binding_key,
        "indicator_id": indicator_id,
        "workbook_code": workbook_code,
        "sheet": sheet,
        "source_family": source_family,
        "reference_period": period,
    }


def _catalogue_rows(workbook_code="WB-UP", sheet="Tab-1", period="2025-26"):
    inventory = [{
        "workbook_code": workbook_code,
        "sheet": sheet,
        "reference_period": period,
    }]
    coverage = [{
        "workbook_code": workbook_code,
        "sheet": sheet,
        "reference_period": period,
    }]
    return inventory, coverage


class IndicatorPeriodAuditTests(unittest.TestCase):
    def test_accepts_matching_source_aware_periods(self):
        inventory, coverage = _catalogue_rows()

        report = audit_periods(
            [_registry_row()],
            inventory,
            coverage,
            {"title": "Tab-40a (not used by this fixture)", "header_periods": ["2022-23"]},
        )

        self.assertEqual(report["status"], "passed")
        self.assertEqual(report["registry_inventory_coverage_period_mismatches"], 0)

    def test_rejects_inventory_period_mismatch(self):
        inventory, coverage = _catalogue_rows(period="2024-25")

        with self.assertRaisesRegex(PeriodValidationError, "disagree"):
            audit_periods(
                [_registry_row()],
                inventory,
                coverage,
                {"title": "fixture", "header_periods": ["2022-23"]},
            )

    def test_rejects_inventoried_sheet_without_registry_bindings(self):
        inventory = [
            {"workbook_code": "WB-UP", "sheet": "Tab-1", "reference_period": "2025-26"},
            {"workbook_code": "WB-UP", "sheet": "Tab-2", "reference_period": "2025-26"},
        ]
        coverage = [dict(row) for row in inventory]

        with self.assertRaisesRegex(PeriodValidationError, "Registry sheet set"):
            audit_periods(
                [_registry_row()],
                inventory,
                coverage,
                {"title": "fixture", "header_periods": ["2022-23"]},
            )

    def test_accepts_tab40a_as_a_single_2022_23_period(self):
        period = "2022-23"
        registry = [
            _registry_row(
                f"WB-IN!Tab-40a!{column}",
                f"IND-T40A-COLUMN-{index}",
                "WB-IN",
                "Tab-40a",
                "Education finance",
                period,
            )
            for index, column in enumerate("BCDEFGHIJKL", start=1)
        ]
        inventory = [{
            "workbook_code": "WB-IN",
            "sheet": "Tab-40a",
            "reference_period": period,
        }]
        coverage = [{
            "workbook_code": "WB-IN",
            "sheet": "Tab-40a",
            "reference_period": period,
            "history_support": "Single period",
        }]

        report = audit_periods(
            registry,
            inventory,
            coverage,
            {
                "title": "Table 40a ... 2022-23",
                "header_periods": ["2022-23"],
            },
        )

        self.assertEqual(report["tab40a_single_period_binding_count"], 11)

    def test_rejects_multi_year_tab40a_label(self):
        period = "2014-15 to 2022-23 (actual/revised/budget qualifiers per table)"
        registry = [
            _registry_row(
                f"WB-IN!Tab-40a!{column}",
                f"IND-T40A-COLUMN-{index}",
                "WB-IN",
                "Tab-40a",
                "Education finance",
                period,
            )
            for index, column in enumerate("BCDEFGHIJKL", start=1)
        ]
        inventory = [{
            "workbook_code": "WB-IN",
            "sheet": "Tab-40a",
            "reference_period": period,
        }]
        coverage = [{
            "workbook_code": "WB-IN",
            "sheet": "Tab-40a",
            "reference_period": period,
            "history_support": "Single period",
        }]

        with self.assertRaisesRegex(PeriodValidationError, "single 2022-23"):
            audit_periods(
                registry,
                inventory,
                coverage,
                {
                    "title": "Table 40a ... 2022-23",
                    "header_periods": ["2022-23"],
                },
            )

    def test_rejects_multiple_periods_for_one_indicator(self):
        inventory = [
            {"workbook_code": "WB-IN", "sheet": "Tab-1", "reference_period": "2025-26"},
            {"workbook_code": "WB-UP", "sheet": "Tab-1", "reference_period": "2024-25"},
        ]
        coverage = [dict(row) for row in inventory]
        rows = [
            _registry_row(
                "WB-IN!Tab-1!B",
                "IND-T1-TOTAL",
                "WB-IN",
                period="2025-26",
            ),
            _registry_row(
                "WB-UP!Tab-1!B",
                "IND-T1-TOTAL",
                "WB-UP",
                source_family="Other test family",
                period="2024-25",
            ),
        ]

        with self.assertRaisesRegex(PeriodValidationError, "multiple reference periods"):
            audit_periods(
                rows,
                inventory,
                coverage,
                {"title": "fixture", "header_periods": ["2022-23"]},
            )

    def test_rejects_parakh_under_core_period(self):
        inventory, coverage = _catalogue_rows(
            workbook_code="WB-IN",
            sheet="Tab-41",
            period="2025-26",
        )
        row = _registry_row(
            "WB-IN!Tab-41!B",
            "IND-T41-SCORE",
            "WB-IN",
            "Tab-41",
            "PARAKH Rashtriya Sarvekshan",
            "2025-26",
        )

        with self.assertRaisesRegex(PeriodValidationError, "Unexpected period"):
            audit_periods(
                [row],
                inventory,
                coverage,
                {"title": "fixture", "header_periods": ["2022-23"]},
            )


if __name__ == "__main__":
    unittest.main()
