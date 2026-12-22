# Equity Planning source coverage

This register accounts for all 36 sheets and the factual themes in the
December 2026 UNICEF note. “Matched” means the measure is computed from the
existing dashboard publication and reconciled to the Excel analysis.
The bottom-ten selector additionally publishes a read-only snapshot of all
120 non-ST source lists. Extraction verification is distinct from primary
numeric reconciliation: only the previously matched 21 measures have the
latter evidence. No new Word claims or funding figures are published.
See the [module](../Modules/equity-planning.md#equity-analysis-and-recommendations)
for the recorded source hashes and [OQ-013](../PRD.md#oq-013-equity-attachment-revision-evidence-and-release-clearance)
for what is still needed to release additional evidence.

| Sheet | Home coverage or reason withheld |
| --- | --- |
| `Overview` | The recurring-priority summary and indicator-led bottom-ten panel distinguish the full workbook frequency count from the checked subset. |
| `State_Context` | Only same-measure UP references from published observations. UP–India and historical comparisons await matching definitions and periods. |
| `PGI_2025-26` | The former Home explorer showed published district grades as categories. Score, domains, grade distribution and links to the frequency count await reconciliation. |
| `Data_Gaps_Proxies` | Notes beside the district breakdown and indicator table explain indirect and missing measures. The detailed group availability matrix awaits verification. |
| `R01_Learning` (11 indicators) | The former Home explorer showed published Language and Mathematics proficiency. Workbook average scores and below-basic measures are different and not substituted. |
| `R02_Learning_Gen_Loc_Mgmt` (18) | Gender, location and school-management assessment findings await subgroup/source reconciliation. |
| `R03_Learning_Social` (14) | Assessment findings by social group await subgroup/source reconciliation. |
| `R04_Transition` (8) | All eight measures and their bottom-ten lists matched. |
| `R05_Dropout_Retention` (10) | `D1–D6` matched. `D7–D10`: verify promotion, repetition and indirect retention separately. |
| `R06_Gender` (9) | `F1`, `F3`, `F4` duplicate matched measures in `R04`/`R05`; counted only once in the Home subset. Verify `F2`, `F5–F9` before adding. |
| `R07_SC` (8) | No new district proxy or learning claim. Neither the district proxies nor a state rate can substitute for a direct district rate. |
| `R08_ST` (8) | No new district findings; validate the limited 17-district eligibility. Excluded from the workbook’s 120-indicator frequency count. |
| `R09_Muslim_Minority` (5) | No new district findings; validate the 69-district eligibility and the indirect measures. |
| `R10_CWSN` (8) | `W6` matched. Published enrolment shares formerly shown in the explorer do not replace `W1–W5`, `W7` or `W8`; verify those findings separately. |
| `R11_Infrastructure` (8) | `I1` and `I6` matched. Verify `I2–I5`, `I7` and `I8` before adding. |
| `R12_Digital` (6) | `X1` matched from eligible reported counts. `X2–X6` await source and denominator checks. |
| `R13_Teachers` (8) | `P5` matched. The published primary ratio formerly shown in the explorer is not used to reproduce workbook ranks: the workbook ratios do not all reconcile. `P6–P8` remain outside the reconciled subset. |
| `R14_Access_ECCE_Poverty` (7) | `A4` and `A5` matched. Verify `A1–A3` and `A6`; `A7` is not a direct poverty measure. |
| `R15_KGBV_Girls` | State KGBV capacity and the district estimate of girls at risk need verification. No district vacancy figures inferred. |
| `R16_IE_Teachers` | Verify factual state training coverage. Do not show proposed allocations or present them as district delivery. |
| `Bottom10_Lists` | Parameter/Indicator panel displays all 120 non-ST source rows, retaining codes, titles, Worse when and the ordered ten districts. Eight R08_ST rows are excluded. The 21 numerically reconciled measures remain a separate verification subset; repeated measures under different source codes are retained in the 120-row source view. |
| `Vulnerability_Frequency` | Existing top-15 summary only. The full 75-district frequency and theme contributions are not reproduced from the 21-list subset. |
| `PAB_Overview` | Not displayed; verify any relevant 2025–26 budget gap against official minutes. |
| `PAB_Components` | Not displayed; reconcile component approval and expenditure with the same scope. |
| `PAB_Equity_Lines` | Not displayed; review historical approval gaps only, not proposed actions. |
| `PAB_Spillover_Key` | Not displayed; verify prior approval, expenditure, completed units and carry-over. |
| `PAB26_Overview` | Not displayed; reconcile 2026–27 outlay and prior utilisation separately. |
| `PAB26_Components` | Not displayed; verify comparable component periods, budgets and expenditure. |
| `PAB26_SubComponents` | Not displayed; verify financial periods and differences before showing a gap. |
| `PAB26_Equity_Lines` | Not displayed; distinguish historical approved activities from proposals. |
| `PAB26_Spillover_Progress` | Not displayed; reconcile completed work and balances to official records. |
| `PAB26_Key_Issues` | Not displayed; verify periods and factual findings; omit board directions. |
| `PAB26_District_Alloc` | Not displayed; reconcile district counts to Annexure IV before comparing them with need. |
| `Equity_PAB_Linkage` | Not displayed; reconcile the need/approval measures and periods. An association would not establish a cause. |
| `Master_Data` | Verification input only; not a public worksheet or a separate observation feed. |
| `Sources` | Indicator evidence carries source names and periods, and the [module](../Modules/equity-planning.md#equity-analysis-and-recommendations) records attachment provenance. No raw attachment download. |

## Matched bottom-ten evidence

### Complete source-list snapshot

The owner supplied the original equity workbook for read-only extraction on
2026-12-17. Its SHA-256 matched
`8ba5f1cc4b0eaea55fe2b833008ab264cd0fc0fc8eacfa1c1001ca5fca093a26`
before and after processing. `Bottom10_Lists` has 128 indicator rows, of which
eight belong to `R08_ST`; the remaining 120 are displayed. All 1,200 ranked
district references map to existing canonical district IDs. District order
is copied from cached worksheet results, not recomputed from published values.
No workbook was edited or re-saved.

The table now includes the raw UP value and the ten district values from each
row's referenced ranking sheet. The extractor selects the unique value column
whose header begins with the exact code followed by a period, not its rank
column, and joins districts through the canonical alias register. It verifies
75 unique district rows, the source direction and the UP value against
`Bottom10_Lists`; the state row is found by label, not a fixed row offset.
Source/period labels come from row 6 of those ranking sheets. Original value
headers and district/UP cell addresses are retained in the snapshot.
Percentages, percentage-point gaps and ratios are inferred from explicit
heading text; the source-pill tooltip retains this status without a visible
unit suffix. Raw markers and zero remain
distinct. These are cached secondary-analysis values, not newly reconciled
primary observations; removal of the Home explorer does not change the
verified subset.

The same source-checked extraction now retains all 75 district values for
each of the 120 indicators, keyed by canonical district ID with original cell
addresses. District factsheets consume this 9,000-cell secondary-source
matrix, not only districts named in bottom-ten lists. The ordered ten-member
lists are unchanged, and no value is imputed or copied from UP. Every district
factsheet displays all 13 parameters and 120 non-ST indicators with their own
source, direction and UP-reference pills, plus an explicit secondary-source
and inferred-unit note. This extends extraction coverage, not the previously
reconciled 21-measure primary-observation subset. The historical table above
continues to describe that subset's reconciliation gaps.

The Home map and bottom-15 table also use these cached district values. The
table derives a ranking using each indicator's source direction, excluding
non-numeric markers and breaking ties alphabetically. Its first ten match the
source list for all 120 indicators; this does not independently verify the
remaining primary-source claims or make the additional five a source list.

The sheet has `Sheet`, `Code`, `Indicator`, `Worse when`, `UP value` and
`#1` to `#10` columns, not a Parameter column. Display parameters now match
the 13 non-ST ranking sheets and `Vulnerability_Frequency` headings:

| Parameter | Source sheets/codes | Indicator rows |
| --- | --- | ---: |
| Learning | R01 | 11 |
| Learning Gen Loc Mgmt | R02 | 18 |
| Learning Social | R03 | 14 |
| Transition | R04 | 8 |
| Dropout Retention | R05 | 10 |
| Gender | R06 | 9 |
| SC | R07 | 8 |
| Muslim Minority | R09 | 5 |
| CWSN | R10 | 8 |
| Infrastructure | R11 | 8 |
| Digital | R12 | 6 |
| Teachers | R13 | 8 |
| Access ECCE Poverty | R14 | 7 |
| **Total** | **R08_ST excluded** | **120** |

A7 remains explicitly labelled as a poverty proxy in its original title;
its grouping under Access ECCE Poverty does not make it a direct poverty measure.
The original source codes are not substitutes for primary-observation IDs.
The table above describes source-sheet grouping, not new observation categories.
The 75-district breakdown shows the union of bottom-ten membership within
each parameter. The parameter map displays one indicator's cached values at a
time, not an aggregate of incompatible units; selecting a district shows its
matching source Bottom 10 memberships and ranks. A parameter membership count is not
the 120-indicator frequency, a weighted score or evidence of an absence of need.
The coverage entries above continue to describe numeric reconciliation and
withheld claims, not omissions from the complete source-list selector.

Regenerate with `py -3.11 pipeline\build_equity_bottom_ten.py <workbook-path>`;
add `--check` to verify the committed snapshot without writing it.
See [the extractor](../../pipeline/build_equity_bottom_ten.py) and
[generated snapshot](../../src/data/generated/equity-bottom-ten.json).

### Primary numeric reconciliation subset

Read the workbook without modifying it; its SHA-256 matched before and
after. Checked all 75 district values against the published observations
using the registered district names and aliases, as well as the UP reference,
ranking direction and ordered bottom ten. Ties use district name order. The
check is for the 2025–26 measures below, not for the remaining ranks, or for
publication rights to the workbook.

| Workbook rows | Dashboard bindings and calculation |
| --- | --- |
| `T1–T8` | WB-UP Table 31 `F`, `E`, `X`, `V`, `W`, `AP`, `AN`, `AO` respectively; lowest first. |
| `D1–D6` | WB-UP Table 30 `X`, `V`, `W`, `BH`, `BF`, `BG` respectively; highest first. |
| `F1`, `F3`, `F4` | Same bindings as `T5`, `D3`, `D6`; not counted again. |
| `W6`, `I1`, `I6` | WB-UP Table 3 State Government rows `AY`, `BH`, `AZ` respectively; 100 minus reported availability %, highest first. |
| `X1` | WB-UP Table 4 State Government counts `AE ÷ (AD + AE) × 100`; highest first. Does not use the blocked reported percentage binding. |
| `P5` | WB-UP Table 9 `T`; highest first. |
| `A4`, `A5` | WB-UP Table 24 `AB`, All Management and State Government respectively; highest first. |

## Word findings

State context and district priorities, learning, secondary access, dropout
and retention, gender and residential-school access, social groups,
disability, infrastructure and digital access, teachers, early childhood and
past funding are covered as topics above. No new Word figures were added:
the supplied note’s hash does not match the registered revision. Existing
named focus lists and the top-15 count remain clearly identified as summaries,
not new verification of the note. Recommendations, cross-cutting actions and
2027–28 targets are intentionally excluded.
