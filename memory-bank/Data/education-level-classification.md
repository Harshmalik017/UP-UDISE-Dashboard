# Education-level classification

Education levels appear in the workbooks as school categories (grade spans) and as NEP 2020 stages. These are different schemes. This document keeps them separate and states how aggregates may be combined.

## Level labels observed in the workbooks

The WB-UP Tab-15 level labels (long table, data from row 4) are:

| Label (as observed) | Grade span (as labelled) | Scheme |
|---|---|---|
| Pre Primary | Pre-primary | School category |
| Foundational (Grade 1 & 2) | Grades 1-2 | NEP stage label |
| Preparatory (Grade 3 to 5) | Grades 3-5 | NEP stage label |
| Primary (1-5) | Grades 1-5 | School category |
| Upper Primary (6-8) | Grades 6-8 | School category |
| Elementary (1-8) | Grades 1-8 | School category |
| Secondary (9-10) | Grades 9-10 | School category |
| Higher Secondary (11-12) | Grades 11-12 | School category |
| Primary to Higher Secondary (1-12) | Grades 1-12 | School category |
| Total (Pre-Primary to 12) | Pre-primary to grade 12 | Total |

- Header paths use related wording. For example, "Total (Pre-Primary to Higher Secondary)" appears 96 times in UDISE+ core headers, while Tab-15 uses "Total (Pre-Primary to 12)". Treat them as the same total only after a reviewed mapping.
- Level labels are source-specific. Do not assume a label means the same grades in another table without checking its span.

## Two schemes, kept separate

1. **School categories** (Primary, Upper Primary, Elementary, Secondary, Higher Secondary) describe grade spans of schools and enrolment in UDISE+ tables.
2. **NEP 2020 stages** (Foundational, Preparatory, Middle, Secondary) describe the policy structure. Their grade spans are not identical to the school categories: the Foundational and Preparatory labels in the workbook cover grades 1-2 and 3-5, while the school category "Elementary" covers grades 1-8.

Do not convert one scheme into the other. Show the source label and grade span with every level filter (FR-016).

## Overlapping spans: no summing

Many labels overlap. Examples from the list above:

- "Primary (1-5)" is contained in "Elementary (1-8)" and in "Primary to Higher Secondary (1-12)".
- "Foundational (Grade 1 & 2)" and "Preparatory (Grade 3 to 5)" together equal "Primary (1-5)", but the workbook does not state this as a total; do not compute it as a sum without checking the table.
- "Total (Pre-Primary to 12)" includes pre-primary and all grades, so it overlaps every other level.

Rules:

1. Never add an overlapping aggregate to another to form a new total (for example, Primary plus Upper Primary is not Elementary unless the source states it).
2. Use the labelled total where the source provides one; otherwise show the level on its own.
3. Ratios and rates (for example GER or PTR) are not additive across levels and must not be summed or averaged to create a combined value (FR-010, FR-008).
4. Where a level is not reported in a table, show no data (FR-022); do not derive it by subtraction.

## Where the levels appear

- UDISE+ core tables use school categories and levels in headers.
- Inclusion and progression tables (FR-010, FR-011) use levels for rates; apply the overlap rules above.
- PARAKH assessment tables use their own grade labels; do not map them to the UDISE+ level labels without a documented rule (FR-013, DEC-010 covers spelling aliases only).
- CMS household tables (WB-IN) use levels of current enrolment in expenditure series; they are state-level only.

## Open points

- The exact grade spans of the NEP stages as used in each workbook table are not restated in the workbook. Confirm them against the table text before publishing a level filter.
- Whether "Other" or unspecified level rows exist is not established here; see OQ-007 for the related category question.

## Related documents

- [management-classification.md](management-classification.md) for management labels.
- [indicator-classification.md](indicator-classification.md) for value types.
- [historical-data.md](historical-data.md) for period semantics.
