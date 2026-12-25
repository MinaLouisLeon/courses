# 07: registries

## A private registry on your machine

```bash
docker compose up -d
docker build -t hello-docker ../01-first-image
docker tag hello-docker localhost:5000/hello-docker:1.0    # the registry's address is part of the name
docker push localhost:5000/hello-docker:1.0
curl http://localhost:5000/v2/_catalog                     # {"repositories":["hello-docker"]}
curl http://localhost:5000/v2/hello-docker/tags/list
docker image rm localhost:5000/hello-docker:1.0 hello-docker
docker pull localhost:5000/hello-docker:1.0                # back, from your registry
docker compose down                                        # down -v also deletes the pushed images
```

## Docker Hub

```bash
docker login                                   # your Docker Hub account (use an access token, not your password)
docker tag hello-docker YOUR-USER/hello-docker:1.0
docker push YOUR-USER/hello-docker:1.0         # public by default on a free account
```

## GitHub Container Registry (ghcr.io)

```bash
# A personal access token (classic) with write:packages, used as the password:
docker login ghcr.io -u YOUR-GITHUB-USER
docker tag hello-docker ghcr.io/YOUR-GITHUB-USER/hello-docker:1.0
docker push ghcr.io/YOUR-GITHUB-USER/hello-docker:1.0
```

Better: let GitHub Actions build and push on every commit. `.github/workflows/docker.yml` in this folder does it
with no token to create.

## Tags and digests

```bash
docker image inspect --format '{{index .RepoDigests 0}}' localhost:5000/hello-docker:1.0
# localhost:5000/hello-docker@sha256:…  A tag can be moved to another image; a digest always means the same bytes.
```
