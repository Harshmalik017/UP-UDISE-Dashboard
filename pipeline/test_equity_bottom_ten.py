import json
import unittest
from collections import Counter

from pipeline.build_equity_bottom_ten import PARAMETERS, SHEET_PARAMETERS, OUTPUT, district_aliases, enrich_indicator, parse_indicator


class EquityBottomTenTests(unittest.TestCase):
    def setUp(self):
        self.aliases = district_aliases()
        self.names = list(dict.fromkeys(self.aliases))[:10]
        self.row = ["R04_Transition", "T1", "Transition (%)", "Lower", "-", *self.names]

    def test_preserves_source_rank_order_direction_and_raw_marker(self):
        self.row[5:] = list(reversed(self.names))
        indicator = parse_indicator(self.row, 5, self.aliases)
        self.assertEqual(indicator["worse_when"], "Lower")
        self.assertEqual(indicator["up_value"], "-")
        self.assertEqual(
            [row["source_label"] for row in indicator["districts"]],
            list(reversed(self.names)),
        )
        self.assertEqual(indicator["source_row"], 5)
        self.row[3] = "Higher"
        self.assertEqual(parse_indicator(self.row, 5, self.aliases)["worse_when"], "Higher")

    def test_excludes_st_and_preserves_each_source_parameter(self):
        self.row[:2] = ["R08_ST", "ST1"]
        self.assertIsNone(parse_indicator(self.row, 5, self.aliases))
        for code in ("A1", "A2", "A3", "A7", "A4", "A5", "A6"):
            self.row[:2] = ["R14_Access_ECCE_Poverty", code]
            self.assertEqual(parse_indicator(self.row, 5, self.aliases)["parameter"], "Access ECCE Poverty")
        for sheet, parameter in SHEET_PARAMETERS.items():
            self.row[:2] = [sheet, "A1" if sheet == "R14_Access_ECCE_Poverty" else "T1"]
            self.assertEqual(parse_indicator(self.row, 5, self.aliases)["parameter"], parameter)

    def test_rejects_missing_duplicate_unknown_districts_and_unknown_direction(self):
        for index, value in ((5, None), (5, self.names[1]), (5, "Unknown"), (3, "Unknown")):
            with self.subTest(index=index, value=value):
                row = self.row.copy()
                row[index] = value
                with self.assertRaises(ValueError):
                    parse_indicator(row, 5, self.aliases)

    def ranking_rows(self, header="T1. Transition (%)", values=None, state_row=7):
        names = {district_id: name for name, district_id in self.aliases.items()}
        rows = [[None] * 4 for _ in range(3)]
        rows.extend([
            ["District", "Aspirational", header, "Rank T1"],
            [None, None, "Worse when LOWER", None],
            [None, None, "UDISE+ 2025-26", None],
        ])
        rows.extend([[None] * 4 for _ in range(state_row - 7)])
        rows.append(["Uttar Pradesh (state value)", None, "-", None])
        rows.extend(
            [name, False, (values or {}).get(district_id, 5.5), index]
            for index, (district_id, name) in enumerate(reversed(list(names.items())), 1)
        )
        return rows

    def test_joins_values_by_district_and_code_without_changing_ranks_or_markers(self):
        indicator = parse_indicator(self.row, 5, self.aliases)
        expected = [0, "-", None, -2.5, "NA", "na", "Not available", "*", "", 4.25]
        values = dict(zip([row["district_id"] for row in indicator["districts"]], expected))
        rows = self.ranking_rows(values=values)
        enrich_indicator(indicator, rows, self.aliases)
        self.assertEqual([row["value"] for row in indicator["districts"]], expected)
        self.assertEqual([row["source_label"] for row in indicator["districts"]], self.names)
        self.assertEqual(indicator["up_value"], "-")
        self.assertEqual(indicator["up_value_cell"], "C7")
        self.assertEqual(indicator["source_label"], "UDISE+ 2025-26")
        self.assertEqual(indicator["unit_status"], "inferred_from_source_heading")
        for district in indicator["districts"]:
            row_index = int(district["value_cell"][1:])
            self.assertEqual(rows[row_index - 1][2], district["value"])
            self.assertEqual(self.aliases[rows[row_index - 1][0]], district["district_id"])
        self.assertEqual(set(indicator["district_values"]), set(self.aliases.values()))
        for district_id, entry in indicator["district_values"].items():
            row_index = int(entry["value_cell"][1:])
            self.assertEqual(rows[row_index - 1][2], entry["value"])
            self.assertEqual(self.aliases[rows[row_index - 1][0]], district_id)
        for district in indicator["districts"]:
            self.assertEqual(
                indicator["district_values"][district["district_id"]],
                {"value": district["value"], "value_cell": district["value_cell"]},
            )

    def test_preserves_percentage_point_and_ratio_units_and_variable_state_row(self):
        for header, unit in (
            ("T1. Transition (%)", "percent"),
            ("T1. Gap (pts)", "percentage points"),
            ("T1. Representation ratio", "ratio/index"),
            ("T1. Primary PTR", "ratio/index"),
            ("T1. Primary schools per secondary school", "ratio/index"),
        ):
            with self.subTest(header=header):
                indicator = parse_indicator(self.row, 5, self.aliases)
                enrich_indicator(indicator, self.ranking_rows(header=header, state_row=8), self.aliases)
                self.assertEqual(indicator["unit"], unit)
                self.assertEqual(indicator["up_value_cell"], "C8")

    def test_rejects_mismatched_values_metadata_and_incomplete_source_districts(self):
        for problem in ("code", "direction", "unit", "source", "state", "district", "duplicate"):
            with self.subTest(problem=problem):
                rows = self.ranking_rows()
                if problem == "code":
                    rows[3][2] = "T10. Transition (%)"
                elif problem == "direction":
                    rows[4][2] = "Worse when HIGHER"
                elif problem == "unit":
                    rows[3][2] = "T1. Unspecified unit"
                elif problem == "source":
                    rows[5][2] = None
                elif problem == "state":
                    rows[6][2] = 0
                elif problem == "district":
                    rows.pop()
                elif problem == "duplicate":
                    rows.append(rows[-1])
                with self.assertRaises(ValueError):
                    enrich_indicator(parse_indicator(self.row, 5, self.aliases), rows, self.aliases)

    def test_published_contract_contains_all_120_lists_in_13_parameters(self):
        publication = json.loads(OUTPUT.read_text(encoding="utf-8"))
        indicators = publication["indicators"]
        self.assertEqual(publication["parameters"], PARAMETERS)
        self.assertEqual(len(indicators), 120)
        self.assertEqual(len({row["code"] for row in indicators}), 120)
        self.assertEqual(
            Counter(row["parameter"] for row in indicators),
            dict(zip(PARAMETERS, (11, 18, 14, 8, 10, 9, 8, 5, 8, 8, 6, 8, 7))),
        )
        for row in indicators:
            self.assertEqual(row["parameter"], SHEET_PARAMETERS[row["source_sheet"]])
            self.assertNotEqual(row["source_sheet"], "R08_ST")
            self.assertIn(row["worse_when"], ("Higher", "Lower"))
            self.assertEqual(len(row["districts"]), 10)
            self.assertEqual(len({entry["district_id"] for entry in row["districts"]}), 10)
            self.assertTrue(all(entry["district_id"] in self.aliases.values() for entry in row["districts"]))
            self.assertEqual(set(row["district_values"]), set(self.aliases.values()))
            for entry in row["districts"]:
                self.assertEqual(row["district_values"][entry["district_id"]]["value"], entry["value"])


if __name__ == "__main__":
    unittest.main()
