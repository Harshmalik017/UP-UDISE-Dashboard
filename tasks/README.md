# Tasks Folder

This folder holds the task register for the UP UDISE+ dashboard.

## Files

| File | Purpose |
|---|---|
| [TASK_REGISTER.csv](TASK_REGISTER.csv) | Canonical register. One row per parent and subtask. Edit this file only. |
| [MASTER_TASKS.md](MASTER_TASKS.md) | All tasks grouped by phase, with totals. |
| [TASK_PROGRESS.md](TASK_PROGRESS.md) | Counts by status, leaf-based progress by phase, next five ready tasks. |
| [TASK_DEPENDENCIES.md](TASK_DEPENDENCIES.md) | Dependency list and topological ordering. |
| [RELEASE_PLAN.md](RELEASE_PLAN.md) | Milestones M0-M9 and their task IDs. |
| [render_tasks.py](render_tasks.py) | Validates the CSV and renders every Markdown view. Standard library only. |
| Phase sheets (01_ to 17_, 09a_ to 09j_) | One Markdown sheet per canonical register phase/module. |

## Rules

- `TASK_REGISTER.csv` is canonical (DEC-016). All Markdown files are rendered views and are overwritten on each run.
- Columns: Task_ID, Phase, Module, Task_Title, Description, Priority, Status, Dependencies, Deliverable, Acceptance_Criteria, Estimated_Effort, Related_Requirement, Related_Document, Owner, Notes.
- Status: Not Started, In Progress, Blocked, In Review, Done.
- Priority: Critical, High, Medium, Low. Owner: AI Agent, Developer, External.
- Estimated_Effort is "Not estimated - capacity not established" for every row (DEC-017).
- Dependencies are semicolon-separated Task_IDs. Parents depend on all of their children, and a Done task may depend only on Done tasks.
- Blocked tasks (any owner) name the blocker, the resolution action and the resolution owner in Notes. External-owned tasks are always Blocked.
- Executable phase 2+ leaves must be transitively gated on FOUND-000 (authorisation). Decision tasks listed in DECISION_IDS are exempt.
- Notes start with a milestone tag (M0-M9).

## Regenerate

```
py -3.11 render_tasks.py          # validate and write views
py -3.11 render_tasks.py --check  # validate only; report stale views without writing
```

The script validates the CSV first (15 columns per row, unique IDs, dependency targets, no self-edges, no cycles, valid enumerations, Done dependencies, FR-001..FR-025 and NFR-001..NFR-016 coverage, existing Related_Document paths, reserved Phase One IDs, authorisation gating). If validation fails it prints the errors, writes nothing, and exits with status 1.

