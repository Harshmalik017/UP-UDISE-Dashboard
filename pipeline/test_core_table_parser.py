import unittest
from types import SimpleNamespace

from pipeline.core_table_parser import (
    _cell_json,
    _header_rows,
    _merged_header_value,
    _table_header_paths,
    _table_spec_data,
)
from pipeline.source_loader import SourceCell


class FakeReader:
    def __init__(self, rows, merged_ranges=()):
        self.rows = rows
        self.sheet_info = {"Tab-1": SimpleNamespace(merged_ranges=merged_ranges)}

    def iter_rows(self, sheet_name):
        if sheet_name != "Tab-1":
            raise AssertionError(f"Unexpected sheet: {sheet_name}")
        return iter(self.rows)


class CoreTableParserTests(unittest.TestCase):
    def test_header_rows_accepts_table_specific_ranges(self):
        self.assertEqual(_header_rows("2-4,6,8-8"), [2, 3, 4, 6, 8])

    def test_merged_headers_expand_only_inside_declared_merge(self):
        rows = {
            2: (SourceCell(None, "Group"), SourceCell(None, None), SourceCell(None, None)),
            3: (SourceCell(None, "District"), SourceCell(None, None), SourceCell(None, "Count")),
        }
        merged = ("A2:B2",)
        self.assertEqual(_merged_header_value(2, 2, rows, merged), "Group")
        self.assertIsNone(_merged_header_value(3, 2, rows, merged))

    def test_vertical_merges_do_not_repeat_header_path_segments(self):
        rows = [
            (SourceCell(None, "Table title"), SourceCell(None, None), SourceCell(None, None)),
            (SourceCell(None, "District"), SourceCell(None, "Number of teachers"), SourceCell(None, None)),
            (SourceCell(None, None), SourceCell(None, 0), SourceCell(None, 1)),
            (SourceCell(None, "District A"), SourceCell(None, 5), SourceCell(None, 6)),
        ]
        spec = {
            "table_inventory_id": "WB-UP-T46",
            "workbook_code": "WB-UP",
            "sheet": "Tab-1",
            "source_family": "UDISE+ core",
            "reference_period": "2025-26",
            "geographic_grain": "District (75 canonical districts)",
            "dimension_columns": "1",
            "measure_columns": "2",
            "data_start_row": "4",
            "data_end_row": "4",
            "header_rows": "2-3",
            "max_col": "3",
        }

        record = _table_spec_data(
            FakeReader(rows, ("A2:A3", "B2:C2")),
            spec,
            {"District A"},
        )

        self.assertEqual(record["header_paths"]["A"], ["District"])
        self.assertEqual(record["header_paths"]["B"], ["Number of teachers", "0"])
        self.assertEqual(record["header_paths"]["C"], ["Number of teachers", "1"])

    def test_finance_percentages_inherit_the_adjacent_year_header(self):
        periods = [
            "2014-15 (RE)",
            "2015-16 (ACTUAL)",
            "2016-17 (ACTUAL)",
            "2017-18 (ACTUAL)",
            "2018-19 (ACTUAL)",
            "2019-20 (ACTUAL)",
            "2020-21 (ACTUAL)",
            "2021-22 (REVISED ESTIMATE)",
            "2022-23 (BUDGET ESTIMATE)",
        ]
        header = [SourceCell(None, None) for _ in range(19)]
        header[0] = SourceCell(None, "State")
        for index, period in enumerate(periods):
            year_column = index * 2 + 1
            header[year_column] = SourceCell(None, period)
            header[year_column + 1] = SourceCell(
                None,
                "% AGE TO TOTAL EXP. ON EDUCATION",
            )
        spec = {
            "table_inventory_id": "WB-IN-T39",
            "sheet": "Tab-39",
            "header_rows": "2-2",
            "max_col": "19",
        }

        paths = _table_header_paths(
            spec,
            [(SourceCell(None, "Title"),), tuple(header)],
            (),
        )

        self.assertEqual(
            paths["C"],
            ["2014-15 (RE)", "% AGE TO TOTAL EXP. ON EDUCATION"],
        )
        self.assertEqual(
            paths["S"],
            [
                "2022-23 (BUDGET ESTIMATE)",
                "% AGE TO TOTAL EXP. ON EDUCATION",
            ],
        )
        self.assertEqual(len({tuple(value) for value in paths.values()}), len(paths))

    def test_parser_keeps_raw_marker_and_does_not_skip_final_geo_rows(self):
        rows = [
            (SourceCell(None, "Table title"), SourceCell(None, None), SourceCell(None, None)),
            (SourceCell(None, "District"), SourceCell(None, "Measure"), SourceCell(None, None)),
            (SourceCell(None, "District A"), SourceCell(None, 1), SourceCell(None, None)),
            (SourceCell(None, "District B"), SourceCell(None, "NA"), SourceCell(None, None)),
            (SourceCell(None, "Return to Index Page"), SourceCell(None, None), SourceCell(None, None)),
        ]
        reader = FakeReader(rows, ("A1:C1",))
        spec = {
            "table_inventory_id": "WB-IN-T1",
            "workbook_code": "WB-IN",
            "sheet": "Tab-1",
            "source_family": "UDISE+ core",
            "reference_period": "2025-26",
            "geographic_grain": "State/UT list",
            "dimension_columns": "1",
            "measure_columns": "1",
            "data_start_row": "3",
            "data_end_row": "3",
            "header_rows": "1-2",
            "max_col": "3",
        }

        record = _table_spec_data(reader, spec, {"District A", "District B"})

        self.assertEqual(record["parsed_body"]["end_row"], 4)
        self.assertEqual(record["parsed_body"]["row_count"], 2)
        self.assertEqual(record["parsed_body"]["column_count"], 3)
        self.assertEqual(record["rows"][1]["cells"][1]["value"], "NA")
        self.assertEqual(record["rows"][1]["cells"][1]["value_status"], "source_marker")
        self.assertEqual(record["header_paths"]["B"], ["Table title", "Measure"])
        self.assertEqual(_cell_json(SourceCell("=1+1", 2)), {"value": 2, "formula": "=1+1"})

    def test_district_geography_column_comes_from_table_header(self):
        rows = [
            (SourceCell(None, "Management"), SourceCell(None, "State"), SourceCell(None, "District")),
            (SourceCell(None, "State Government"), SourceCell(None, "Uttar Pradesh"), SourceCell(None, "Agra")),
            (SourceCell(None, "Other schools"), SourceCell(None, "Uttar Pradesh"), SourceCell(None, "Lalitpur")),
            (SourceCell(None, "All Management"), SourceCell(None, "Uttar Pradesh"), SourceCell(None, None)),
            (SourceCell(None, "Return to Index Page"), SourceCell(None, None), SourceCell(None, None)),
        ]
        spec = {
            "table_inventory_id": "WB-UP-T15",
            "workbook_code": "WB-UP",
            "sheet": "Tab-1",
            "source_family": "UDISE+ core",
            "reference_period": "2025-26",
            "geographic_grain": "District (75 canonical districts)",
            "dimension_columns": "3",
            "measure_columns": "1",
            "data_start_row": "2",
            "data_end_row": "3",
            "header_rows": "1",
            "max_col": "3",
        }

        record = _table_spec_data(
            FakeReader(rows),
            spec,
            {"Uttar Pradesh", "Agra", "Lalitpur"},
        )

        self.assertEqual(record["geography_column"], "C")
        self.assertEqual(record["parsed_body"]["end_row"], 3)
        self.assertEqual(record["parsed_body"]["row_count"], 2)

    def test_cell_serialization_preserves_all_markers_blanks_zero_and_negative(self):
        for marker in ("-", "NA", "na", "Not available", "*"):
            self.assertEqual(
                _cell_json(SourceCell(None, marker)),
                {"value": marker, "value_status": "source_marker"},
            )
        self.assertEqual(
            _cell_json(SourceCell(None, None)),
            {"value": None, "value_status": "blank"},
        )
        self.assertEqual(_cell_json(SourceCell(None, 0)), {"value": 0})
        self.assertEqual(_cell_json(SourceCell(None, -7)), {"value": -7})


if __name__ == "__main__":
    unittest.main()
