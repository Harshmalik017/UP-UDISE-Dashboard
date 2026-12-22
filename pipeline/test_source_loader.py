import csv
import hashlib
import json
import tempfile
import unittest
from pathlib import Path

import openpyxl

from pipeline.source_loader import SourceLoadError, SourceWorkbookReader


class SourceWorkbookReaderTests(unittest.TestCase):
    def setUp(self):
        self.temporary_directory = tempfile.TemporaryDirectory()
        self.root = Path(self.temporary_directory.name)
        self.workbook_path = self.root / "source.xlsx"
        self.inventory_path = self.root / "table-inventory.csv"
        self.report_directory = self.root / "reports"
        self._write_workbook()
        self._write_inventory(["Tab-1"])

    def tearDown(self):
        self.temporary_directory.cleanup()

    def _write_workbook(self, extra_sheet=None):
        workbook = openpyxl.Workbook()
        sheet = workbook.active
        sheet.title = "Tab-1"
        sheet.merge_cells("A1:B1")
        sheet["A1"] = "Merged heading"
        sheet["C1"] = "=1+2"
        sheet["A2"] = "-"
        workbook.create_sheet("Table Index")
        if extra_sheet:
            workbook.create_sheet(extra_sheet)
        workbook.save(self.workbook_path)
        workbook.close()

    def _write_inventory(self, sheets):
        with self.inventory_path.open("w", encoding="utf-8", newline="") as handle:
            writer = csv.DictWriter(handle, fieldnames=["workbook_code", "sheet"])
            writer.writeheader()
            writer.writerows({"workbook_code": "WB-UP", "sheet": name} for name in sheets)

    def test_reads_formulas_cached_values_and_merge_ranges_read_only(self):
        before = hashlib.sha256(self.workbook_path.read_bytes()).hexdigest()

        with SourceWorkbookReader(
            "WB-UP",
            self.workbook_path,
            self.inventory_path,
            self.report_directory,
        ) as reader:
            self.assertTrue(reader.formula_workbook.read_only)
            self.assertTrue(reader.cached_workbook.read_only)
            self.assertEqual(reader.sheet_info["Table Index"].classification, "index")
            self.assertEqual(reader.sheet_info["Tab-1"].merged_ranges, ("A1:B1",))
            rows = list(reader.iter_rows("Tab-1"))

        self.assertEqual(rows[0][2].formula, "=1+2")
        self.assertIsNone(rows[0][2].value)
        self.assertEqual(rows[1][0].value, "-")
        self.assertEqual(hashlib.sha256(self.workbook_path.read_bytes()).hexdigest(), before)

    def test_unclassified_sheet_writes_failure_report_and_stops(self):
        self._write_workbook(extra_sheet="Unclassified")

        with self.assertRaisesRegex(SourceLoadError, "unclassified sheets: Unclassified"):
            with SourceWorkbookReader(
                "WB-UP",
                self.workbook_path,
                self.inventory_path,
                self.report_directory,
            ):
                self.fail("unclassified workbook should not be yielded")

        report = self.report_directory / "wb-up-load-failure.json"
        self.assertTrue(report.exists())
        payload = json.loads(report.read_text(encoding="utf-8"))
        self.assertEqual(payload["status"], "failed")
        self.assertIn("unclassified sheets: Unclassified", payload["issues"])


if __name__ == "__main__":
    unittest.main()
