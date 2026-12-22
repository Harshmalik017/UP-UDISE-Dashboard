# Environment variables

**Status: No required variables identified.**

No environment variable is currently required by the design. No `.env` file, configuration loader or secret exists in the project. This is stated explicitly rather than inventing variables (DEC-008, plan section 7).

Related: [vercel-deployment](vercel-deployment.md), [docker-deployment](docker-deployment.md), [security-architecture](../Architecture/security-architecture.md), [production-checklist](production-checklist.md).

## Runtime variables

| Name | Required | Purpose | Status |
|---|---|---|---|
| none identified | - | - | - |

The static dashboard needs no runtime configuration. Source workbooks, derived JSON and boundary files are read from the project tree at build time, not from environment variables.

## Rules

- Never commit secrets, tokens, credentials or hosting account details (NFR-013).
- If a variable becomes necessary, add a row to the table above with its name, purpose, environment and whether it is public. Record the name only, never a value.
- Public browser variables are visible to every visitor. Do not use them for anything secret.
- Add `.env*` files to `.gitignore` when the repository is initialised. Git is available but not initialised; that is outside Phase One.

## Local tooling notes (Windows)

These notes describe local command-line tooling. They are not runtime configuration.

- Use `py -3.11` for Python steps. Verified: Python 3.11.9 and openpyxl 3.1.5 (RISK-011).
- The root `python` command resolves to a Windows Store alias and fails. Do not copy pipeline commands that use `python` as written.
- Node.js 24.19.0 and npm 11.9.0 are installed locally. These are availability facts, not version pins.
- Docker is not on PATH (RISK-009).

Planned - not runnable until tooling exists: a portable virtual-environment setup for the Python pipeline, to be documented once the pipeline script exists.
