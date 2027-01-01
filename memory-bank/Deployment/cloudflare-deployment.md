# Cloudflare deployment

**Status: OpenNext Worker configured; local build and no-upload packaging
verified.** Hosted account access, real-service sign-in and live free-plan
runtime behavior remain unverified (RISK-012).

Related: [deployment architecture](../Architecture/deployment-architecture.md),
[environment variables](environment-variables.md),
[production checklist](production-checklist.md).

## GitHub-connected project settings

| Setting | Value |
|---|---|
| Root directory | Project root |
| Dependency installation | `npm ci` |
| Node.js | 24 |
| Build command | `npm run build` (`npm run build:cloudflare` also works explicitly) |
| Deploy command | `npx wrangler deploy` |
| Worker name | `up-udise-dashboard`, matching [wrangler.jsonc](../../wrangler.jsonc) |
| Runtime Variables and Secrets | `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` |

If the existing Cloudflare Worker has a different name, align the configuration's
`name` with that Worker before deploying. Do not commit authentication values.
Runtime values belong in the Worker's **Settings > Variables and Secrets**,
not only its build environment. `keep_vars` preserves dashboard-managed text
variables on deploy; only the internal data-module path is committed in `vars`.

Cloudflare [sets `WORKERS_CI=1`](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
automatically. With it, `npm run build` selects the Cloudflare build. The
explicit `npm run build:cloudflare` works with or without the flag:

1. Invokes OpenNext, which calls `npm run build:next` to verify the committed
   publication and compile Next.js without re-entering the default build.
2. Populates the read-only static-assets incremental cache locally.
3. Packages the 107 publication files and three map inputs as 110 compressed
   private Worker modules.

Outside Workers Builds, `npm run build` creates standard Next.js output, not a
Worker. Both build paths verify all 104 content-addressed dashboard partitions,
factsheets and the dictionary without Python, original workbooks or raw staging.
Missing or changed publication files stop either build. A real `wrangler deploy`
delegates to OpenNext before Wrangler custom builds run, so the OpenNext output
must already exist. After local changes, rebuild explicitly
with `npm run build:cloudflare` before deploying directly. No R2, KV or Durable
Objects are required.
The source-verified Windows command remains `npm run build:source`; restore
the original hash-matching inputs before using it.

## Runtime data and cache

[prepare_worker_data.mjs](../../pipeline/prepare_worker_data.mjs) verifies the
publication before and after packaging. It creates new files only inside
ignored `.open-next`; source and generated-publication files are not modified.

[readProjectData](../../src/lib/project-data.ts) reads normal files from `data`
under Node, or decompresses private modules from the Worker's read-only virtual
filesystem when `DASHBOARD_DATA_BUNDLE` is configured. Existing partition,
factsheet, dictionary and boundary integrity checks remain in place. Missing
or corrupt modules fail explicitly, without falling back to unverified data.
Memoised loaders still parse data only when needed.

Private data modules are not static asset URLs. Authentication continues to
protect pages and CSV exports. The read-only incremental cache uses Workers
Static Assets for build-time pages; cache interception is disabled so that the
proxy still runs. This application does not currently use runtime ISR or
on-demand data revalidation. Those features would require a new cache design.
The hashed `_next/static` assets use immutable cache headers.

## Dependencies and compatibility

- OpenNext Cloudflare 1.21.2 and Wrangler 4.177.0 are pinned in the lockfile.
- Next.js and its ESLint configuration were patched from 16.5.0 to 16.5.2 to
  satisfy the adapter's supported peer range, without suppressing peer checks.
- The compatibility date is pinned to 2026-12-17, supported by the installed
  workerd, with Node compatibility enabled.
- OpenNext warns that Windows support is partial, Node.js proxy support is
  experimental and Cache Components support is incomplete. Keep these
  limitations visible even when local smoke tests pass.

## Local verification

```powershell
npm run build:cloudflare
npm run test:cloudflare
npx opennextjs-cloudflare deploy --dry-run
```

Use the adapter's no-upload command to exercise its compiled-configuration
preflight and packaging. Plain `wrangler deploy --dry-run` skips the OpenNext
delegation that real deployments perform and is not sufficient for this check.

`npm run preview:cloudflare` rebuilds and serves a local Worker. The smoke tests
start and stop their own local runtime and mock Supabase service; they do not
use real accounts or create Cloudflare resources.

All seven local Worker checks passed, including form-action sign-in and its
session cookie, protected pages and exports, private data paths, authenticated
dashboard rendering, CSV output, authentication outages and static assets.
The combined focused Node regression run passed all 76 tests. Lint and type
checking passed. Touched files pass formatting; the full formatting command
still reports the pre-existing unrelated `equity-planning.css` warning.

The default build passed both normally and with `WORKERS_CI=1`, and the
Cloudflare path passed the adapter deployment preflight. All 14 deployment
and local Worker tests, touched-code lint and formatting, and type checking
passed. The Git-connected deployment remains unverified on Cloudflare.

The no-upload check reported 13,188.21 KiB of Worker modules. The 110 data
modules occupy 2,024,561 bytes. There were 55 static asset files, with the largest
4,453,076 bytes. These fit the currently documented 64 MiB uncompressed Worker
limit, 20,000 free-plan static assets and 25 MiB individual-asset limit.
See [Cloudflare limits](https://developers.cloudflare.com/workers/platform/limits/).

Wrangler's offline startup profile measured 594.6 ms active time locally.
This is not Cloudflare's deployment-time measurement or a hosted acceptance
claim; the CPUs and runtime conditions differ.

The free plan also has 10 ms CPU per request, 128 MB isolate memory and 100,000
Worker requests per day. Local smoke tests do not certify live CPU/memory
quotas or production startup time. Check the first hosted deployment and its
metrics before claiming that the workload fits the free account.

## Remaining release gates

- Verify account access, the first GitHub-triggered deployment and hosted
  authentication using a provisioned Supabase account.
- Check hosted startup, CPU and memory metrics against the free plan.
- Retain owner manual UI review and the existing source, map and redistribution
  release gates; adapter configuration does not close them.
- Review the installed dependency tree's npm advisories before public release.
  Installation reported 11 advisories (six moderate, five high); successful
  build and runtime tests do not resolve or assess those advisories.
