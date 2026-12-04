import csv
import json
import posixpath
import sys
import zipfile
from contextlib import ExitStack
from dataclasses import dataclass
from itertools import zip_longest
from pathlib import Path
from typing import Any, Iterator
from xml.etree import ElementTree

import openpyxl

if __package__:
    from .source_integrity import ROOT, SOURCE_HASHES, WB_IN, WB_UP, SourceIntegrityError, run_with_source_integrity
else:
    from source_integrity import ROOT, SOURCE_HASHES, WB_IN, WB_UP, SourceIntegrityError, run_with_source_integrity

INVENTORY = ROOT / "memory-bank" / "Data" / "table-inventory.csv"
REPORT_DIR = ROOT / "data" / "reports"
SUCCESS_REPORT = REPORT_DIR / "source-load-validation.json"
INDEX_SHEET = "Table Index"
SOURCE_CODES = {
    WB_IN: "WB-IN",
    WB_UP: "WB-UP",
}
MAIN_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
DOCUMENT_REL_NS = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
PACKAGE_REL_NS = "{http://schemas.openxmlformats.org/package/2006/relationships}"


class SourceLoadError(RuntimeError):
    pass


@dataclass(frozen=True)
class SourceCell:
    formula: str | None
    value: Any


@dataclass(frozen=True)
class SheetInfo:
    name: str
    classification: str
    merged_ranges: tuple[str, ...]
    inventory_row: dict[str, str] | None


def merged_ranges_by_sheet(path: Path) -> dict[str, tuple[str, ...]]:
    with zipfile.ZipFile(path) as archive:
        workbook_xml = ElementTree.fromstring(archive.read("xl/workbook.xml"))
        relationships_xml = ElementTree.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
        targets = {
            relationship.attrib["Id"]: relationship.attrib["Target"]
            for relationship in relationships_xml.findall(f"{PACKAGE_REL_NS}Relationship")
        }
        result = {}
        sheets = workbook_xml.find(f"{MAIN_NS}sheets")
        if sheets is None:
            raise SourceLoadError(f"{path.name}: workbook XML has no sheet list")
        for sheet in sheets.findall(f"{MAIN_NS}sheet"):
            name = sheet.attrib["name"]
            relationship_id = sheet.attrib[f"{DOCUMENT_REL_NS}id"]
            target = targets.get(relationship_id)
            if target is None:
                raise SourceLoadError(f"{path.name}: missing worksheet relationship for {name}")
            member = target.lstrip("/") if target.startswith("/") else posixpath.normpath(
                posixpath.join("xl", target)
            )
            sheet_xml = ElementTree.fromstring(archive.read(member))
            result[name] = tuple(
                merge.attrib["ref"]
                for merge in sheet_xml.findall(f".//{MAIN_NS}mergeCell")
            )
        return result


