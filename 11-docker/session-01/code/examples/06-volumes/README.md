# 06: volumes

```bash
docker compose up -d
# http://localhost:8086: edit site/index.html, reload: the change is there at once (bind mount)
curl http://localhost:8086/log/visits.txt         # lines written by the other container (named volume)
docker volume ls                                  # storage_logs
docker volume inspect storage_logs                # where Docker keeps it (inside Docker Desktop's VM)
docker compose exec writer sh -c "echo scratch > /tmp/x && ls /tmp"   # tmpfs: memory only

docker compose down && docker compose up -d       # the log keeps growing: volumes outlive containers
docker compose down -v                            # -v removes the named volume too

# Back up a volume to a file in this folder, and restore it (works for any volume, including a database's)
docker compose up -d
docker run --rm -v storage_logs:/data -v "${PWD}:/backup" node:26-alpine tar czf /backup/logs.tgz -C /data .
docker run --rm -v storage_logs:/data -v "${PWD}:/backup" node:26-alpine tar xzf /backup/logs.tgz -C /data
docker compose down -v
```

`${PWD}` works in PowerShell and in Bash; in the old Windows `cmd` use `%cd%`.
