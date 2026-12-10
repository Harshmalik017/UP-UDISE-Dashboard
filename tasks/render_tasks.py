#!/usr/bin/env python3
"""Validate tasks/TASK_REGISTER.csv and render the Markdown task views.

Standard library only. Run from any directory:  py -3.11 render_tasks.py
The CSV is canonical. Every generated Markdown file is overwritten on each run,
and the run stops without writing anything if validation fails.
"""

import csv
import heapq
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

TASKS_DIR = Path(__file__).resolve().parent
REPO_ROOT = TASKS_DIR.parent
REGISTER = TASKS_DIR / "TASK_REGISTER.csv"
GENERATED_DOCS = {"tasks/MASTER_TASKS.md"}

HEADER = [
    "Task_ID", "Phase", "Module", "Task_Title", "Description", "Priority", "Status",
    "Dependencies", "Deliverable", "Acceptance_Criteria", "Estimated_Effort",
    "Related_Requirement", "Related_Document", "Owner", "Notes",
]
STATUSES = ["Not Started", "In Progress", "Blocked", "In Review", "Done"]
PRIORITIES = ["Critical", "High", "Medium", "Low"]
OWNERS = ["AI Agent", "Developer", "External"]
EFFORT = "Not estimated - capacity not established"
PHASES = [
    "1 Project Discovery", "2 Data Engineering", "3 Project Foundation",
    "4 Design System", "5 Application Layout", "6 Dashboard Home",
    "7 State Factsheet", "8 District Factsheet", "9 Education Analytics",
    "10 District Map", "11 Filters and Interactions", "12 Comparative Analysis",
    "13 Reports and Downloads", "14 Methodology and Documentation",
    "15 Testing and QA", "16 Docker and Vercel", "17 Final Release",
]
FR_IDS = [f"FR-{i:03d}" for i in range(1, 26)]
NFR_IDS = [f"NFR-{i:03d}" for i in range(1, 17)]
RESERVED = (
    [f"DISC-{i:03d}" for i in range(1, 6)]
    + [f"DOC-{i:03d}" for i in range(1, 8)]
    + ["TASK-001", "TASK-002", "QA-001", "QA-002"]
)
ID_RE = re.compile(r"^[A-Z]+-\d{3}(\.\d+)?$")
PRI_RANK = {p: i for i, p in enumerate(PRIORITIES)}
NOT_DONE_READY = ("Not Started", "In Progress")
AUTH_GATE = "FOUND-000"
# Product, resolution and approval tasks that are not executable implementation work.
# They are exempt from the authorisation gate but still appear in the register.
DECISION_IDS = {
    "FOUND-000", "DATA-010", "DATA-011", "COMP-001", "EXPORT-001.2", "MAP-001.3", "RELEASE-006",
}
BLOCKED_NOTE_PHRASES = ("blocked:", "resolution owner", "resolution action")
REQUIRED_NONEMPTY = [
    "Task_ID", "Phase", "Module", "Task_Title", "Description", "Priority", "Status",
    "Deliverable", "Acceptance_Criteria", "Estimated_Effort", "Related_Requirement",
    "Related_Document", "Owner", "Notes",
]


def split_list(value, sep=";"):
    return [part.strip() for part in value.split(sep) if part.strip()]


def phase_no(task):
    match = re.match(r"(\d+) ", task["Phase"])
    return int(match.group(1)) if match else 99


def natkey(task_id):
    return tuple((0, int(p)) if p.isdigit() else (1, p) for p in re.split(r"(\d+)", task_id) if p)


def parent_of(task_id):
    return task_id.rsplit(".", 1)[0] if "." in task_id else None


def prerequisites(task, children):
    """Dependencies that gate starting a task. A parent's edges to its own children are rollups."""
    own_children = set(children.get(task["Task_ID"], []))
    return [dep for dep in split_list(task["Dependencies"]) if dep not in own_children]


