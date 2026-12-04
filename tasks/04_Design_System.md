# 4 Design System

Tasks in this sheet: 13. Canonical register: [TASK_REGISTER.csv](TASK_REGISTER.csv). Overview: [MASTER_TASKS.md](MASTER_TASKS.md). Progress: [TASK_PROGRESS.md](TASK_PROGRESS.md).

Status: Not Started 0, In Progress 0, Blocked 0, In Review 11, Done 2.

## Tasks

### UI-001 - Implement design tokens

| Field | Value |
|---|---|
| Task_ID | UI-001 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Implement design tokens |
| Description | Implement design tokens for colour, typography, spacing, radius, clay surfaces, focus rings and reduced motion. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-001.1;UI-001.2;UI-001.3 |
| Deliverable | Token file and token documentation |
| Acceptance_Criteria | Children UI-001.1 to UI-001.3 Done; every token pair has a computed contrast value. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-001;NFR-002 |
| Related_Document | memory-bank/Designs/colour-palette.md;memory-bank/Designs/typography.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 54.

### UI-001.1 - Implement colour tokens with WCAG contrast

| Field | Value |
|---|---|
| Task_ID | UI-001.1 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Implement colour tokens with WCAG contrast |
| Description | Implement colour tokens and verify that text and UI component contrast meets WCAG 2.2 AA. |
| Priority | Critical |
| Status | Done |
| Dependencies | FOUND-001.2 |
| Deliverable | Colour token file |
| Acceptance_Criteria | Automated contrast check reports zero failing text pairs; colour is never the only carrier of meaning. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-001;NFR-004 |
| Related_Document | memory-bank/Designs/colour-palette.md;pipeline/validate_color_contrast.py;data/reports/accessibility-color-contrast.json |
| Owner | AI Agent |
| Notes | M2. Verified: CSS semantic tokens are used across current routes and controls; all 38 configured text, action, focus, control, status and chart pairs pass WCAG thresholds. The report is source-CSS-derived; map ramp checks remain gated until map implementation.) Phase Three: deterministic soft panel/topic fills added; earlier contrast evidence does not certify new fills. Owner manual review pending. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 55.

### UI-001.2 - Implement typography, spacing, clay surfaces and focus rings

| Field | Value |
|---|---|
| Task_ID | UI-001.2 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Implement typography, spacing, clay surfaces and focus rings |
| Description | Implement typography, spacing, radius, clay surface shadows and visible focus-ring tokens; claymorphism stays a surface treatment only (DEC-015). |
| Priority | Critical |
| Status | Done |
| Dependencies | UI-001.1 |
| Deliverable | Typography, spacing, shadow and focus tokens |
| Acceptance_Criteria | Focus ring has at least 3:1 contrast on every surface; components consume tokens only. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-001;NFR-002 |
| Related_Document | memory-bank/Designs/claymorphism-guidelines.md;memory-bank/Designs/typography.md;src/app/globals.css;src/components/ui/button.tsx;data/reports/accessibility-color-contrast.json |
| Owner | AI Agent |
| Notes | M2. Verified: configured page typography, layout spacing, panel/control radius, one flat-bounded level-1 surface and focus styles are tokenized. Focus contrast passes on canvas, white, both tinted surfaces and navy (38 total configured contrast pairs). No broad responsive/forced-colors review is claimed. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 56.

### UI-001.3 - Implement reduced-motion tokens

| Field | Value |
|---|---|
| Task_ID | UI-001.3 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Implement reduced-motion tokens |
| Description | Add reduced-motion tokens and prefers-reduced-motion overrides for transitions and animations. |
| Priority | Medium |
| Status | In Review |
| Dependencies | UI-001.2 |
| Deliverable | Reduced-motion overrides |
| Acceptance_Criteria | With reduced motion set, no non-essential transition runs in the browser test. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-003 |
| Related_Document | memory-bank/Designs/design-system.md;src/app/globals.css;src/components/ui/button.tsx |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 57.

### UI-002 - Build interactive controls

| Field | Value |
|---|---|
| Task_ID | UI-002 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build interactive controls |
| Description | Build interactive controls: form controls, tabs, dialogs, tooltips and semantic data tables, with all states and keyboard operation. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-002.1;UI-002.2;UI-002.3 |
| Deliverable | Shared control components |
| Acceptance_Criteria | Children UI-002.1 to UI-002.3 Done; each control passes keyboard-only operation tests. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-002;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. Indicator-first navigation now uses installed Lucide icons and concise labels; source codes stay secondary. Owner manual review pending (DEC-023). |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 58.

### UI-002.1 - Build form and button controls

| Field | Value |
|---|---|
| Task_ID | UI-002.1 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build form and button controls |
| Description | Build button, select, checkbox and input components with default, hover, focus, disabled and error states. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-001.2 |
| Deliverable | Form and button components |
| Acceptance_Criteria | Each state renders; focus is visible; errors carry text, not colour alone. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-002;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. Phase Three: icon-labelled button-styled navigation/actions; native dropdown filters above Home map; owner manual review pending. DEC-026 follow-up: simplified source/year cards, two overview charts, inline actions and footer; technical/source/definition/availability disclosures and app tests retired. See current PROJECT_STATUS and ChangeLog Entry 46; inherited manual/source acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 59.

### UI-002.2 - Build tabs, dialogs and tooltips

