# Memory Bank Index

- [PRD](./PRD.md): product scope and requirements.
- [TRD](./TRD.md): application, data integrity, verification and deployment.
- [Design](./DESIGN.md): pages and shared UI rules.
- [Modules](./Modules/): page and feature details, including [Equity Planning](./Modules/equity-planning.md).

## Supporting records

The required reading order is in [AGENTS.md](../AGENTS.md). Project records:
[status](./PROJECT_STATUS.md), [acceptance](./ACCEPTANCE_CRITERIA.md),
[decisions](./DECISIONS.md), [risks](./RISKS_AND_ISSUES.md),
[questions](./OPEN_QUESTIONS.md), [changelog](./ChangeLog.md) and the
[task register](../tasks/TASK_REGISTER.csv).

Detailed [data](./Data/), including [discovery](./Data/PROJECT_DISCOVERY.md),
[indicator inventory](./Data/INDICATOR_INVENTORY.md) and
[coverage summary](./Data/DATA_COVERAGE_MATRIX.md), plus [designs](./Designs/),
[architecture](./Architecture/) and [deployment](./Deployment/) records remain
available for relevant work.

## Source inputs

The pipeline uses the [table inventory](./Data/table-inventory.csv),
[indicator registry](./Data/indicator-registry.csv),
[coverage matrix](./Data/coverage-matrix.csv) and
[district aliases](./Data/district-aliases.csv). The source workbooks have been
removed from this workspace; their expected filenames and hashes are in
[source files](./Data/source-files.md). Source-verified data generation requires
the original workbooks, restored without modification.
