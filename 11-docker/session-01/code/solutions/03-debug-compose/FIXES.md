# Task 03: the five bugs

| # | Symptom | How to see it | Cause | Fix |
|---|---|---|---|---|
| 1 | The API exits at once (`Exited (1)`) | `docker compose logs api`: "MONGODB_URI is not set" | The variable was named `MONGO_URI` | `MONGODB_URI` |
| 2 | Then the API can't connect: "connect ECONNREFUSED 127.0.0.1:27017" | `docker compose logs api` | `localhost` inside a container is the container itself | The service name: `mongodb://db:27017/notes` |
| 3 | Nothing on http://localhost:8183 | `docker compose ps`: `0.0.0.0:80->8183/tcp` | Ports are `HOST:CONTAINER`; it published host 80 to container 8183, where nothing listens | `"8183:80"` |
| 4 | The page loads but every `/api/` call is a 502 | `docker compose exec web wget -qO- http://api:3000/api/health`: "bad address 'api'" | web is on `frontend` only, api on `backend` only: no network in common | Put api on both networks |
| 5 | Notes disappear after `down` and `up` | `docker inspect task03-db-1` → Mounts: an anonymous volume on `/data/db` | The named volume was mounted on `/data`, but MongoDB writes to `/data/db` (the image's own anonymous volume) | Mount the named volume on `/data/db` |