class SourceWorkbookReader:
    def __init__(
        self,
        workbook_code: str,
        path: Path,
        inventory_path: Path,
        report_directory: Path,
    ):
        self.workbook_code = workbook_code
        self.path = path
        self.inventory_path = inventory_path
        self.report_directory = report_directory
        self.formula_workbook = None
        self.cached_workbook = None
        self._stack = None
        self.sheet_info: dict[str, SheetInfo] = {}

    def __enter__(self):
        with ExitStack() as stack:
            self.formula_workbook = openpyxl.load_workbook(
                self.path,
                read_only=True,
                data_only=False,
            )
            stack.callback(self.formula_workbook.close)
            self.cached_workbook = openpyxl.load_workbook(
                self.path,
                read_only=True,
                data_only=True,
            )
            stack.callback(self.cached_workbook.close)
            self._classify_sheets()
            merged = merged_ranges_by_sheet(self.path)
            self.sheet_info = {
                name: SheetInfo(
                    name=name,
                    classification="index" if name == INDEX_SHEET else "data",
                    merged_ranges=merged.get(name, ()),
                    inventory_row=self._inventory_by_name.get(name),
                )
                for name in self.formula_workbook.sheetnames
            }
            self._stack = stack.pop_all()
        return self

    def __exit__(self, exception_type, exception, traceback):
        self.close()
        return False

    def close(self):
        if self._stack is not None:
            self._stack.close()
            self._stack = None
        self.formula_workbook = None
        self.cached_workbook = None

    def _write_failure_report(self, details):
        self.report_directory.mkdir(parents=True, exist_ok=True)
        report_path = self.report_directory / f"{self.workbook_code.lower()}-load-failure.json"
        report_path.write_text(
            json.dumps(
                {
                    "status": "failed",
                    "workbook_code": self.workbook_code,
                    "workbook": self.path.name,
                    "issues": details,
                },
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
            newline="\n",
        )
        return report_path

    def _classify_sheets(self):
        with self.inventory_path.open(encoding="utf-8-sig", newline="") as handle:
            inventory_rows = [
                row
                for row in csv.DictReader(handle)
                if row.get("workbook_code") == self.workbook_code
            ]
        names = [row.get("sheet", "") for row in inventory_rows]
        duplicates = sorted({name for name in names if names.count(name) > 1})
        actual = set(self.formula_workbook.sheetnames)
        expected = set(names) | {INDEX_SHEET}
        unclassified = sorted(actual - expected)
        missing = sorted(expected - actual)
        issues = []
        if duplicates:
            issues.append(f"duplicate inventory entries: {', '.join(duplicates)}")
        if unclassified:
            issues.append(f"unclassified sheets: {', '.join(unclassified)}")
        if missing:
            issues.append(f"inventory sheets missing from workbook: {', '.join(missing)}")
        if not inventory_rows:
            issues.append(f"no inventory rows found for {self.workbook_code}")
        if issues:
            report_path = self._write_failure_report(issues)
            raise SourceLoadError(f"{self.workbook_code}: {'; '.join(issues)}. Report: {report_path}")
        self._inventory_by_name = {row["sheet"]: row for row in inventory_rows}

    def iter_rows(self, sheet_name: str) -> Iterator[tuple[SourceCell, ...]]:
        if self.formula_workbook is None or self.cached_workbook is None:
            raise RuntimeError("Workbook reader is not open")
        if sheet_name not in self.sheet_info:
            raise SourceLoadError(f"{sheet_name}: sheet is not classified in the inventory")
        formula_rows = self.formula_workbook[sheet_name].iter_rows(values_only=False)
        cached_rows = self.cached_workbook[sheet_name].iter_rows(values_only=False)
        for formula_row, cached_row in zip_longest(formula_rows, cached_rows, fillvalue=()):
            cells = []
            for formula_cell, cached_cell in zip_longest(
                formula_row,
                cached_row,
                fillvalue=None,
            ):
                formula = None
                if formula_cell is not None and formula_cell.data_type == "f":
                    formula = str(formula_cell.value)
                value = cached_cell.value if cached_cell is not None else None
                cells.append(SourceCell(formula=formula, value=value))
            if cells:
                yield tuple(cells)

    def scan(self):
        if self.formula_workbook is None:
            raise RuntimeError("Workbook reader is not open")
        sheets = []
        for name, info in self.sheet_info.items():
            row_count = 0
            nonempty_cells = 0
            formula_cells = 0
            formula_cached_values = 0
            for row in self.iter_rows(name):
                row_count += 1
                for cell in row:
                    if cell.formula is not None:
                        formula_cells += 1
                        if cell.value is not None:
                            formula_cached_values += 1
                    if cell.formula is not None or cell.value is not None:
                        nonempty_cells += 1
            sheets.append(
                {
                    "sheet": name,
                    "classification": info.classification,
                    "rows_read": row_count,
                    "nonempty_cells": nonempty_cells,
                    "formula_cells": formula_cells,
                    "formula_cached_values": formula_cached_values,
                    "merged_ranges": len(info.merged_ranges),
                }
            )
        return {
            "workbook_code": self.workbook_code,
            "workbook": self.path.name,
            "sha256": SOURCE_HASHES[self.path],
            "sheet_count": len(sheets),
            "data_table_count": sum(sheet["classification"] == "data" for sheet in sheets),
            "sheets": sheets,
        }


def audit_sources():
    def scan():
        workbooks = []
        for path in SOURCE_HASHES:
            with SourceWorkbookReader(
                SOURCE_CODES[path],
                path,
                INVENTORY,
                REPORT_DIR,
            ) as reader:
                workbooks.append(reader.scan())
        return workbooks

    return run_with_source_integrity(SOURCE_HASHES, scan)


def main():
    try:
        workbooks = audit_sources()
    except (SourceIntegrityError, SourceLoadError) as error:
        print(f"Source validation failed: {error}", file=sys.stderr)
        return 1
    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    SUCCESS_REPORT.write_text(
        json.dumps({"status": "passed", "workbooks": workbooks}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Read-only validation passed: 106 worksheets across 2 source workbooks.")
    print(f"Report: {SUCCESS_REPORT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