def milestone_of(task):
    match = re.search(r"\bM(\d)\b", task["Notes"])
    return int(match.group(1)) if match else None


def md(value):
    return str(value).replace("|", "\\|").replace("\n", " ")


def load_rows():
    with REGISTER.open(newline="", encoding="utf-8") as handle:
        reader = csv.reader(handle)
        header = next(reader, None)
        rows = [(lineno, rec) for lineno, rec in enumerate(reader, start=2)]
    return header, rows


def topo_order(by_id):
    indegree = {tid: 0 for tid in by_id}
    dependents = defaultdict(list)
    for tid, task in by_id.items():
        for dep in split_list(task["Dependencies"]):
            if dep in by_id and dep != tid:
                indegree[tid] += 1
                dependents[dep].append(tid)

    def item(tid):
        return (phase_no(by_id[tid]), natkey(tid), tid)

    heap = [item(tid) for tid, n in indegree.items() if n == 0]
    heapq.heapify(heap)
    order = []
    while heap:
        tid = heapq.heappop(heap)[2]
        order.append(tid)
        for child in dependents[tid]:
            indegree[child] -= 1
            if indegree[child] == 0:
                heapq.heappush(heap, item(child))
    leftover = sorted(set(by_id) - set(order), key=natkey)
    return order, leftover


def validate(header, raw_rows):
    errors = []
    if header != HEADER:
        errors.append(f"Header mismatch: {header}")

    tasks = []
    for lineno, rec in raw_rows:
        if len(rec) != len(HEADER):
            errors.append(f"line {lineno}: {len(rec)} fields, expected {len(HEADER)}")
            continue
        task = dict(zip(HEADER, rec))
        task["_line"] = lineno
        tasks.append(task)

    counts = Counter(t["Task_ID"] for t in tasks)
    for tid, n in counts.items():
        if n > 1:
            errors.append(f"duplicate Task_ID {tid} ({n} rows)")
    by_id = {}
    for task in tasks:
        by_id.setdefault(task["Task_ID"], task)

    children = defaultdict(list)
    for tid in by_id:
        parent = parent_of(tid)
        if parent:
            children[parent].append(tid)

    doc_cache = {}
    for task in tasks:
        tid = task["Task_ID"]
        where = f"{tid} (line {task['_line']})"
        for field in REQUIRED_NONEMPTY:
            if not task[field].strip():
                errors.append(f"{where}: empty {field}")
        if not ID_RE.match(tid):
            errors.append(f"{where}: malformed Task_ID")
        if task["Phase"] not in PHASES:
            errors.append(f"{where}: unknown Phase '{task['Phase']}'")
        if task["Status"] not in STATUSES:
            errors.append(f"{where}: invalid Status '{task['Status']}'")
        if task["Priority"] not in PRIORITIES:
            errors.append(f"{where}: invalid Priority '{task['Priority']}'")
        if task["Owner"] not in OWNERS:
            errors.append(f"{where}: invalid Owner '{task['Owner']}'")
        if task["Estimated_Effort"] != EFFORT:
            errors.append(f"{where}: Estimated_Effort must be '{EFFORT}'")
        if task["Owner"] == "External" and task["Status"] != "Blocked":
            errors.append(f"{where}: External-owned task must be Blocked")
        if task["Status"] == "Blocked":
            notes = task["Notes"].lower()
            for phrase in BLOCKED_NOTE_PHRASES:
                if phrase not in notes:
                    errors.append(f"{where}: Blocked task Notes must include '{phrase}'")
        if task["Status"] == "Done":
            for dep in split_list(task["Dependencies"]):
                if dep in by_id and by_id[dep]["Status"] != "Done":
                    errors.append(f"{where}: Done task has dependency {dep} with status {by_id[dep]['Status']}")
        if milestone_of(task) is None:
            errors.append(f"{where}: Notes must start with a milestone tag M0-M9")

        parent = parent_of(tid)
        if parent and parent not in by_id:
            errors.append(f"{where}: parent {parent} missing")

        for dep in split_list(task["Dependencies"]):
            if dep == tid:
                errors.append(f"{where}: self dependency")
            elif dep not in by_id:
                errors.append(f"{where}: dependency {dep} not in register")

        for token in split_list(task["Related_Requirement"]):
            if token not in FR_IDS + NFR_IDS:
                errors.append(f"{where}: unknown requirement '{token}'")

        for doc in split_list(task["Related_Document"]):
            if doc not in doc_cache:
                doc_cache[doc] = doc in GENERATED_DOCS or (REPO_ROOT / doc).exists()
            if not doc_cache[doc]:
                errors.append(f"{where}: Related_Document not found: {doc}")

    for parent, kids in children.items():
        if parent not in by_id:
            continue
        missing = set(kids) - set(split_list(by_id[parent]["Dependencies"]))
        if missing:
            errors.append(f"{parent}: parent does not depend on children {sorted(missing)}")

    order, leftover = topo_order(by_id)
    if leftover:
        errors.append(f"dependency cycle among: {leftover}")

    for dec in sorted(DECISION_IDS - set(by_id)):
        errors.append(f"DECISION_IDS entry {dec} is not in the register")
    if AUTH_GATE in by_id and not leftover:
        dependents = defaultdict(list)
        for tid, task in by_id.items():
            for dep in prerequisites(task, children):
                dependents[dep].append(tid)
        authorised = {AUTH_GATE}
        frontier = [AUTH_GATE]
        while frontier:
            for child in dependents[frontier.pop()]:
                if child not in authorised:
                    authorised.add(child)
                    frontier.append(child)
        for tid, task in by_id.items():
            executable = (
                phase_no(task) >= 2 and not children.get(tid) and task["Owner"] != "External"
                and tid not in DECISION_IDS
            )
            if executable and tid not in authorised:
                errors.append(f"{tid}: executable implementation task is not gated on {AUTH_GATE}")
    elif AUTH_GATE not in by_id:
        errors.append(f"authorisation gate {AUTH_GATE} is missing from the register")

    covered = set()
    for task in tasks:
        covered.update(split_list(task["Related_Requirement"]))
    for req in FR_IDS + NFR_IDS:
        if req not in covered:
            errors.append(f"requirement {req} is not covered by any task")

    for rid in RESERVED:
        n = counts.get(rid, 0)
        if n != 1:
            errors.append(f"reserved Phase One ID {rid} appears {n} times (expected 1)")

    return tasks, by_id, children, errors


