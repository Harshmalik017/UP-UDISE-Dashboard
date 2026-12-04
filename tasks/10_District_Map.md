# 10 District Map

Tasks in this sheet: 7. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 7, In Review 0, Done 0.

## Tasks

### MAP-001 - District map module

| Field | Value |
|---|---|
| Task_ID | MAP-001 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | District map module |
| Description | Deliver the UP district choropleth with hover, click, search, keyboard selection, legend and no-data state, once a licensed boundary source is available. |
| Priority | Critical |
| Status | Blocked |
| Dependencies | MAP-001.1;MAP-001.2;MAP-001.3;MAP-001.4;MAP-001.5;MAP-001.6 |
| Deliverable | District map module as a whole |
| Acceptance_Criteria | All six subtasks Done; map covers all 75 canonical districts. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;FR-004 |
| Related_Document | memory-bank/Architecture/map-architecture.md;memory-bank/RISKS_AND_ISSUES.md |
| Owner | AI Agent |
| Notes | M3. Blocked: boundary derivative notice discrepancy and unknown file-specific vintage need approval; resolution owner Developer with External source clarification; resolution action approve applicable notices/vintage, verify CRS/topology and Faizabad/Ayodhya crosswalk with 75 exact joins, then approve renderer and implement map. Candidate geometry is not served; searchable list is not map acceptance. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 156.

### MAP-001.1 - Obtain district GeoJSON with licence and vintage

| Field | Value |
|---|---|
| Task_ID | MAP-001.1 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | Obtain district GeoJSON with licence and vintage |
| Description | Validate the owner-selected NFHS candidate staged in data/boundaries. Establish upstream revision, applicable notices, licence lineage and vintage before serving it; research missing evidence rather than requiring another owner-supplied file. |
| Priority | Critical |
| Status | Blocked |
| Dependencies | FOUND-000 |
| Deliverable | data/boundaries/up-districts.source.geojson; memory-bank/Data/boundary-source.md |
| Acceptance_Criteria | Candidate hash and source chain are recorded; obtain review of the derivative's 2021/2022 notice conflict and developer approval for its unknown file-specific vintage before serving. Local presence or 75 names alone is not acceptance. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015 |
| Related_Document | memory-bank/RISKS_AND_ISSUES.md;memory-bank/OPEN_QUESTIONS.md;memory-bank/Architecture/map-architecture.md;memory-bank/Data/boundary-source.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M3. Blocked: boundary derivative notice discrepancy and unknown file-specific vintage need approval; resolution owner Developer with External source clarification; resolution action approve applicable notices/vintage, verify CRS/topology and Faizabad/Ayodhya crosswalk with 75 exact joins, then approve renderer and implement map. Candidate geometry is not served; searchable list is not map acceptance. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 157.

### MAP-001.2 - Verify geometry and alias joins

| Field | Value |
|---|---|
| Task_ID | MAP-001.2 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | Verify geometry and alias joins |
| Description | Match every GeoJSON feature to exactly one canonical district using internal dist-<slug> IDs and the reviewed alias table. |
| Priority | Critical |
| Status | Blocked |
| Dependencies | MAP-001.1;DATA-003.1 |
| Deliverable | Geometry-to-district join report |
| Acceptance_Criteria | All 75 canonical districts match one feature; unmatched or duplicate features are listed in the report and count is zero. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;FR-004 |
| Related_Document | memory-bank/Data/district-aliases.csv;memory-bank/Architecture/map-architecture.md |
| Owner | AI Agent |
| Notes | M3. Blocked: CRS provenance and proposed name-crosswalk approval remain open. Geometry diagnostics in data/reports/boundary-readiness.json show 75 valid geometries, 79 structurally valid rings, zero positive-area overlaps, 74 exact joins plus one proposed Faizabad/Ayodhya crosswalk; no missing/duplicate canonical IDs. Resolution owner Developer with External source confirmation; approve CRS/crosswalk after notice/vintage review. Resolution action: Confirm source CRS provenance and approve the proposed crosswalk after notice/vintage review. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 158.

### MAP-001.3 - Select map renderer by ADR

