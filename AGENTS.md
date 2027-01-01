# Agent Operating Instructions

These instructions apply to every AI agent or contributor working in this repository.

## 1. Read before work

Start with [memory-bank/index.md](memory-bank/index.md), the only default
memory-bank read. Look up the URL or visible control and read only the linked
sections relevant to the change. Trace the owning route into its components,
styles and data; check other consumers before modifying a shared component.
Read requirements, design, data contracts, or history on demand, not in full
by default. Use the current route to confirm behavior if older notes disagree.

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

## 4. Task tracking (retired)

- The owner retired the `tasks/` directory, including its register, generated view, renderer and tests.
- Do not create new task IDs or rely on task statuses. IDs in earlier records are historical references only.

## 5. Changelog and documentation

- Record each completed change in [memory-bank/ChangeLog.md](memory-bank/ChangeLog.md); move older entries to the linked history when the recent log grows. Task IDs are no longer maintained.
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

## 9. Scope of work

- The application is implemented. Dependency installs, scaffolding, workbook changes and data regeneration still need explicit user authorisation; UI fixes and refactors within the existing design do not.
- If a request is ambiguous, ask before implementing.
- The owner reviews UI manually and prefers batched UI edits. Do not run tests after each change. Before commit and push to `main`, run once: `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run data:test` and `npm run build:source` (or `npm run build` when the source workbooks are absent; `data:test` and `build:source` then fail only on missing-workbook errors). The default build verifies committed publication integrity, not source reproducibility.

## 10. UI, structure and performance conventions

- **Styles:** `src/app/globals.css` only imports the partials in `src/app/styles/` in a fixed order. Put rules in the owning partial (`tokens`, `base`, `shell`, `login`, `components`, `equity-core`, `district-factsheet`, `equity-planning`, `tables`, `overlays`, `udise`). Unlayered CSS beats Tailwind utilities, so do not fight a CSS class with `!` utilities; add a class instead.
- **Theme:** use `--palette-*` tokens (including `--palette-brand-*`), `--header-height` and `--border-soft`. Do not add hex colours. New palette tokens used for text or fills need a pair in `pipeline/validate_color_contrast.py`, which reads `styles/tokens.css`.
- **Do not duplicate:** one rule per selector, no override patches appended to the end of a file, no unused selectors. Dialogs use `AppDialogPopup`, actions use the shadcn `Button` in `src/components/ui/`; page loading uses the single `src/app/loading.tsx`.
- **Structure:** do not leave empty folders or route folders without a `page`, `route` or redirect. Keep components focused; split a client component before it passes about 500 lines.
- **Performance:** server loaders verify and parse large JSON once per process with `src/lib/memo.ts`, never per request, and callers must not mutate loaded data. Pass client components only the fields they render. Keep static assets out of the proxy matcher.
- **Tests that read source text:** `pipeline/test_*.mjs` transpile files from `src/`. When you change imports in a file they load, update the matching replacements in the test.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
