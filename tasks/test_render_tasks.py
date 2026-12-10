"""Focused tests for the task register validator in render_tasks.py.

Run with: py -3.11 tasks\\test_render_tasks.py
"""
import tempfile
import unittest
from pathlib import Path

import render_tasks as rt


def make_row(tid, **overrides):
    values = {
        "Task_ID": tid, "Phase": "3 Project Foundation", "Module": "Module",
        "Task_Title": "Title", "Description": "Description", "Priority": "High",
        "Status": "Not Started", "Dependencies": "", "Deliverable": "Deliverable",
        "Acceptance_Criteria": "Criteria", "Estimated_Effort": rt.EFFORT,
        "Related_Requirement": "FR-001", "Related_Document": "AGENTS.md",
        "Owner": "AI Agent", "Notes": "M3 note",
    }
    values.update(overrides)
    return [values[field] for field in rt.HEADER]


def run_validate(*rows):
    raw = [(i + 2, row) for i, row in enumerate(rows)]
    return rt.validate(rt.HEADER, raw)


def has_error(errors, text):
    return any(text in err for err in errors)


class BlockedAndOwnerRules(unittest.TestCase):
    def test_blocked_internal_task_with_resolution_phrases_is_accepted(self):
        notes = "M3 note. Blocked: needs input. Resolution owner: Developer. Resolution action: supply file."
        _, _, _, errors = run_validate(make_row("X-001", Status="Blocked", Notes=notes))
        self.assertFalse(has_error(errors, "Blocked task Notes"))

    def test_blocked_task_without_resolution_action_is_rejected(self):
        notes = "M3 note. Blocked: needs input. Resolution owner: Developer."
        _, _, _, errors = run_validate(make_row("X-001", Status="Blocked", Notes=notes))
        self.assertTrue(has_error(errors, "X-001 (line 2): Blocked task Notes must include 'resolution action'"))

    def test_external_task_that_is_not_blocked_is_rejected(self):
        _, _, _, errors = run_validate(make_row("X-001", Owner="External", Status="In Progress"))
        self.assertTrue(has_error(errors, "External-owned task must be Blocked"))


class DoneRules(unittest.TestCase):
    def test_done_task_with_open_dependency_is_rejected(self):
        _, _, _, errors = run_validate(
            make_row("X-001", Status="Done", Dependencies="X-002"),
            make_row("X-002", Status="Not Started"),
        )
        self.assertTrue(has_error(errors, "Done task has dependency X-002 with status Not Started"))

    def test_done_parent_with_open_child_is_rejected(self):
        _, _, _, errors = run_validate(
            make_row("X-001", Status="Done", Dependencies="X-001.1"),
            make_row("X-001.1", Status="Not Started"),
        )
        self.assertTrue(has_error(errors, "Done task has dependency X-001.1 with status Not Started"))


class AuthorisationGate(unittest.TestCase):
    def test_phase_two_leaf_not_gated_on_foundation_gate_is_rejected(self):
        _, _, _, errors = run_validate(
            make_row("FOUND-000", Phase="3 Project Foundation"),
            make_row("DATA-002", Phase="2 Data Engineering"),
        )
        self.assertTrue(has_error(errors, "DATA-002: executable implementation task is not gated on FOUND-000"))

    def test_phase_two_leaf_reachable_from_gate_is_accepted(self):
        _, _, _, errors = run_validate(
            make_row("FOUND-000", Phase="3 Project Foundation"),
            make_row("DATA-001", Phase="2 Data Engineering", Dependencies="FOUND-000"),
        )
        self.assertFalse(has_error(errors, "DATA-001: executable"))

    def test_decision_task_is_exempt_from_gate(self):
        _, _, _, errors = run_validate(
            make_row("FOUND-000", Phase="3 Project Foundation"),
            make_row("DATA-010", Phase="2 Data Engineering"),
        )
        self.assertFalse(has_error(errors, "DATA-010: executable"))


class GraphIntegrity(unittest.TestCase):
    def test_duplicate_task_id_is_rejected(self):
        _, _, _, errors = run_validate(make_row("X-001"), make_row("X-001"))
        self.assertTrue(has_error(errors, "duplicate Task_ID X-001"))

    def test_dependency_cycle_is_rejected(self):
        _, _, _, errors = run_validate(
            make_row("X-001", Dependencies="X-002"),
            make_row("X-002", Dependencies="X-001"),
        )
        self.assertTrue(has_error(errors, "dependency cycle"))


class ReadinessAndStaleness(unittest.TestCase):
    def test_only_master_view_is_generated(self):
        tasks, by_id, children, _ = run_validate(make_row("X-001"))
        outputs, _ = rt.build_outputs(tasks, by_id, children)
        self.assertEqual(list(outputs), ["MASTER_TASKS.md"])
        self.assertNotIn("Detail sheet:", outputs["MASTER_TASKS.md"])

    def test_parent_rollup_edge_is_not_a_prerequisite_and_parent_is_not_ready(self):
        tasks, by_id, children, _ = run_validate(
            make_row("X-001", Dependencies="X-001.1"),
            make_row("X-001.1"),
        )
        parent = by_id["X-001"]
        self.assertEqual(rt.prerequisites(parent, children), [])
        ready_ids = [t["Task_ID"] for t in rt.ready_tasks(tasks, by_id, children)]
        self.assertIn("X-001.1", ready_ids)
        self.assertNotIn("X-001", ready_ids)

    def test_stale_files_reports_missing_and_mismatched_views(self):
        with tempfile.TemporaryDirectory() as tmp:
            directory = Path(tmp)
            (directory / "same.md").write_text("current", encoding="utf-8")
            (directory / "differs.md").write_text("old", encoding="utf-8")
            outputs = {"same.md": "current", "differs.md": "new", "missing.md": "new"}
            self.assertEqual(sorted(rt.stale_files(outputs, directory)), ["differs.md", "missing.md"])


if __name__ == "__main__":
    unittest.main()
