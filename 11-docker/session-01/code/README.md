# Session code: containerization basics using Docker

Everything here runs with Docker Desktop (Windows: WSL 2) or Docker Engine, and Node.js 22.18+ for the task checker.
No `npm install` at this level: each example has its own README of commands.

## Examples

| Folder | Shows | Try |
|---|---|---|
| `examples/01-first-image/` | A dependency-free Node.js server, a five-line Dockerfile, `.dockerignore` | `docker build -t hello-docker .` · `docker run --rm -p 3001:3000 hello-docker` |
| `examples/02-best-practices/` | The same Express API built carelessly (`Dockerfile.careless`) and carefully (`Dockerfile`): root vs `node`, `.env` shipped or not, 10 s vs instant stop, cached `npm ci` | The README's comparison commands |
| `examples/03-multi-stage/` | A Vite site built with Node.js and served by nginx; build arguments; SPA fallback and cache headers | `docker build -t static-site .` · port 3004 |
| `examples/04-compose/` | API + MongoDB in Compose: health-ordered start, a volume, `develop.watch`, a `tests` service (profile `test`) | `docker compose up -d --build --wait` · port 3005 |
| `examples/05-networking/` | proxy → api → db on `frontend` and an internal `backend`; aliases; a `toolbox` that shows who can reach whom | `docker compose up -d --build --wait` · port 8085 |
| `examples/06-volumes/` | A named volume shared by two containers, a read-only bind mount, tmpfs; backup and restore | `docker compose up -d` · port 8086 |
| `examples/07-registry/` | A private `registry:3` on `localhost:5000`; Docker Hub and GHCR; a GitHub Actions workflow | `docker compose up -d`, then the README |

## Tasks

Checked by `node scripts/check.mjs <folder>`, which builds, runs, inspects and probes the task with the Docker CLI and
removes everything it created. The starters fail; the solutions (`solutions/`) pass.

| Task | What to do | Checks |
|---|---|---|
| `tasks/01-dockerfile` | Make a working Dockerfile production-ready (non-root, no dev dependencies, `.dockerignore`, exec form, health check, cache order) | 8 |
| `tasks/02-compose` | Write the Compose file for the notes app in `tasks/_shared/` (db, api, web; volume; two networks) | 7 |
| `tasks/03-debug-compose` | Find and fix five bugs from their symptoms; explain each in `FIXES.md` | 6 |

## Homework

`homework/`: publish the notes app's images to GHCR from CI, run it from the registry with `compose.release.yaml`, and
back up and restore its data. A model answer for parts 1 and 2 is in `homework/model-answer/`.

The course project, ShopLite in Docker, is in `11-docker/project/`.