def kind_of(tid, children):
    if children.get(tid):
        return "Parent"
    return "Subtask" if "." in tid else "Leaf"


def status_counts(tasks):
    return Counter(t["Status"] for t in tasks)


def ready_tasks(tasks, by_id, children):
    ready = []
    for task in tasks:
        if task["Status"] not in NOT_DONE_READY or children.get(task["Task_ID"]):
            continue
        if all(by_id[d]["Status"] == "Done" for d in prerequisites(task, children)):
            ready.append(task)
    ready.sort(key=lambda t: (PRI_RANK[t["Priority"]], natkey(t["Task_ID"])))
    return ready


def totals_table(tasks, children):
    kinds = Counter(kind_of(t["Task_ID"], children) for t in tasks)
    leaves = kinds["Subtask"] + kinds["Leaf"]
    lines = [
        "| Measure | Count |",
        "|---|---:|",
        f"| Parents (tasks with children) | {kinds['Parent']} |",
        f"| Subtasks (dotted IDs, no children) | {kinds['Subtask']} |",
        f"| Top-level leaves (no children, no dot) | {kinds['Leaf']} |",
        f"| Leaves (subtasks + top-level leaves) | {leaves} |",
        f"| Total rows (parents + leaves) | {len(tasks)} |",
    ]
    return lines, kinds, leaves


