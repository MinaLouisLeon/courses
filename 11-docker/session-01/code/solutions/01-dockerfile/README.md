# Task 01: a production-ready Dockerfile

The quotes API (`src/server.js`) works. Its `Dockerfile` builds and runs, but it isn't fit for production. Improve the
`Dockerfile` (and add a `.dockerignore`) until

    node scripts/check.mjs tasks/01-dockerfile

passes all eight checks. Don't change `src/`, `package.json` or `package-lock.json`.

| # | Check | Hint |
|---|---|---|
| 1 | The image builds | `docker build -t task01 tasks/01-dockerfile` |
| 2 | It runs as a non-root user | The `node` image has a user called `node` |
| 3 | No development dependencies in the image (`prettier`) | `npm ci --omit=dev` |
| 4 | No `.env`, `test/` or `Dockerfile` in the image | `.dockerignore` |
| 5 | The command is in exec form, so `node` gets signals | `CMD ["node", …]` |
| 6 | A `HEALTHCHECK`, and the container becomes healthy | `node -e "fetch(…)"` (no curl in Alpine) |
| 7 | `docker stop` takes less than 3 seconds | Follows from 5 |
| 8 | Changing `src/` doesn't reinstall dependencies (the `npm ci` step is `CACHED`) | Copy `package*.json` and install before copying `src/` |

The check publishes the container on port 8181 and removes everything it creates.
