# Equity-focused Evidence-based Planning (UP): Plan

Status: **page implemented locally; manual UI review pending**. The first release uses published dashboard data; a later owner-approved update adds a limited summary from two supplied December 2026 attachments (see [DEC-035](./memory-bank/DECISIONS.md#dec-035-equity-planning-page) and [DEC-039](./memory-bank/DECISIONS.md#dec-039-owner-supplied-2027-28-equity-planning-evidence)). The attachments are not added as source-workbook downloads or as a new observation feed. Public redistribution rights remain unverified.

## Scope decisions

- **District grain only** (75 UP districts). No block or school level.
- **UDISE+ 2025-26 only**. No earlier UDISE+ years.
- Public sources are separate, labelled source families. No merged composite equity index.
- Marker tokens stay raw; missing data is shown as an explicit omission, never zero.

## Phase 1: data availability

### 1. What each domain needs vs. what we have

| Domain | Needed (district) | In UDISE+ workbooks (2025-26) | Gap |
|---|---|---|---|
| Access | Enrolment by gender, SC/ST/OBC/Muslim, CWSN; out-of-school; GER | Tab-15 to 24 (district). GER, age-specific enrolment rate and GPI are **state-only** (Tab-25 to 27) | District GER and administrative out-of-school counts; ASER 2024 provides rural non-enrolment estimates only |
| Progression | Dropout, transition, promotion, repetition by gender and social group | Tab-28 to 31 (district); retention state-only (Tab-32, 33) | District retention |
| Learning | Grade 3/6/9 scores, proficiency | PARAKH 2024 (Tab-41 to 45; Tab-45/45a/45c withheld); PGI grades (Tab-35) | Trend; ASER for rural early grades |
| Teachers | PTR, requirement, single-teacher, female share | Tab-9 to 14, 46, 47 where district-supported; Tab-10 is not district data | District sanctioned posts and vacancies |
| Infrastructure | Water, toilets, electricity, ramps, digital | Tab-3 to 8 (Tab-4 to 6 proportions withheld) | Withheld proportions remain unavailable |
| Finance | District allocation/spend | State-only (Tab-37 to 40, CMS) | District budgets |
| Context | Population denominators, poverty, women's schooling | Tab-34 state projection only | Census, IIPS projections, NFHS, NITI poverty estimates and Aspirational District flags provide separate context; no verified 2025-26 district GER denominator |

### 2. Confirmed data sources

Checked **2026-12-06 (IST)**. The public links below returned the stated files without login, and their relevant contents were inspected. This confirms access, not permission to redistribute or approval to import. The [supplied workbooks](./memory-bank/Data/source-files.md#workbook-identity) remain the baseline for the dashboard.

| Source | Confirmed download | What can be fetched and how to use it |
|---|---|---|
| District PGI, Ministry of Education | [PGI-D 2025-26 report (PDF)](https://dpgi.udiseplus.gov.in/apis/backend/downloadreport/DISTRICT-PGID-2025-26-ENGLISH) | District grades, including UP. Use to cross-check Tab-35, not as a learning score or equity rank. |
| PARAKH Rashtriya Sarvekshan 2024, via India Data Portal | [Subject and student-group scores (CSV)](https://ckandev.indiadataportal.com/dataset/b59e49a4-1b15-4c24-a801-20865aecbd8d/resource/3956cebe-d9c0-4d16-8922-86791681801d/download/scores-by-subject-and-student-group-rashtriya-sarvekshan-2024.csv) | Secondary extract with UP records for 75 reported district codes, grades 3, 6 and 9. Cross-check definitions and district mapping before use; it does not clear the withheld workbook bindings. |
| NFHS, IIPS / MoHFW | [UP state and district compendium (PDF, owner-hosted copy)](https://nfhs.vercel.app/NFHS-6_StateFact_Uttar_Pradesh.pdf); [pinned owner extract (JSON)](https://raw.githubusercontent.com/Harshmalik017/NFHS/e75849531ccde942edc9b0fe3818ece56bfd46db/src/data/nfhs/nfhs-up.json) | 75 UP districts. Includes preschool and schooling measures, adolescent marriage and household context. The PDF reports NFHS-6 (2023-24, **provisional**) and NFHS-5 (2019-21) comparison columns. The JSON matches the saved copy by SHA-256. |
| ASER Centre, ASER 2024 | [UP district estimates (PDF)](https://asercentre.org/wp-content/uploads/2022/12/Uttar-Pradesh_District-Estimates.pdf) | Rural survey estimates for government-school enrolment, ages 6-14 not enrolled, and reading/arithmetic. Keep sample-size omissions; do not treat this as a district-wide administrative count. |
| Census 2011 Primary Census Abstract, ORGI | [State and district PCA workbook (XLSX)](https://censusindia.gov.in/nada/index.php/catalog/6191/download/9268/DDW_PCA0000_2011_Indiastatedist.xlsx) | Total population, ages 0-6, SC/ST and literacy counts by sex. Filter to state code `09`, level `DISTRICT`, residence `Total`: 71 district rows on 2011 boundaries, not today's 75. Historical context only; do not use as a 2025-26 denominator. |
| IIPS district population projections | [Annual district age/sex tables, 2012-2031 (PDF)](https://www.iipsindia.ac.in/sites/default/files/FULL_REPORT_WITH_FINAL_TABLES.pdf) | Includes 2025 and 2026 projections by age and sex for UP's 71 Census-era districts. Label as projections; not a verified denominator for today's 75 districts or for UDISE+ GER. |
| NITI Aayog National Multidimensional Poverty Index (MPI) | [2023 progress review (PDF)](https://www.niti.gov.in/sites/default/files/2023-07/National-Multidimentional-Poverty-Index-2023-Final-17th-July.pdf) | UP district headcount ratio, intensity and MPI, based on NFHS-4 (2015-16) and NFHS-5 (2019-21); see the UP district overview on PDF page 277. Keep this as poverty context, separate from the equity ranking. |
| NITI Aayog Aspirational Districts Programme | [Official list of 112 districts (PDF)](https://www.niti.gov.in/sites/default/files/2023-07/List-of-112-Aspirational-Districts%20%281%29.pdf) | Membership flag only: Bahraich, Balrampur, Chandauli, Chitrakoot, Fatehpur, Shravasti, Siddharthnagar and Sonbhadra. The list does not contain performance scores. |
| UDISE+ 2025-26, Ministry of Education | [2025-26 report, existing structure / Non-NEP (PDF)](https://dashboard.udiseplus.gov.in/report2026/static/media/UDISE+2025_26_Booklet_existing.edd7cd16d934a10377ba.pdf) | National and state tables, including UP enrolment, staffing, infrastructure and GER. Use for state context; not a replacement for the supplied district workbook. |
| Samagra Shiksha Project Approval Board, Ministry of Education | [UP 2025-26 minutes (PDF)](https://www.dsel-education.gov.in/static/uploads/2025/12/10418a67c1ff94c64fde9f2480950754.pdf); [May 2025 corrigendum (PDF)](https://www.dsel-education.gov.in/static/uploads/2025/12/19cad7afd3e1d15b0cb9c1deb0a08f24.pdf) | State approved outlay and physical targets by component, with state-level context on out-of-school children and vacancies. The corrigendum revises the vacancy text. Not a district allocation or actual-spending series. |

**No confirmed district download:** 2025-26 GER and its matching denominator, district-wide administrative out-of-school counts, district retention, sanctioned teaching posts and vacancies, district allocation and actual spending, or Aspirational District performance scores. No Mission Prerna district export was verified. School-level microdata is out of scope.

### 3. NFHS data saved

Location: [memory-bank/Data/nfhs/](./memory-bank/Data/nfhs/) (provenance in [SOURCE.md](./memory-bank/Data/nfhs/SOURCE.md)).

| File | Content |
|---|---|
| `nfhs-up.json` | Owner's NFHS project dataset: 75 districts x 93 indicators, NFHS-6 and NFHS-5 side by side, plus state (101 indicators) |
| `nfhs-up-districts-long.csv` | Flat derived copy: 13,950 rows (district, indicator, round, raw, value, status) |
| `nfhs5-state-urban-rural-by-label.json`, `types.ts`, `generate-nfhs-data.mjs` | Companion files from the same commit |

Findings: statuses are reported / caution / suppressed (NFHS-6: 6,494 / 330 / 151). 72 of 75 names match the district registry exactly. Three need aliases: Barabanki, Maharajganj, Siddharth Nagar. Education-relevant indicators are about 15 of the 93; the rest are health.

## Phase 2: Equity page

### First release (separate `/equity-planning` route)

The masthead links to Equity planning. The page combines the existing illustrative district map with a selectable table of published UDISE+, PARAKH and district PGI measures. Numeric priority lenses sort by the selected measure only, while PGI grades and CWSN shares stay alphabetical. Uttar Pradesh GER and retention appear separately as state context. The indicator-unavailability section is removed; individual missing values remain explicit.

The state-only Inclusion and Finance sections use 12 branching cards, one full-width report per row, with exact report names from the corresponding workbook index and sub-cards by level, age, year or source-defined CMS groups. Inclusion shows enrolment, gender parity and retention. Finance shows government spending, elementary and secondary budgets, and all five CMS reports: private coaching participation, private coaching expenditure, household spending per student, expenditure by school type and expenditure by item. All published CMS headings and subheadings are retained, including repeated Total labels across residence, level and gender. The Open report links and expandable chart/filter interface are removed. Each section has a Download XLSX button containing all published UP observations for its displayed source tables, including categories and periods beyond the selected summary metrics, with raw source units, markers, provenance, omissions and disclaimer. Both topics remain outside Indicators navigation; old report URLs redirect to the matching section (see [DEC-038](./memory-bank/DECISIONS.md#dec-038-source-index-report-names-complete-cms-cards-and-section-excel-downloads)).

In the district explorer, names and map values do not navigate away. Gender
metrics use blue and pink backgrounds; the five gender-parity levels fit one
desktop row and wrap on smaller screens. Source-reported CMS expenditure
averages are labelled as averages without changing values or exports.

The wider design below is a follow-up, not a description of the current page. Verified external downloads, including the locally saved NFHS extract, are not loaded by the app.

### Owner-supplied AWP&B 2027–28 evidence

The page also presents a concise summary from the owner-supplied files:

- `Uttar_Pradesh_District_Equity_Analysis_and_PAB_2025-26_2026-27_UNICEF_9th_Dec_2026.xlsx` (SHA-256 `8ba5f1cc4b0eaea55fe2b833008ab264cd0fc0fc8eacfa1c1001ca5fca093a26`)
- `Uttar_Pradesh_AWPB_2027-28_Equity_Recommendations_UNICEF_9th_Dec_2026.docx` (SHA-256 `da71d54b20db289be14847930611c0ec12d529c164cb7ed1c7f6349780412e5f`)

The page shows the top 15 districts from the workbook's frequency-count ranking (120 indicators, excluding the limited-coverage ST indicators), nine condensed recommendation themes and selected PAB allocation/utilisation signals as reported by the note. The frequency is not a weighted score or composite index. The displayed budget figures are secondary-source summaries and should be checked against primary PAB minutes before operational use. No new data is added to the dashboard's observation partitions or section exports. Redistribution rights remain unverified; the content is for the local preview only.

### Follow-up design

| Section | What it shows | Source and grain |
|---|---|---|
| 1. Priority districts map | Lens selector over 75 districts; highest-gap districts listed with links to factsheets and comparison | UDISE+ 2025-26 district |
| 2. Access and exclusion | Enrolment share of girls, SC/ST/OBC/Muslim, CWSN %, pre-primary readiness | UDISE+ Tab-15 to 24 |
| 3. Progression gaps | Dropout and transition by gender and social group vs. UP | UDISE+ Tab-28 to 31 |
| 4. Learning | PARAKH proficiency and PGI grade, labelled Assessment 2024 | PARAKH, PGI |
| 5. Teachers and facilities | PTR, single-teacher, requirement, water, toilets, electricity, ramps | UDISE+ Tab-3 to 14, 46, 47 |
| 6. Household context | Women's schooling, pre-school, adolescent marriage, internet, with NFHS-5 to NFHS-6 change | NFHS (labelled provisional) |
| 7. State-only context | GER, GPI, retention, CMS household spend, finance | UDISE+, CMS, finance (state grain, badged) |
| 8. Evidence scope | What is district vs. state vs. not available; withheld bindings | Metadata |

### Display rules

- Every card shows source family, period and grain. UDISE+ 2025-26, PARAKH 2024, NFHS and ASER are never merged.
- Rank by one verified indicator at a time. No composite index unless the owner approves a documented formula.
- NFHS-6 carries a "provisional" badge. Suppressed or caution values keep their status.
- Aspirational District flag is a separate marker, not an equity score.

## Open items for discussion

1. Review the first release manually on localhost, including lens selection and the map.
2. Confirm rights and attribution before importing or publishing any new source (see [OQ-006](./memory-bank/OPEN_QUESTIONS.md#oq-006-public-redistribution-permission-for-supplied-workbooks-and-boundaries)).
3. Confirm which verified files to import and review their district crosswalks, definitions and omissions before use. Link verification did not add any data to the project.
4. Which lenses lead the map, and whether to adopt any composite.
5. Whether the NFHS 3 name variants should be added to the alias register.
