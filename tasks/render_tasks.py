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
GENERATED_DOCS = {
    "tasks/README.md",
    "tasks/MASTER_TASKS.md",
    "tasks/TASK_PROGRESS.md",
    "tasks/TASK_DEPENDENCIES.md",
    "tasks/RELEASE_PLAN.md",
}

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
PHASE_FILES = {
    1: "01_Project_Discovery.md", 2: "02_Data_Engineering.md",
    3: "03_Project_Foundation.md", 4: "04_Design_System.md",
    5: "05_Application_Layout.md", 6: "06_Dashboard_Home.md",
    7: "07_State_Factsheet.md", 8: "08_District_Factsheet.md",
    9: "09_Education_Analytics.md", 10: "10_District_Map.md",
    11: "11_Filters_and_Interactions.md", 12: "12_Comparative_Analysis.md",
    13: "13_Reports_and_Exports.md", 14: "14_Methodology_and_Documentation.md",
    15: "15_Testing_and_QA.md", 16: "16_Docker_and_Vercel.md", 17: "17_Final_Release.md",
}
MODULE_FILES = {
    "09a": "09a_School_Profile.md", "09b": "09b_Infrastructure.md",
    "09c": "09c_Digital_Facilities.md", "09d": "09d_Teachers_and_PTR.md",
    "09e": "09e_Enrolment.md", "09f": "09f_Inclusion.md", "09g": "09g_Progression.md",
    "09h": "09h_PGI.md", "09i": "09i_PARAKH.md", "09j": "09j_Finance.md",
}
MILESTONES = {
    0: "M0 Documentation (Phase One)", 1: "M1 Data", 2: "M2 Design and shell",
    3: "M3 Dashboard and map", 4: "M4 Factsheets", 5: "M5 Analytics",
    6: "M6 Comparison and exports", 7: "M7 QA and optimisation",
    8: "M8 Deployment", 9: "M9 Release",
}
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


def leaf_progress(tasks, children):
    rows = []
    for number, name in enumerate(PHASES, start=1):
        leaves = [t for t in tasks if phase_no(t) == number and not children.get(t["Task_ID"])]
        rows.append((name, leaves))
    overall = [t for t in tasks if not children.get(t["Task_ID"])]
    rows.append(("Overall", overall))
    return rows


def pct(done, total):
    return f"{100.0 * done / total:.1f}%" if total else "n/a"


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


def task_block(task):
    lines = [f"### {task['Task_ID']} - {task['Task_Title']}", "", "| Field | Value |", "|---|---|"]
    for field in HEADER:
        value = md(task[field]) or "(none)"
        lines.append(f"| {field} | {value} |")
    lines += ["", f"Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line {task['_line']}.", ""]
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
        sheet = PHASE_FILES[number]
        lines += [f"### {name}", ""]
        lines += [f"Detail sheet: [{sheet}]({sheet}). Rows: {len(phase_tasks)}.", ""]
        lines += task_table(phase_tasks)
        st = status_counts(phase_tasks)
        status_line = ", ".join(f"{s}: {st.get(s, 0)}" for s in STATUSES)
        lines += ["", f"Phase totals - {status_line}; total {len(phase_tasks)}.", ""]
    return "\n".join(lines) + "\n"


def render_progress(tasks, by_id, children):
    lines = [
        "# Task Progress",
        "",
        "Generated by `render_tasks.py` from [TASK_REGISTER.csv](TASK_REGISTER.csv). Do not edit by hand.",
        "",
        "## Counts",
        "",
    ]
    tlines, _, _ = totals_table(tasks, children)
    lines += tlines + ["", "### Status counts", ""] + status_table(tasks, children) + [""]
    lines += [
        "## Leaf-based progress",
        "",
        "Progress uses leaves only (tasks with no children) so parent roll-ups are not double counted. "
        "A leaf counts as done only when its status is Done. In Review leaves are reported in their own "
        "column and are not counted as done. Parents without children are leaves.",
        "",
        "| Phase | Leaves | Done | In Review | In Progress | Blocked | Not Started | Progress (Done / leaves) |",
        "|---|---:|---:|---:|---:|---:|---:|---:|",
    ]
    for name, leaves in leaf_progress(tasks, children):
        st = status_counts(leaves)
        lines.append(
            f"| {name} | {len(leaves)} | {st['Done']} | {st['In Review']} | {st['In Progress']} | "
            f"{st['Blocked']} | {st['Not Started']} | {pct(st['Done'], len(leaves))} |"
        )
    ready = ready_tasks(tasks, by_id, children)
    lines += [
        "",
        "## Next five dependency-ready tasks",
        "",
        "A leaf is dependency-ready when its status is Not Started or In Progress and every prerequisite is Done. "
        "Parent roll-up edges to their own children do not gate a leaf, and parents are not listed. "
        "Blocked and In Review tasks are excluded. The list is sorted by priority (Critical first), then by ID.",
        "",
    ]
    if ready:
        lines += [
            "| # | ID | Title | Status | Priority | Owner | Phase | Dependencies (all Done) |",
            "|---:|---|---|---|---|---|---|---|",
        ]
        for i, t in enumerate(ready[:5], start=1):
            deps = "; ".join(split_list(t["Dependencies"])) or "(none)"
            lines.append(
                f"| {i} | {t['Task_ID']} | {md(t['Task_Title'])} | {t['Status']} | {t['Priority']} | "
                f"{t['Owner']} | {md(t['Phase'])} | {md(deps)} |"
            )
    else:
        lines.append("No dependency-ready tasks.")
    lines += ["", f"Dependency-ready tasks in total: {len(ready)}.", ""]
    return "\n".join(lines) + "\n", ready


