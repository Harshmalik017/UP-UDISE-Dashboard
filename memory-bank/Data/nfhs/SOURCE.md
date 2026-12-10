# NFHS (UP) source note

- **Origin:** the owner's NFHS project, [Harshmalik017/NFHS](https://github.com/Harshmalik017/NFHS), commit `e75849531ccde942edc9b0fe3818ece56bfd46db`. Files were downloaded unchanged from that commit.
- **Underlying publication:** IIPS, *NFHS-6 (2023-24) State and District Fact Sheets, Uttar Pradesh*, 2026. Results are **provisional**. The NFHS-5 (2019-21) columns come from the same fact sheet's comparison.
- **Coverage:** 75 districts x 93 indicators x 2 rounds; state-level 101 indicators with urban/rural split.
- **Not UDISE+:** a separate source family. Do not merge it with UDISE+ without a recorded decision.

| File | Bytes | SHA-256 |
|---|---|---|
| `nfhs-up.json` | 2,706,095 | `9baadce569073bd1e163b17dcfbfeed56cd3129a1aec104960a6c4098f97bb2a` |
| `nfhs5-state-urban-rural-by-label.json` | 13,442 | `ffad477c9d93895dbc3bfd0987158fb256b738781f4921c951d107f7ebd7a770` |
| `types.ts` | 1,823 | `0c2b29f59e65e6cdee7c4b274199c0565ccc00d5b5542e85d506661dc1497d0c` |
| `generate-nfhs-data.mjs` | 13,883 | `a3fbf83e48134c5792e3c2adf3ddf0c26a6499792a8d0332bdaf203526ef18b7` |

`nfhs-up-districts-long.csv` is derived from `nfhs-up.json` (one row per district, indicator and round; values unchanged).

**District names:** 72 match [district-aliases.csv](../district-aliases.csv) exactly. NFHS uses Barabanki, Maharajganj and Siddharth Nagar where the registry uses Bara Banki, Mahrajganj and Siddharthnagar. Aliases are not yet recorded.

**Rights:** public NFHS fact sheets; redistribution terms are not verified (see OQ-006).
