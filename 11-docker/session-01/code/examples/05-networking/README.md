# 05: Docker networking

```bash
docker compose up -d --wait
curl http://localhost:8085/api/          # host → proxy → api → db
curl http://localhost:8085/api/health
docker compose run --rm toolbox          # from the frontend network: proxy and api resolve, db doesn't (ENOTFOUND)
docker network ls                        # tiers_frontend, tiers_backend, plus Docker's bridge, host and none
docker network inspect tiers_backend     # its subnet, "Internal": true, and the containers on it
docker compose exec api node -e "require('dns').lookup('mongo', (e, a) => console.log(a))"   # the alias works
docker compose down
```

The four network drivers you'll meet, from the command line:

```bash
docker run --rm node:26-alpine node -e "console.log(Object.keys(require('os').networkInterfaces()))"
#   bridge (the default): its own interface, NAT to the outside, reachable only through published ports
docker run --rm --network none node:26-alpine node -e "console.log(Object.keys(require('os').networkInterfaces()))"
#   none: only the loopback interface; no network at all (batch jobs on untrusted input)
docker run --rm --network host node:26-alpine node -e "console.log(Object.keys(require('os').networkInterfaces()))"
#   host: the host's own interfaces, no isolation, no port publishing (on Docker Desktop: the Linux VM's network)
#   overlay: spans several Docker hosts (Swarm); one network for containers on different machines

docker network create shoplite-shared    # a user-defined bridge other Compose projects can join (external: true)
docker run --rm --add-host=host.docker.internal:host-gateway node:26-alpine node -e "require('dns').lookup('host.docker.internal', (e, a) => console.log(a))"
#   reach a service running on the host itself (built in on Docker Desktop)
```
