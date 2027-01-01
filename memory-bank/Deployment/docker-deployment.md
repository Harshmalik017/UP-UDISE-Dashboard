# Docker deployment

**Status: Planned.** No Dockerfile exists. Docker is not available on PATH in the current environment (RISK-009), so no image has been built or run.

Related: [deployment-architecture](../Architecture/deployment-architecture.md), [cloudflare-deployment](cloudflare-deployment.md), [environment-variables](environment-variables.md), [production-checklist](production-checklist.md).

## Requirements

- Multi-stage build (NFR-010).
- Standalone Next.js output (DEC-013).
- Non-root runtime user (NFR-010).
- Runtime image contains only the standalone server and static assets, not the source workbooks, development dependencies or cache folders.

## Planned stages

| Stage | Purpose | Status |
|---|---|---|
| `deps` | Install dependencies from the lock file | Planned |
| `builder` | Run the build with standalone output | Planned |
| `runner` | Minimal Node runtime; non-root user; copies only standalone output | Planned |

## Planned commands

Planned - not runnable until tooling exists. Docker is not on PATH (RISK-009), and no Dockerfile or project manifest exists.

```powershell
# Planned: verify Docker is available before any image work
docker --version

# Planned: build the image from the project root
docker build -t udise-dashboard:local .

# Planned: run as a container
docker run --rm -p 3000:3000 udise-dashboard:local
```

The port `3000` is the Next.js default and is expected but not confirmed.

## Build context

A `.dockerignore` is planned to exclude at least:

- The two source workbooks.
- Dependency folders and build caches.
- Local environment files.
- Documentation and task folders not needed at runtime.

The exact list is confirmed when the project exists.

## Verification (planned)

- Image builds from a clean checkout.
- Container runs as a non-root user.
- Health check of `/` and one route per analytics module returns the expected page.
- Image size is recorded. No threshold is set here.
- Source hashes are unchanged after the build (NFR-012).

## Local prerequisites

- Install Docker Desktop or an equivalent engine, then confirm `docker` is on PATH (RISK-009). Installation is a future environment dependency; nothing here installs it.
- Docker Desktop on Windows needs WSL 2 or Hyper-V. Confirm the host supports either before installation.

No verification has been run.
