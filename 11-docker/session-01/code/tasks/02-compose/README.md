# Task 02: compose the notes app

`../_shared/` has a notes app in two parts, each with its Dockerfile: `notes-api` (Node.js, needs MongoDB in
`MONGODB_URI`, port 3000, has a healthcheck) and `notes-web` (nginx: serves the page and proxies `/api/` to
`http://api:3000`). Write `compose.yaml` so that one command runs all of it:

    docker compose -f tasks/02-compose/compose.yaml up -d --wait     # then http://localhost:8182

Requirements (checked by `node scripts/check.mjs tasks/02-compose`):

1. `docker compose up -d --wait` succeeds: every service running, and healthy where it has a healthcheck.
2. http://localhost:8182 shows the page, and `/api/health` answers `{"status":"ok","db":"up"}`.
3. Notes survive `docker compose down` and `up` again (a named volume for `/data/db`).
4. Only `web` is published on the host; `api` and `db` aren't.
5. Two networks: `frontend` (web, api) and `backend` (api, db), with `backend` marked `internal`. The web container
   can't reach the database at all.
