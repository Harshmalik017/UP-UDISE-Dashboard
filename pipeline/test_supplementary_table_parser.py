import unittest

from pipeline.parse_supplementary_tables import (
    APPROVED_PARAKH_STATUS,
    CANONICAL_MATCH,
    PARAKH_ALIAS_MATCH,
    _build_district_crosswalks,
    _check_district_rows,
    _district_crosswalks,
)
from pipeline.source_loader import SourceLoadError


class SupplementaryTableParserTests(unittest.TestCase):
    def test_pgi_and_parakh_crosswalks_cover_all_canonical_districts(self):
        crosswalks = _district_crosswalks()
        self.assertEqual(len(set(crosswalks["WB-UP-pgi"].values())), 75)
        self.assertEqual(len(set(crosswalks["WB-UP-parakh"].values())), 75)
        for alias in (
            "Barabanki",
            "Kushi Nagar",
            "Maharajganj",
            "Sant Kabeer Nagar",
            "Shravasti",
            "Siddharth Nagar",
        ):
            self.assertIn(alias, crosswalks["WB-UP-parakh"])
        self.assertEqual(
            {alias: crosswalks["WB-UP-parakh"][alias] for alias in (
                "Barabanki",
                "Kushi Nagar",
                "Maharajganj",
                "Sant Kabeer Nagar",
                "Shravasti",
                "Siddharth Nagar",
            )},
            {
                "Barabanki": "dist-bara-banki",
                "Kushi Nagar": "dist-kushinagar",
                "Maharajganj": "dist-mahrajganj",
                "Sant Kabeer Nagar": "dist-sant-kabir-nagar",
                "Shravasti": "dist-shrawasti",
                "Siddharth Nagar": "dist-siddharthnagar",
            },
        )

    def test_parakh_aliases_require_approved_status_and_canonical_target(self):
        canonical_rows = [
            {
                "match_type": CANONICAL_MATCH,
                "canonical_label": f"District {index}",
                "district_id": f"dist-{index}",
                "source_label": f"District {index}",
                "source_workbook": "WB-UP",
                "source_sheets": "Tab-35; Tab-41",
                "review_status": "Workbook-verified; human review pending",
            }
            for index in range(75)
        ]
        aliases = [
            {
                "match_type": PARAKH_ALIAS_MATCH,
                "canonical_label": "District 0",
                "district_id": "dist-0",
                "source_label": f"Alias {index}",
                "source_workbook": "WB-UP",
                "source_sheets": "Tab-41; Tab-42; Tab-43; Tab-44",
                "review_status": APPROVED_PARAKH_STATUS,
            }
            for index in range(6)
        ]
        self.assertEqual(
            len(_build_district_crosswalks(canonical_rows + aliases)["WB-UP-parakh"]),
            81,
        )

        aliases[0]["review_status"] = "Workbook-verified; human review pending"
        with self.assertRaises(SourceLoadError):
            _build_district_crosswalks(canonical_rows + aliases)

        aliases[0]["review_status"] = APPROVED_PARAKH_STATUS
        aliases[0]["district_id"] = "dist-1"
        with self.assertRaises(SourceLoadError):
            _build_district_crosswalks(canonical_rows + aliases)

    def test_district_roster_requires_each_canonical_id_once(self):
        crosswalk = {
            f"District {index}": f"dist-{index}"
            for index in range(75)
        }
        record = {
            "table_inventory_id": "WB-UP-T41",
            "rows": [
                {"cells": [{"value": "Uttar Pradesh"}, {"value": label}]}
                for label in crosswalk
            ],
        }
        result = _check_district_rows(record, crosswalk)
        self.assertEqual(result["district_count"], 75)

    def test_district_roster_rejects_unknown_and_duplicate_rows(self):
        crosswalk = {
            f"District {index}": f"dist-{index}"
            for index in range(75)
        }
        labels = list(crosswalk)
        labels[-1] = "Unregistered district label"
        record = {
            "table_inventory_id": "WB-UP-T41",
            "rows": [
                {"cells": [{"value": "Uttar Pradesh"}, {"value": label}]}
                for label in labels
            ],
        }
        with self.assertRaises(SourceLoadError):
            _check_district_rows(record, crosswalk)

        labels[-1] = labels[0]
        record["rows"] = [
            {"cells": [{"value": "Uttar Pradesh"}, {"value": label}]}
            for label in labels
        ]
        with self.assertRaises(SourceLoadError):
            _check_district_rows(record, crosswalk)


if __name__ == "__main__":
    unittest.main()
