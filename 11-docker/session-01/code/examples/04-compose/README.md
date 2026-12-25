# 04: Docker Compose

```bash
docker compose up -d --wait          # build, create the network and volume, start db, wait until healthy, start api
docker compose ps                    # both services and their health
curl http://localhost:3005           # {"visits":1,…}; again: 2, 3…
docker compose logs -f api           # follow the API's logs (Ctrl+C to stop following)
docker compose exec db mongosh visits --eval "db.visits.find()"   # look inside the database

docker compose --profile test run --rm tests   # run the tests inside the network, against the real stack

docker compose down                  # remove containers and network; the volume (and the count) stays
docker compose up -d --wait && curl http://localhost:3005          # the count continues
docker compose down -v               # also remove the volume: the count starts again

docker compose up --watch            # development: edit api/src/server.js and watch it restart
docker compose config                # the final configuration, with every default filled in
```