| Field | Value |
|---|---|
| Task_ID | MAP-001.3 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | Select map renderer by ADR |
| Description | Choose the map rendering library and record the decision as an ADR (OQ-004). |
| Priority | High |
| Status | Blocked |
| Dependencies | FOUND-004;MAP-001.2 |
| Deliverable | Map renderer ADR entry in DECISIONS.md |
| Acceptance_Criteria | ADR records options, the chosen library, licence and bundle impact, and is approved by the Developer. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;NFR-009 |
| Related_Document | memory-bank/DECISIONS.md;memory-bank/Architecture/map-architecture.md |
| Owner | Developer |
| Notes | M3. Blocked: native SVG engineering proposal implemented without a new browser map dependency (DEC-023); Developer renderer approval and production payload measurement remain open. Resolution owner Developer; review renderer decision and candidate approval gates before serving. Resolution action: Record Developer renderer approval and measure the production payload after boundary approval. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 159.

### MAP-001.4 - Build choropleth with hover, click and keyboard

| Field | Value |
|---|---|
| Task_ID | MAP-001.4 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | Build choropleth with hover, click and keyboard |
| Description | Render the choropleth with hover, click-to-route and keyboard focus per district. |
| Priority | High |
| Status | Blocked |
| Dependencies | MAP-001.2;MAP-001.3;UI-002.2;UI-003.3;LAYOUT-002 |
| Deliverable | District map component |
| Acceptance_Criteria | All 75 districts reachable by keyboard with visible focus; click opens the dist-<slug> route; meaning is not conveyed by colour alone. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;NFR-002;NFR-004 |
| Related_Document | memory-bank/Architecture/map-architecture.md;memory-bank/Designs/navigation.md |
| Owner | AI Agent |
| Notes | M3. Blocked: SVG district paths, focus/hover labels and factsheet links implemented behind false approval flags. Resolution owner Developer; resolve notice/vintage/CRS/crosswalk/renderer approvals, then owner manual keyboard review. Geometry not served. Resolution action: Resolve all five approval gates, then perform owner-led keyboard and district-link review. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 160.

### MAP-001.5 - Build map search, legend and no-data state

| Field | Value |
|---|---|
| Task_ID | MAP-001.5 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | Build map search, legend and no-data state |
| Description | Add district search (including reviewed aliases), a legend built from registry values, and a no-data state for districts lacking observations. |
| Priority | High |
| Status | Blocked |
| Dependencies | MAP-001.4;UI-003.3;DATA-006 |
| Deliverable | Search, legend and no-data UI |
| Acceptance_Criteria | Search selects the matching district; legend bins match registry values; districts with no observation show no-data and never zero. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;FR-022 |
| Related_Document | memory-bank/Architecture/map-architecture.md;memory-bank/Data/coverage-matrix.csv |
| Owner | AI Agent |
| Notes | M3. Blocked: indicator-driven numeric bins, missing-data hatching, neutral categorical labels, district search and values/list equivalent implemented behind approval. Resolution owner Developer; approve boundary/renderer and manually review legend/search. No fabricated zero values. Resolution action: Approve boundary/renderer, then manually review indicator bins, missingness, search and category labels. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 161.

### MAP-001.6 - Map responsive fallback and acceptance tests

| Field | Value |
|---|---|
| Task_ID | MAP-001.6 |
| Phase | 10 District Map |
| Module | 10 District Map |
| Task_Title | Map responsive fallback and acceptance tests |
| Description | Provide an accessible list fallback at narrow widths and test the map against every FR-015 criterion. |
| Priority | High |
| Status | Blocked |
| Dependencies | MAP-001.5 |
| Deliverable | Map fallback and map test suite |
| Acceptance_Criteria | Fallback is reachable at defined test widths; each FR-015 criterion has a passing test. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-015;NFR-005;NFR-015 |
| Related_Document | memory-bank/PROJECT_STATUS.md;memory-bank/PROJECT_STATUS.md |
| Owner | AI Agent |
| Notes | M3. Blocked: searchable district fallback remains usable; gated SVG is responsive by design but manual acceptance is pending. Resolution owner Developer; resolve boundary approvals then perform owner-led manual map/fallback checks. No browser tests run. Resolution action: Resolve boundary approvals, then complete owner-led manual map/fallback and responsive review. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 162.