def status_table(tasks, children):
    lines = [
        "| Status | Parents | Subtasks | Top-level leaves | Total |",
        "|---|---:|---:|---:|---:|",
    ]
    totals = Counter()
    for status in STATUSES:
        sub = [t for t in tasks if t["Status"] == status]
        k = Counter(kind_of(t["Task_ID"], children) for t in sub)
        totals.update(k)
        lines.append(f"| {status} | {k['Parent']} | {k['Subtask']} | {k['Leaf']} | {len(sub)} |")
    lines.append(
        f"| **Total** | {totals['Parent']} | {totals['Subtask']} | {totals['Leaf']} | {len(tasks)} |"
    )
    return lines


def task_table(rows):
    lines = [
        "| ID | Title | Status | Priority | Owner | Dependencies |",
        "|---|---|---|---|---|---|",
    ]
    for t in rows:
        deps = "; ".join(split_list(t["Dependencies"])) or "(none)"
        lines.append(
            f"| {md(t['Task_ID'])} | {md(t['Task_Title'])} | {t['Status']} | "
            f"{t['Priority']} | {t['Owner']} | {md(deps)} |"
        )
    return lines


def render_master(tasks, children):
    lines = [
        "# Master Task List",
        "",
        "Generated by `render_tasks.py` from [TASK_REGISTER.csv](TASK_REGISTER.csv). Do not edit by hand.",
        "",
        "## Totals",
        "",
    ]
    tlines, _, _ = totals_table(tasks, children)
    lines += tlines + ["", "### Status counts", ""] + status_table(tasks, children) + [""]
    lines += ["## Phases", ""]
    for number, name in enumerate(PHASES, start=1):
        phase_tasks = [t for t in tasks if phase_no(t) == number]
        if not phase_tasks:
            continue
        lines += [f"### {name}", ""]
        lines += [f"Rows: {len(phase_tasks)}.", ""]
        lines += task_table(phase_tasks)
        st = status_counts(phase_tasks)
        status_line = ", ".join(f"{s}: {st.get(s, 0)}" for s in STATUSES)
        lines += ["", f"Phase totals - {status_line}; total {len(phase_tasks)}.", ""]
    return "\n".join(lines) + "\n"


def build_outputs(tasks, by_id, children):
    return {"MASTER_TASKS.md": render_master(tasks, children)}, ready_tasks(tasks, by_id, children)


def stale_files(outputs, directory):
    stale = []
    for name, text in outputs.items():
        path = directory / name
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            stale.append(name)
    return stale


def write(name, text):
    (TASKS_DIR / name).write_text(text, encoding="utf-8", newline="\n")


def main(argv=None):
    check_only = "--check" in (sys.argv[1:] if argv is None else argv)
    header, raw_rows = load_rows()
    tasks, by_id, children, errors = validate(header, raw_rows)
    if errors:
        print(f"VALIDATION FAILED: {len(errors)} issue(s). Nothing was written.")
        for err in errors:
            print(f" - {err}")
        return 1

    outputs, ready = build_outputs(tasks, by_id, children)
    _, kinds, leaves = totals_table(tasks, children)
    st = status_counts(tasks)
    print("Validation passed.")
    print(
        f"Rows {len(tasks)}: parents {kinds['Parent']}, subtasks {kinds['Subtask']}, "
        f"top-level leaves {kinds['Leaf']}, leaves {leaves}."
    )
    print("Status: " + ", ".join(f"{s} {st.get(s, 0)}" for s in STATUSES))
    print("Next ready: " + ", ".join(t["Task_ID"] for t in ready[:5]))

    if check_only:
        stale = stale_files(outputs, TASKS_DIR)
        if stale:
            print(f"STALE: {len(stale)} rendered file(s) differ from the register: " + ", ".join(stale))
            print("Run py -3.11 render_tasks.py to regenerate. Nothing was written.")
            return 1
        print(f"Rendered views are current ({len(outputs)} files). Nothing was written.")
        return 0

    for name, text in outputs.items():
        write(name, text)
    print(f"Wrote {len(outputs)} Markdown files to {TASKS_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
