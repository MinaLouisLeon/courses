# Course 11: Containerization Basics Using Docker

One session on packaging and running applications in containers: images and Dockerfiles, multi-container
applications with Docker Compose, networks, volumes and registries. Every example runs on the student's computer, the
three tasks are checked by a script that builds, runs and probes them, and ShopLite reaches **milestone 8**: the
database, the API and the shop start with `docker compose up`.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Containerization Basics Using Docker | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |

Rebuild after editing `content.md`: `npm run build -- 11-docker`.

**Before class**, on the computer you'll teach from, with Docker Desktop running:

```bash
node 11-docker/verify.mjs            # every example, task (starters fail, solutions pass) and ShopLite; log in 11-docker/verify-log.txt
node 11-docker/verify.mjs examples   # or only: examples, tasks, shoplite
```

It also pulls every base image (`node:26-alpine`, `nginx:1.30-alpine`, `mongo:9.0`, `registry:3`), so class doesn't
wait on downloads. On a shared lab network, sign in to Docker Hub (`docker login`) first: anonymous pulls are limited
per IP address.

## Topics

**Docker Images:** containers vs virtual machines · namespaces and cgroups · images, layers, the writable layer ·
Docker Desktop and WSL 2 · the daily CLI · Dockerfile instructions · build context and `.dockerignore` (and per-Dockerfile
ignore files) · the build cache · BuildKit, cache mounts and build secrets · multi-stage builds · best practices
(example 02: careless vs careful) · Docker Hardened Images · Task 01

**Docker Compose:** `compose.yaml` services, build, environment and `env_file`, variables · health-ordered start ·
the Compose commands · development with `develop.watch` and override files (`!override`, `!reset`) · testing with
profiles and one-off runs · restart policies, scaling, `include` · Compose vs Swarm and Kubernetes · ShopLite
milestone 8 · Task 02

**Docker Networking:** bridge, host, overlay, none (and macvlan) · default vs user-defined bridges · DNS by service
name · `localhost` inside a container · published ports and binding to 127.0.0.1 · `host.docker.internal` · external
networks · Compose networks, aliases and `internal: true` (example 05) · Task 03 (debugging)

**Docker Volumes:** named volumes, bind mounts, tmpfs, anonymous volumes · mounting at the right path · read-only and
shared volumes (example 06) · backup and restore · bind mounts on Windows · permissions

**Docker Registries:** image names, tags and digests · Docker Hub, official images, pull limits · GHCR, GitLab, cloud
and self-hosted registries (example 07: `registry:3`) · multi-platform images · publishing from GitHub Actions ·
Homework (ship the notes app) and homework five (ShopLite in Docker, `project/`)

## Deprecated → Modern boxes

`MAINTAINER` → `LABEL` · the legacy builder → BuildKit · Docker Toolbox and `docker-machine` → Docker Desktop ·
`docker-compose` v1 and `version:` → `docker compose` (v5) · `--link`/`links:` → user-defined networks ·
data-only containers and `volumes_from` → named volumes · Docker Hub automated builds → building in CI

## ShopLite milestone 8

`shoplite/compose.yaml`, `compose.dev.yaml`, `Dockerfile`, `nginx/default.conf`, `api/Dockerfile` (with
`api/Dockerfile.dockerignore`) and `api/package-lock.json`; `api/test/setup.ts` uses `TEST_MONGODB_URI` when set;
`vite.config.ts` takes `API_PROXY_TARGET`. Milestone 7 is kept as `09-node/project/reference-m7-api.zip`.
See `shoplite/README.md` and `shoplite/MILESTONES.md`.

## Requirements

Docker Desktop (Windows 10/11 with WSL 2, or macOS) or Docker Engine 29 with the Compose plugin on Linux; Node.js
22.18 or newer; a GitHub account for the homework and the project.