def render_dependencies(tasks, by_id, children):
    dependents = defaultdict(list)
    for t in tasks:
        for dep in split_list(t["Dependencies"]):
            dependents[dep].append(t["Task_ID"])
    order, leftover = topo_order(by_id)
    lines = [
        "# Task Dependencies",
        "",
        "Generated by `render_tasks.py` from [TASK_REGISTER.csv](TASK_REGISTER.csv). Do not edit by hand.",
        "",
        "## Dependency list",
        "",
        "| Task_ID | Phase | Depends on | Dependents |",
        "|---|---|---|---:|",
    ]
    for t in sorted(tasks, key=lambda x: natkey(x["Task_ID"])):
        deps = "; ".join(split_list(t["Dependencies"])) or "(none)"
        lines.append(
            f"| {t['Task_ID']} | {md(t['Phase'])} | {md(deps)} | {len(dependents[t['Task_ID']])} |"
        )
    cycle_state = "none found" if not leftover else f"CYCLE: {leftover}"
    lines += [
        "",
        "## Topological ordering",
        "",
        "Every task appears after all of its dependencies. Ties are broken by phase number, then ID. "
        "Parents follow their children because each parent lists all of its children as dependencies.",
        "",
        f"Tasks ordered: {len(order)} of {len(by_id)}. Cycles: {cycle_state}.",
        "",
    ]
    lines += [f"{i}. {tid}" for i, tid in enumerate(order, start=1)]
    return "\n".join(lines) + "\n"


def render_release(tasks):
    lines = [
        "# Release Plan",
        "",
        "Generated by `render_tasks.py` from [TASK_REGISTER.csv](TASK_REGISTER.csv). Do not edit by hand.",
        "",
        "Milestones are assigned from the first `Mn` tag in each task's Notes. "
        "A milestone can depend on tasks from several development phases, so milestones span phases "
        "and do not match phase boundaries one to one.",
        "",
        "| Milestone | Tasks | Done | Phases spanned |",
        "|---|---:|---:|---|",
    ]
    by_m = defaultdict(list)
    for t in tasks:
        by_m[milestone_of(t)].append(t)
    for m in range(10):
        group = by_m.get(m, [])
        phases = sorted({phase_no(t) for t in group})
        names = ", ".join(str(p) for p in phases) or "none"
        done = sum(1 for t in group if t["Status"] == "Done")
        lines.append(f"| {MILESTONES[m]} | {len(group)} | {done} | {names} |")
    lines.append("")
    for m in range(10):
        group = sorted(by_m.get(m, []), key=lambda t: (phase_no(t), natkey(t["Task_ID"])))
        lines += [f"## {MILESTONES[m]}", "", f"Tasks: {len(group)}.", ""]
        lines += ["| Task_ID | Phase | Title | Status |", "|---|---|---|---|"]
        for t in group:
            lines.append(f"| {t['Task_ID']} | {md(t['Phase'])} | {md(t['Task_Title'])} | {t['Status']} |")
        lines.append("")
    return "\n".join(lines) + "\n"


