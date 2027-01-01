# Environment variables

**Status: Supabase authentication variables required at runtime.**

Related: [cloudflare-deployment](cloudflare-deployment.md), [docker-deployment](docker-deployment.md), [security-architecture](../Architecture/security-architecture.md), [production-checklist](production-checklist.md).

## Runtime variables

| Name | Required | Purpose | Status |
|---|---|---|---|
| `SUPABASE_URL` | Yes | Supabase project URL, read on the server | Required locally and when hosted |
| `SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable key, read on the server | Required locally and when hosted |
| `SUPABASE_SECRET_KEY` | No | Privileged key | Not used by the application; keep private |
| `SUPABASE_JWKS_URL` | No | Project key endpoint | Not used; user verification uses Supabase Auth |
| `DASHBOARD_DATA_BUNDLE` | Cloudflare only | Private compressed data-module directory | Set by `wrangler.jsonc`; leave unset for normal Node.js runs |

Source workbooks, derived JSON and boundary files are read from the project
tree at build time. Store local runtime values in the ignored `.env.local`;
do not record their values in documentation.

On Cloudflare, configure Supabase values in the Worker's runtime Variables and
Secrets. The Wrangler configuration preserves dashboard-managed text variables.
Local Worker preview can use the ignored `.dev.vars` file; the HTTP smoke tests
instead inject a local mock service and never use a real Supabase account.

## Rules

- Never commit secrets, tokens, credentials or hosting account details (NFR-013).
- If a variable becomes necessary, add a row to the table above with its name, purpose, environment and whether it is public. Record the name only, never a value.
- Public browser variables are visible to every visitor. Do not use them for anything secret.
- `.env*` files are ignored, except the optional example file.

## Local tooling notes (Windows)

These notes describe local command-line tooling. They are not runtime configuration.

- Use `py -3.11` for Python steps. Verified: Python 3.11.9 and openpyxl 3.1.5 (RISK-011).
- The root `python` command resolves to a Windows Store alias and fails. Do not copy pipeline commands that use `python` as written.
- Node.js 24.19.0 and npm 11.9.0 are installed locally. These are availability facts, not version pins.
- Docker is not on PATH (RISK-009).

Planned - not runnable until tooling exists: a portable virtual-environment setup for the Python pipeline, to be documented once the pipeline script exists.
