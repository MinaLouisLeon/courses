# Task 03: debug a Compose project

`compose.yaml` should run the same notes app as task 02 on http://localhost:8183, but it has **five bugs**. Don't
read it line by line looking for them: start it, watch it fail, and let Docker tell you what's wrong.

    docker compose -f tasks/03-debug-compose/compose.yaml up -d --wait

Tools to use, in roughly this order:

| Command | Tells you |
|---|---|
| `docker compose ps -a` | Which containers are running, exited or unhealthy, and which ports are published |
| `docker compose logs api` | What the program printed before it failed |
| `docker compose config` | The final configuration Docker is using |
| `docker compose exec web sh` | A shell inside a container: try `wget -qO- http://api:3000/api/health` |
| `docker inspect task03-api-1` | Health-check results, environment, networks, mounts |
| `docker compose down` then `up` | Whether the data survives |

Symptoms you'll see: the API exits at once; then it can't reach the database; nothing answers on port 8183;
the page loads but the API calls fail (502); notes disappear after `down` and `up`.

Done when `node scripts/check.mjs tasks/03-debug-compose` passes. Write one line per bug in `FIXES.md`: the symptom,
the cause, the fix.