def render_readme():
    files = [
        ("TASK_REGISTER.csv", "Canonical register. One row per parent and subtask. Edit this file only."),
        ("MASTER_TASKS.md", "All tasks grouped by phase, with totals."),
        ("TASK_PROGRESS.md", "Counts by status, leaf-based progress by phase, next five ready tasks."),
        ("TASK_DEPENDENCIES.md", "Dependency list and topological ordering."),
        ("RELEASE_PLAN.md", "Milestones M0-M9 and their task IDs."),
        ("render_tasks.py", "Validates the CSV and renders every Markdown view. Standard library only."),
    ]
    lines = [
        "# Tasks Folder",
        "",
        "This folder holds the task register for the UP UDISE+ dashboard.",
        "",
        "## Files",
        "",
        "| File | Purpose |",
        "|---|---|",
    ]
    lines += [f"| [{name}]({name}) | {purpose} |" for name, purpose in files]
    lines += [
        "| Phase sheets (01_ to 17_, 09a_ to 09j_) | One Markdown sheet per canonical register phase/module. |",
        "",
        "## Rules",
        "",
        "- `TASK_REGISTER.csv` is canonical (DEC-016). All Markdown files are rendered views and are overwritten on each run.",
        "- Columns: " + ", ".join(HEADER) + ".",
        "- Status: " + ", ".join(STATUSES) + ".",
        "- Priority: " + ", ".join(PRIORITIES) + ". Owner: " + ", ".join(OWNERS) + ".",
        f"- Estimated_Effort is \"{EFFORT}\" for every row (DEC-017).",
        "- Dependencies are semicolon-separated Task_IDs. Parents depend on all of their children, and a Done task "
        "may depend only on Done tasks.",
        "- Blocked tasks (any owner) name the blocker, the resolution action and the resolution owner in Notes. "
        "External-owned tasks are always Blocked.",
        "- Executable phase 2+ leaves must be transitively gated on FOUND-000 (authorisation). Decision tasks listed in "
        "DECISION_IDS are exempt.",
        "- Notes start with a milestone tag (M0-M9).",
        "",
        "## Regenerate",
        "",
        "```",
        "py -3.11 render_tasks.py          # validate and write views",
        "py -3.11 render_tasks.py --check  # validate only; report stale views without writing",
        "```",
        "",
        "The script validates the CSV first (15 columns per row, unique IDs, dependency targets, no self-edges, "
        "no cycles, valid enumerations, Done dependencies, FR-001..FR-025 and NFR-001..NFR-016 coverage, existing "
        "Related_Document paths, reserved Phase One IDs, authorisation gating). If validation fails it prints the "
        "errors, writes nothing, and exits with status 1.",
        "",
    ]
    return "\n".join(lines) + "\n"


def render_phase_sheet(number, tasks, children):
    phase_tasks = [t for t in tasks if phase_no(t) == number]
    name = PHASES[number - 1]
    lines = [f"# {name}", ""]
    lines += [
        f"Tasks in this sheet: {len(phase_tasks)}. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). "
        "Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).",
        "",
    ]
    st = status_counts(phase_tasks)
    lines += ["Status: " + ", ".join(f"{s} {st.get(s, 0)}" for s in STATUSES) + ".", ""]
    lines += ["## Tasks", ""]
    for t in phase_tasks:
        lines += task_block(t)
    return "\n".join(lines) + "\n"


def render_phase9_index(tasks, children):
    name = PHASES[8]
    lines = [
        f"# {name}",
        "",
        "The ten analytics modules are documented in their own sheets. Their task records are not repeated here. "
        "Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).",
        "",
        "| Module sheet | Module | Tasks | Done | Progress (Done / leaves) |",
        "|---|---|---:|---:|---:|",
    ]
    for code, sheet in MODULE_FILES.items():
        group = [t for t in tasks if t["Module"].split(" ")[0] == code]
        leaves = [t for t in group if not children.get(t["Task_ID"])]
        done = sum(1 for t in leaves if t["Status"] == "Done")
        module_name = group[0]["Module"] if group else code
        lines.append(
            f"| [{sheet}]({sheet}) | {md(module_name)} | {len(group)} | {done} | {pct(done, len(leaves))} |"
        )
    other = [t for t in tasks if phase_no(t) == 9 and t["Module"].split(" ")[0] not in MODULE_FILES]
    if other:
        lines += ["", "## Other Phase 9 tasks", ""]
        for t in other:
            lines += task_block(t)
    return "\n".join(lines) + "\n"


def render_module_sheet(code, sheet, tasks, children):
    group = [t for t in tasks if t["Module"].split(" ")[0] == code]
    module_name = group[0]["Module"] if group else code
    lines = [
        f"# {module_name}",
        "",
        f"Part of [09_Education_Analytics.md](09_Education_Analytics.md). Tasks in this sheet: {len(group)}. "
        "Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv).",
        "",
        "## Tasks",
        "",
    ]
    for t in group:
        lines += task_block(t)
    return "\n".join(lines) + "\n"


def build_outputs(tasks, by_id, children):
    progress_text, ready = render_progress(tasks, by_id, children)
    outputs = {
        "MASTER_TASKS.md": render_master(tasks, children),
        "TASK_PROGRESS.md": progress_text,
        "TASK_DEPENDENCIES.md": render_dependencies(tasks, by_id, children),
        "RELEASE_PLAN.md": render_release(tasks),
        "README.md": render_readme(),
    }
    for number, sheet in PHASE_FILES.items():
        if number == 9:
            outputs[sheet] = render_phase9_index(tasks, children)
        else:
            outputs[sheet] = render_phase_sheet(number, tasks, children)
    for code, sheet in MODULE_FILES.items():
        outputs[sheet] = render_module_sheet(code, sheet, tasks, children)
    return outputs, ready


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
