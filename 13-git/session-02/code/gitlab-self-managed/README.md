# GitLab self-managed, in Docker

For the instructor's demo, or a lab machine. Students can do the whole session on GitLab.com instead.

**Needs** Docker Desktop (Windows: WSL 2) with at least **8 GB of memory** given to Docker (Settings → Resources) and
about 5 GB of disk. GitLab is one large container: Rails, PostgreSQL, Redis, Gitaly, nginx and more.

```bash
docker compose up -d
docker compose ps                                     # wait until gitlab is "healthy" (3–5 minutes the first time)
docker compose exec gitlab cat /etc/gitlab/initial_root_password   # the root password (deleted after 24 hours)
```

Open http://localhost:8929, sign in as `root`, and change the password. Then, as you would on GitLab.com:

1. **A user for yourself** (Admin → Users → New user), sign out, sign in as that user. Don't work as root.
2. **A project**: New project → Create blank project → `shoplite`, visibility Private.
3. **Push** an existing repository:
   ```bash
   git remote add selfhosted http://localhost:8929/<you>/shoplite.git
   git push -u selfhosted main          # sign in with your username and a personal access token (Preferences → Access tokens)
   ```
   Over SSH, the port is 2224: `ssh://git@localhost:2224/<you>/shoplite.git`.
4. **A runner** for CI: Admin → CI/CD → Runners → New instance runner (tag `docker`, "run untagged jobs" on) → copy the
   `glrt-…` token, then:
   ```bash
   docker compose exec runner gitlab-runner register --non-interactive \
     --url http://gitlab:8929 --token glrt-PASTE-HERE \
     --executor docker --docker-image node:26 --docker-network-mode gitlab_default \
     --clone-url http://gitlab:8929
   ```
   Push again: Build → Pipelines shows `.gitlab-ci.yml` running on your own runner. (The `images` job needs
   docker-in-docker, which needs `--docker-privileged`; leave it to GitLab.com's runners.)

```bash
docker compose stop                  # stop, keep everything
docker compose down -v               # delete GitLab and all its data
```

**Upgrades** go one supported step at a time (GitLab publishes an upgrade path): change the image tag, `docker compose
up -d`, wait until healthy. Back up first: `docker compose exec gitlab gitlab-backup create`.
