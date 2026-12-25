# Homework: ship the notes app

The notes app from the tasks (`tasks/_shared/notes-api` and `notes-web`) works on your computer. Now make it run
anywhere **without building**: images built by CI, pulled from a registry, data you can back up.

Work in a new GitHub repository of your own. Copy `tasks/_shared/` into it as `notes-api/` and `notes-web/`, and
your `solutions`-quality `compose.yaml` from Task 02 next to them.

## 1. Publish the images (CI)

Write `.github/workflows/images.yml` that, on every push to `main`, builds **both** images and pushes them to GitHub
Container Registry as `ghcr.io/<you>/notes-api` and `ghcr.io/<you>/notes-web`, each tagged with the branch name and
the short commit SHA. Use `example 07`'s workflow as a starting point: you need a matrix (or two jobs), and
`docker/metadata-action` for the tags. Make both packages public (Package settings → Change visibility).

## 2. Run from the registry

Write `compose.release.yaml`: the same three services, but `api` and `web` use `image:` (your GHCR names) and have
**no `build:`**. Pin the API by **digest** (`@sha256:…`, from `docker buildx imagetools inspect` or the package page)
and the web image by its SHA tag. Prove it: on a computer (or in a folder) without the source code,

```bash
docker compose -f compose.release.yaml pull
docker compose -f compose.release.yaml up -d --wait
```

## 3. Back up and restore the data

Add three notes, then back up the database volume to `notes-backup.tgz` with a throwaway container (Example 06's
README shows how), `docker compose down -v` (the volume is gone), `up` again, restore, and show the three notes are
back.

## 4. `FINDINGS.md`

- The commands you ran for parts 2 and 3, and their output (trim it).
- `docker image ls` for both images: the sizes, and one change that would make each smaller.
- `docker history ghcr.io/<you>/notes-api:<tag>`: which layer is the biggest, and why it's there.
- Why a digest is safer than a tag in `compose.release.yaml`, and one reason you'd still use tags.

`model-answer/` has a solution for parts 1 and 2: try it yourself first.
