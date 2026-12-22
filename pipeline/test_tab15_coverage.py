import unittest

from pipeline.source_integrity import SOURCE_HASHES
from pipeline.validate_tab15_coverage import _build_report
from pipeline.source_loader import SourceLoadError
from pipeline.source_integrity import WB_UP


def _fixture_data(include_lalitpur_other=False):
    records = []
    labels = [("Agra", "dist-agra"), ("Lalitpur", "dist-lalitpur")]
    labels.extend(
        (f"District {index}", f"dist-district-{index}")
        for index in range(73)
    )
    for label, _district_id in labels:
        managements = [
            "State Government",
            "Central Government",
            "Government aided schools",
            "Private unaided schools",
            "All Management",
        ]
        if label == "Agra" or include_lalitpur_other:
            managements.insert(4, "Other schools")
        for management in managements:
            count = 10
            for _ in range(count):
                records.append({
                    "cells": [
                        {"value": management},
                        {"value": "Uttar Pradesh"},
                        {"value": label},
                    ]
                })
    return {
        "status": "passed",
        "source_hashes": {path.name: digest for path, digest in SOURCE_HASHES.items()},
        "tables": [
            {
                "table_inventory_id": "WB-UP-T15",
                "geography_column": "C",
                "header_paths": {
                    "A": ["Management"],
                    "B": ["State"],
                    "C": ["District"],
                },
                "parsed_body": {"row_count": len(records)},
                "rows": records,
            }
        ],
    }


def _fixture_registry():
    districts = [
        {"district_id": district_id, "canonical_label": label}
        for label, district_id in (
            [("Agra", "dist-agra"), ("Lalitpur", "dist-lalitpur")]
            + [(f"District {index}", f"dist-district-{index}") for index in range(73)]
        )
    ]
    wb_up = next(path for path in SOURCE_HASHES if path == WB_UP)
    return {
        "source": {"file": wb_up.name, "sha256": SOURCE_HASHES[wb_up]},
        "district_count": 75,
        "districts": districts,
    }


class Tab15CoverageTests(unittest.TestCase):
    def test_records_lalitpur_block_as_unsupported_without_zero_rows(self):
        result = _build_report(_fixture_data(), _fixture_registry())

        exception = result["coverage_exceptions"][0]
        self.assertEqual(exception["coverage_status"], "unsupported_source_absent")
        self.assertEqual(exception["source_row_count"], 0)
        self.assertEqual(exception["generated_observation_count"], 0)
        self.assertEqual(result["district_row_counts"], {"Agra": 60, "Lalitpur": 50})

    def test_rejects_a_synthetic_lalitpur_other_schools_block(self):
        with self.assertRaises(SourceLoadError):
            _build_report(_fixture_data(include_lalitpur_other=True), _fixture_registry())


if __name__ == "__main__":
    unittest.main()
