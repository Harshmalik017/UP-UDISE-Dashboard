import json
import unittest
from unittest.mock import patch
from pathlib import Path

from openpyxl import Workbook

from pipeline.build_finance import OUTPUT, SHEETS, extract_sheet, publication_bytes
from pipeline.source_integrity import SourceIntegrityError


class FinanceTests(unittest.TestCase):
    def test_preserves_raw_markers_formulas_formats_and_unlabelled_rows(self):
        source = Workbook().active
        cached = Workbook().active
        source.title = cached.title = "PAB_Test"
        for sheet in (source, cached):
            sheet.append(["Title"])
            sheet.append(["Source"])
            sheet.append([])
            sheet.append(["Activity", "Amount", "Share", "Marker", "Working"])
            sheet.append(["Example", 0, 0.125, "NA", None])
            sheet.append([None, 42, None, "-", None])
            sheet["B5"].number_format = "#,##0.00"
            sheet["C5"].number_format = "0.0%"
        source["E5"] = '=IF(B5>0,"Yes","")'
        source["E6"] = "=B6*2"
        cached["E6"] = 84
        result = extract_sheet(source, cached, "2026-27", "Example", [(4, 6)])
        self.assertEqual([row["number"] for row in result["rows"]], [1, 2, 4, 5, 6])
        fifth = {cell["column"]: cell for cell in result["rows"][3]["cells"]}
        self.assertEqual(fifth["B"]["value"], 0)
        self.assertEqual(fifth["C"]["value"], 0.125)
        self.assertEqual(fifth["C"]["format"], "0.0%")
        self.assertEqual(fifth["D"]["value"], "NA")
        self.assertIsNone(fifth["E"]["value"])
        self.assertEqual(fifth["E"]["formula"], '=IF(B5>0,"Yes","")')
        sixth = {cell["column"]: cell for cell in result["rows"][4]["cells"]}
        self.assertNotIn("A", sixth)
        self.assertEqual(sixth["E"]["value"], 84)
        self.assertEqual(sixth["E"]["formula"], "=B6*2")

    def test_rejects_excel_errors_unknown_formats_and_changed_table_boundaries(self):
        for problem in ("error", "format", "boundary"):
            with self.subTest(problem=problem):
                source = Workbook().active
                cached = Workbook().active
                source["A1"] = cached["A1"] = "Example"
                if problem == "error":
                    source["B1"] = cached["B1"] = "#DIV/0!"
                elif problem == "format":
                    source["A1"].number_format = "yyyy-mm-dd"
                with self.assertRaises(ValueError):
                    extract_sheet(source, cached, "2026-27", "Example",
                                  [(2, 3)] if problem == "boundary" else [(1, 1)])

    def test_hash_failure_stops_extraction(self):
        with patch("pipeline.source_integrity.verify_source_hashes",
                   side_effect=SourceIntegrityError("changed workbook")):
            with patch("pipeline.build_finance.extract") as extractor:
                with self.assertRaises(SourceIntegrityError):
                    publication_bytes(Path("changed.xlsx"))
                extractor.assert_not_called()

    def test_committed_snapshot_covers_all_sheets_and_source_workings(self):
        publication = json.loads(OUTPUT.read_text())
        self.assertEqual([sheet["name"] for sheet in publication["sheets"]], list(SHEETS))
        self.assertEqual(sum(len(row["cells"]) for sheet in publication["sheets"]
                             for row in sheet["rows"]), 6791)
        sheets = {sheet["name"]: sheet for sheet in publication["sheets"]}
        district_rows = sheets["PAB26_District_Alloc"]["rows"]
        self.assertEqual(len([row for row in district_rows if 5 <= row["number"] <= 79]), 75)
        self.assertTrue(any(cell["column"] == "AT" for row in district_rows for cell in row["cells"]))
        self.assertEqual(len([row for row in sheets["Equity_PAB_Linkage"]["rows"]
                              if row["number"] >= 5]), 16)
        # These disagreements are source evidence, not rounding errors to repair.
        overview = {row["number"]: {cell["column"]: cell["value"] for cell in row["cells"]}
                    for row in sheets["PAB_Overview"]["rows"]}
        self.assertEqual(overview[8]["F"], 1274632)
        self.assertEqual(overview[8]["G"], 1274632.99)
        self.assertEqual(overview[8]["H"], -0.99)


if __name__ == "__main__":
    unittest.main()
