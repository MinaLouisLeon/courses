# Course 11 project (homework five): ShopLite in Docker

You finish Course 11 with your own ShopLite (the shop and the API from Course 09) running as three containers with one
command, on any computer with Docker, and its images published to a registry by CI.

```text
browser ──8080──▶ web (nginx: the built shop, /api/ forwarded) ──frontend──▶ api ──backend (internal)──▶ mongo
```

## What you hand in

1. A link to your ShopLite repository with these new files:
   ```text
   shoplite/
     compose.yaml                     ← the stack
     compose.dev.yaml                 ← development with watch
     Dockerfile  .dockerignore        ← the shop's image
     nginx/default.conf
     api/Dockerfile  api/Dockerfile.dockerignore
     api/package-lock.json            ← npm ci needs it
     .github/workflows/docker-publish.yml   ← this folder's docker-publish.yml
   ```
2. A link to your two packages on GitHub (`ghcr.io/<you>/<repo>-api` and `-web`), built by the workflow.
3. A short `DOCKER.md`: how to run it (the commands below, in your words), the size of each image
   (`docker image ls`), and anything unfinished.

## Requirements

**The API's image** (`api/Dockerfile`)

- A pinned base image (`node:26-alpine`, never `latest`), `WORKDIR`, and dependencies installed with
  `npm ci --omit=dev` in a layer that is cached until `package.json` or `package-lock.json` change.
- A `test` stage with every dependency whose command is `npm test`, and a `runtime` stage without dev dependencies.
- Built from ShopLite's root folder (`docker build -f api/Dockerfile .`): the seed reads `data/products.json`.
  A Dockerfile-specific ignore file (`api/Dockerfile.dockerignore`) keeps `.env`, tests, `node_modules` and the
  shop's code out.
- Runs as `node`, not root; exec-form `CMD`; a `HEALTHCHECK` on `/api/health`.

**The shop's image** (`Dockerfile`)

- Multi-stage: build with Node.js (`npm run build`, `VITE_API_URL=/api` as a build argument), serve with
  `nginx:1.30-alpine`. No Node.js and no source code in the final image.
- `nginx/default.conf`: every unknown path serves `index.html` (deep links work after a reload), `/api/` goes to the
  `api` service, `/assets/` is cached for a year as `immutable`, gzip on.

**`compose.yaml`**

- `mongo:9.0` with a named volume, a health check, and **no** published port.
- `api` starts only when the database is healthy; `web` only when the API is healthy. Only `web` publishes a port.
- Two networks: `frontend` (web, api) and `backend` (api, mongo) with `internal: true`.
- The secrets (`JWT_SECRET`, the admin password) come from `api/.env` through `env_file`, never written in
  `compose.yaml` or baked into an image. `environment:` sets what differs inside Docker:
  `MONGODB_URI=mongodb://mongo:27017/shoplite`, `TRUST_PROXY=1`, `NODE_ENV=production`.
- A `seed` service (profile `tools`) and an `api-test` service (profile `test`) that runs the API's tests against
  the stack's MongoDB. Change `test/setup.ts` to use `TEST_MONGODB_URI` when it's set.

**`compose.dev.yaml`**: the shop's `dev` stage (Vite with `--host 0.0.0.0`), the API on port 4000, and
`develop.watch` so a saved file reaches the container without a rebuild. Vite's proxy target comes from
`API_PROXY_TARGET` (`http://api:4000` in Docker, `http://localhost:4000` without it).

**CI**: `docker-publish.yml` builds both images on pull requests and pushes them to GHCR from `main`, after the API's
tests pass in the `test` stage.

## These must all work

```bash
cp api/.env.example api/.env
docker compose up -d --build --wait            # all three containers healthy
docker compose run --rm seed                   # 6 products and the admin
#   http://localhost:8080: browse, a deep link + reload, register, order, the admin panel
docker compose down && docker compose up -d --wait    # the orders are still there
docker compose --profile test run --rm api-test       # the API's tests pass
docker compose exec api id -u                         # 1000, not 0
docker compose -f compose.yaml -f compose.dev.yaml up --build --watch   # edit a component: the browser updates
```

The reference solution is the course's `shoplite/` folder (milestone 8): compare with it after you've tried.

## Grading

| Part | Points | Full marks when |
|---|---|---|
| API image | 20 | Pinned base, cached `npm ci --omit=dev`, `test` and `runtime` stages, non-root, health check, nothing secret or unused in the image |
| Shop image + nginx | 20 | Multi-stage with nginx only at the end, deep links, `/api/` proxy, cache headers |
| `compose.yaml` | 25 | Health-ordered start, internal backend network, one published port, a volume that survives `down`, secrets from `api/.env`, seed and test profiles |
| Development | 10 | `compose.dev.yaml` with watch working for both services |
| CI and registry | 15 | Both packages on GHCR from the workflow; tests gate the API image |
| `DOCKER.md` | 10 | Someone new can run the shop from it; image sizes; honest about anything unfinished |

Deductions: a secret in the repository or in an image (−15), a container running as root (−5), `latest` anywhere
(−5).
