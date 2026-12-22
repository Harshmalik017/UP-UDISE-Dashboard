# Navigation and Layout

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

**Current scope:** Unauthenticated visits to `/` go to `/login`; successful
sign-in goes to District-wise Gaps (`/district-wise-gaps`), even when a different
protected page was requested. Authenticated visits to `/` go to the UDISE+
dashboard (`/udise-plus`). District
factsheets retain their inline topic reports; standalone Indicators category
pages and their main navigation link are removed.

## Purpose
Defines a compact desktop sidebar and mobile menu for District-wise Gaps,
Indicator-Wise (Bottom-15), and UDISE+. Sign-out is in the top bar; the
disclaimer footer is rendered by the login page (sticky to the viewport
bottom), not authenticated pages. Manual sign-out
requires confirmation; inactivity sign-out remains automatic. Page transitions
and sign-in/sign-out show a centered circular loading indicator.

## Implementation map
- Shell: [layout](../../src/app/layout.tsx) with styles in [shell.css](../../src/app/styles/shell.css). Header height, sidebar widths and brand colours are tokens in [tokens.css](../../src/app/styles/tokens.css).
- Sidebar (from 1024px): [AppNavigation](../../src/components/app-navigation.tsx). Mobile drawer and Menu trigger (below 1024px, in the header): [MobileNavigation](../../src/components/mobile-navigation.tsx). Shared links and pending state: [nav-links](../../src/components/nav-links.tsx).
- Sign-out dialog: [HeaderSignOut](../../src/components/header-signout.tsx). Automatic sign-out after one hour: [InactivitySignOut](../../src/components/inactivity-signout.tsx) with [inactivity](../../src/lib/inactivity.ts).
- Every dialog and drawer uses [AppDialogPopup](../../src/components/app-dialog.tsx) (`.dialog-backdrop`, `.app-dialog`).
- Footer: [AppFooter](../../src/components/app-footer.tsx), rendered only by the login page.

## In scope
- Global navigation entries (FR-002).
- Responsive layout at defined widths (NFR-005).
- Keyboard operation and visible focus (NFR-002).
- Accessibility basics: no colour-only meaning (NFR-004), reduced motion (NFR-003).

## Out of scope
- Hindi navigation (NFR-014, DEC-002).
- Non-UP sections (DEC-003).

## Source tables and indicators
- None verified. Navigation does not read workbook data.

## Requirements
- FR: FR-002
- NFR: NFR-001, NFR-002, NFR-003, NFR-004, NFR-005, NFR-014, NFR-016
- DEC: DEC-015 (claymorphism is a surface treatment; WCAG 2.2 AA governs)

## Open questions and risks
- DEC-015: visual style must not reduce contrast or focus visibility.
- DEC-024 approves the illustrative local SVG map; public rights and official-boundary certification remain open.
- The design source is [navigation.md](../DESIGN.md#navigation-design). Its route names must match the module filenames in this folder.

## Verification (planned)
- Every navigation target resolves to a route (FR-002).
- Keyboard-only traversal and focus visibility are checked (NFR-002).

## References
- [Navigation design](../DESIGN.md#navigation-design)
- [Routing architecture](../Architecture/routing-architecture.md)
- [PRD](../PRD.md)