| Field | Value |
|---|---|
| Task_ID | UI-002.2 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build tabs, dialogs and tooltips |
| Description | Build tabs, dialog and tooltip components with full keyboard operation, focus trapping and focus return. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-002.1 |
| Deliverable | Tabs, dialog and tooltip components |
| Acceptance_Criteria | Owner verifies keyboard opening/navigation/closing and focus return under the current verification policy. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-002 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. DEC-028 adds Explore Indicators Base UI dialogs to three-column topic cards with used-source pills and complete source tables. See ChangeLog Entry 48. Owner manual keyboard acceptance and inherited prerequisites remain open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 60.

### UI-002.3 - Build semantic data table

| Field | Value |
|---|---|
| Task_ID | UI-002.3 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build semantic data table |
| Description | Build a semantic data table with caption, header scope and keyboard-operable sortable headers. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-002.1 |
| Deliverable | Semantic table component |
| Acceptance_Criteria | Table uses th scope and caption; owner manual accessibility acceptance remains required. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-001;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. DEC-028 adds all-breakdown/category context and inline units to analytics tables; Location is plain text with compact sorting; only District reports have a final Open Factsheet Actions column. Source provenance remains in downloads. See ChangeLog Entry 48; manual acceptance remains open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 61.

### UI-003 - Build KPI cards and chart wrappers

| Field | Value |
|---|---|
| Task_ID | UI-003 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build KPI cards and chart wrappers |
| Description | Build KPI cards, the Recharts wrapper with table equivalent, and unavailable and no-data states. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-003.1;UI-003.2;UI-003.3 |
| Deliverable | Card, chart and state components |
| Acceptance_Criteria | Children UI-003.1 to UI-003.3 Done; all components render with fixture data. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-021;FR-022;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md;memory-bank/Designs/dashboard-home.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 62.

### UI-003.1 - Build KPI card with source and period

| Field | Value |
|---|---|
| Task_ID | UI-003.1 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build KPI card with source and period |
| Description | Show values and source periods with inline non-count units; omit repeated source/inferred-unit notes and Number labels (DEC-027/028). |
| Priority | High |
| Status | In Review |
| Dependencies | UI-001.2 |
| Deliverable | KPI card component |
| Acceptance_Criteria | Card shows period and inline percentage/non-count unit; a missing value renders no-data and never zero; provenance remains in metadata/exports. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;FR-022 |
| Related_Document | memory-bank/Designs/dashboard-home.md |
| Owner | AI Agent |
| Notes | M2. DEC-028 aligns period pills with heading/icon rows and uses four desktop columns for state/district highlights. Source pills identify published State/District/both availability with UDISE+ first; chart labels are bold and numeric Y-axis labels hidden. See ChangeLog Entry 48; owner manual and inherited source acceptance remain open. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 63.

### UI-003.2 - Build chart wrapper with table equivalent

| Field | Value |
|---|---|
| Task_ID | UI-003.2 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build chart wrapper with table equivalent |
| Description | Provide labelled Recharts views with palette-coloured bars and numeric labels; remove gridlines and repeated subtitles (DEC-027). |
| Priority | High |
| Status | In Review |
| Dependencies | UI-003.1;UI-002.3 |
| Deliverable | Chart wrapper component |
| Acceptance_Criteria | Charts retain accessible labels and source periods; numeric bars are labelled; analytics/history retain table equivalents; overview has no table under DEC-026. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-001;NFR-004 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. Signed axes and missing history gaps retained. DEC-027 removes repeated summaries/gridlines and adds coloured bars/value labels. See PROJECT_STATUS and ChangeLog Entry 47. Owner manual acceptance remains pending; no UI tests run. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 64.

### UI-003.3 - Build unavailable and no-data state components

| Field | Value |
|---|---|
| Task_ID | UI-003.3 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Build unavailable and no-data state components |
| Description | Build unavailable and no-data components that name the reason and the source. |
| Priority | High |
| Status | In Review |
| Dependencies | UI-003.1 |
| Deliverable | Unavailable and no-data components |
| Acceptance_Criteria | Unsupported coverage and an individual missing observation render different components with different text. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | FR-021;FR-022 |
| Related_Document | memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 65.

### UI-004 - Document component state matrix and responsive checks

| Field | Value |
|---|---|
| Task_ID | UI-004 |
| Phase | 4 Design System |
| Module | design-system |
| Task_Title | Document component state matrix and responsive checks |
| Description | Document every component across default, hover, focus, disabled, error, loading and no-data states, and check each at the defined widths. |
| Priority | Medium |
| Status | In Review |
| Dependencies | UI-002.2;UI-003.3 |
| Deliverable | Component state matrix; responsive check record |
| Acceptance_Criteria | Every component has a state row; checks run at every width in responsive-design.md. |
| Estimated_Effort | Not estimated - capacity not established |
| Related_Requirement | NFR-001;NFR-005 |
| Related_Document | memory-bank/Designs/responsive-design.md;memory-bank/Designs/component-guidelines.md |
| Owner | AI Agent |
| Notes | M2. Implemented scoped local preview. Evidence: memory-bank/PROJECT_STATUS.md; memory-bank/PROJECT_STATUS.md; DEC-022. Full original acceptance and/or mandatory prerequisites remain open; this is not full Phase Two completion. |

Canonical record: [TASK_REGISTER.csv](TASK_REGISTER.csv), line 66.

