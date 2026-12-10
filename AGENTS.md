# Agent Operating Instructions

These instructions apply to every AI agent or contributor working in this repository.

## 1. Read before work

Read these in order before any change:

1. [memory-bank/index.md](memory-bank/index.md): navigation and reading order.
2. [memory-bank/PRD.md](memory-bank/PRD.md): scope, requirements, acceptance criteria, current status and open gates.
3. [memory-bank/TRD.md](memory-bank/TRD.md): application, data integrity, verification and deployment.
4. [memory-bank/DESIGN.md](memory-bank/DESIGN.md): the consolidated design reference.
5. Relevant [memory-bank/Data/](memory-bank/Data/) and [memory-bank/Modules/](memory-bank/Modules/) documents.
6. [memory-bank/ChangeLog.md](memory-bank/ChangeLog.md): verified changes and historical decisions.
7. [tasks/MASTER_TASKS.md](tasks/MASTER_TASKS.md) and [tasks/TASK_REGISTER.csv](tasks/TASK_REGISTER.csv): the canonical task source.

For a request naming a page or URL, start with that route and trace only the
components, styles, data and documentation relevant to the requested change.
Inspect shared code and other routes when the change could affect them; do not
assume a shared component is exclusive to one page.

## 2. Source data is immutable

- The UDISE+ workbooks are read-only inputs. Never edit, re-save, re-format, or rename them.
- Verify a workbook's SHA-256 hash against the value recorded in [memory-bank/DATA_DICTIONARY.md](memory-bank/DATA_DICTIONARY.md) or [memory-bank/Data/source-files.md](memory-bank/Data/source-files.md) before and after any data work.
- Derived data goes in new files; never overwrite source data.

## 3. No invented data

- Do not fabricate indicator values, district names, periods, units, or scales.
- Use only IDs present in [memory-bank/Data/table-inventory.csv](memory-bank/Data/table-inventory.csv) and [memory-bank/Data/indicator-registry.csv](memory-bank/Data/indicator-registry.csv).
- Keep marker tokens (`-`, `NA`, `na`, `Not available`, `*`, blank) raw. Never coerce them to zero.
- Label any unit or scale inferred from a header as inferred until it is verified.
- When data is missing, show an explicit omission, not a zero.

## 4. Task IDs and status

- Every change maps to a Task_ID in [tasks/TASK_REGISTER.csv](tasks/TASK_REGISTER.csv). Do not create task IDs outside that file.
- Task statuses: Not Started, In Progress, Blocked, In Review, Done.
- Mark a task Done only when its Acceptance_Criteria are verified and its deliverable exists.
- Progress is leaf-based. Parent tasks are not counted as progress points.
- Regenerate the rendered task sheets with `py -3.11 tasks\render_tasks.py` after changing the register. Do not hand-edit generated Markdown.

## 5. Changelog and documentation

- Record each completed change in [memory-bank/ChangeLog.md](memory-bank/ChangeLog.md) with its Task_ID.
- Keep the current-status and verification sections in [memory-bank/PRD.md](memory-bank/PRD.md) accurate: only implemented features may be described as working.
- Record decisions in [memory-bank/ChangeLog.md](memory-bank/ChangeLog.md) and new risks or questions in the [open-gates register](memory-bank/PRD.md#open-gates).
- Update directly related documentation in the same change.
- Use relative Markdown links. Do not reference session-local or machine-specific paths in project docs.

## 6. Reuse, types, and tests

- Reuse existing modules, classifications, and data dictionary entries before adding new ones.
- Keep types and classifications consistent with the Data documents and consolidated design reference.
- Follow the [verification policy](memory-bank/PRD.md#verification-policy): the owner handles manual UI testing; use lint, type checking and production build. Preserve pipeline source-integrity checks.

## 7. Map and export rules

- Map and export output must come from verified data only. Show omissions explicitly.
- Follow the rules in [memory-bank/DESIGN.md](memory-bank/DESIGN.md) and [memory-bank/Modules/reports.md](memory-bank/Modules/reports.md).
- Every export carries the disclaimer in [README.md](README.md).

## 8. Deployment prerequisites

- Do not claim a deployment, container, or hosting setup works until its tooling is verified. Docker is not currently available on the PATH (see [memory-bank/Deployment/](memory-bank/Deployment/)).

## 9. No implicit approval to implement

- Phase One is documentation only. Application code, scaffolding, dependency installs, and workbook changes require explicit user authorisation for the relevant phase.
- If a request is ambiguous, ask before implementing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
