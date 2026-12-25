---
track: React Track
course: "Containerization Basics Using Docker"
courseShort: DK
courseNo: "11"
session: 1
title: Containerization Basics Using Docker
subtitle: Images and Dockerfiles, multi-container apps with Compose, networks, volumes and registries, with ShopLite's whole stack in containers
glyph: "▣"
version: "1.0"
objectives:
  - Explain what containers and images are, how they differ from virtual machines, and how Docker runs them on Windows, macOS and Linux
  - Build images with Dockerfiles, and read the build cache, layers and multi-stage builds
  - Write production-ready Dockerfiles - pinned and small base images, cached installs, no secrets, a non-root user, signals and health checks
  - Define a multi-container application in compose.yaml with health-ordered start-up, configuration from the environment, and profiles
  - Use Docker Compose for development (watch, override files) and for testing (test services, CI)
  - Choose a network type, connect containers to each other and to the outside, and isolate the database on an internal network
  - Keep data with named volumes, bind mounts and tmpfs mounts, and back up and restore a volume
  - Tag, push and pull images on Docker Hub, GitHub Container Registry and a private registry, and publish them from CI
prerequisites:
  - "Course 09 (Node.js + Express): ShopLite's API with MongoDB, configuration from the environment"
  - "Course 08 (React): ShopLite's shop built with Vite; a terminal and Git"
  - "Docker Desktop installed and running (Windows: with WSL 2), or Docker Engine on Linux"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: seven examples, from a first image to a local registry, each with a README of commands"
  - "`code/tasks/` and `code/solutions/`: three tasks checked by `node scripts/check.mjs` (a Dockerfile, a Compose file, a broken Compose project to debug)"
  - "`code/homework/`: ship the notes app (images from CI, run from the registry, back up the data)"
  - "`11-docker/project/`: homework five, ShopLite in Docker (brief, workflow, rubric); the reference is `shoplite/` (milestone 8)"
  - "`11-docker/verify.mjs`: runs every example, task and ShopLite on the instructor's computer before class"
outline:
  - Docker Images
  - Docker Compose
  - Docker Networking
  - Docker Volumes
  - Docker Registries
flow:
  - "Containers vs virtual machines; images, layers, containers; the CLI; Dockerfiles, build context, cache; multi-stage builds; best practices (example 02); task 01"
  - "compose.yaml: services, build, environment, health-ordered start; development with watch and override files; testing with profiles; orchestration; ShopLite's stack; task 02"
  - "bridge, host, overlay, none; service names and DNS; localhost inside a container; published ports and the outside; Compose networks and internal networks (example 05); task 03"
  - "Why containers lose data; named volumes, bind mounts, tmpfs; read-only mounts; backup and restore (example 06)"
  - "Image names, tags and digests; Docker Hub and Docker Hardened Images; GHCR and private registries; a local registry (example 07); publishing from GitHub Actions; homework and project"
titleNotes: |
  Docker solves "it works on my machine": the app, its runtime and its settings travel together as an image, and run the
  same way on a laptop, in CI and on a server. Today ShopLite goes from "install Node.js and MongoDB, open two
  terminals" to one command that starts the database, the API and the shop.
agendaNotes: |
  Five topics, in the order a real project meets them: build an image, run several together, connect them, keep their
  data, and share the images. Three tasks are checked by a script that builds, runs and probes them. Before class, run
  node 11-docker/verify.mjs once: it pulls every base image (so class doesn't wait on downloads) and checks everything.
---

# Containerization Basics Using Docker

ShopLite now has three parts: a MongoDB database, an Express API and a React shop. Running it means installing the
right Node.js, installing and starting MongoDB, creating `.env` files, and opening two terminals. A new teammate loses
an afternoon to it; a server needs the same steps again; and "it works on my machine" becomes a daily sentence.

Containers fix this by packaging an application **with everything it needs to run**: the runtime, the libraries, the
files and the default settings. The package is an **image**; a running copy of it is a **container**. Docker builds
images, runs containers, connects them, stores their data and shares images through registries.

This session has five parts. **Images**: what they are and how to build good ones with a Dockerfile. **Compose**: a
whole multi-container application described in one file and started with one command, for production-like runs,
development and testing. **Networking**: how containers find each other and the outside world, and how to keep the
database out of reach. **Volumes**: keeping data when containers are replaced. **Registries**: publishing images so
any computer or server can pull them. By the end, ShopLite runs with `docker compose up`.

::: ar
أصبح لـ ShopLite ثلاثة أجزاء: قاعدة بيانات MongoDB وواجهة برمجية (API) مبنية بـ Express ومتجر React، وتشغيله يتطلب تثبيت النسخة الصحيحة من Node.js وتثبيت MongoDB وتشغيله وإنشاء ملفات ‎.env وفتح طرفيتين. تحل الحاويات (containers) هذه المشكلة بتغليف التطبيق مع كل ما يحتاجه ليعمل: بيئة التشغيل والمكتبات والملفات والإعدادات الافتراضية. هذا الغلاف يسمى صورة (image)، والنسخة العاملة منه تسمى حاوية. تتكون الجلسة من خمسة أجزاء: الصور وكيف نبنيها جيداً بملف Dockerfile، ثم Docker Compose لتشغيل تطبيق من عدة حاويات بأمر واحد، ثم الشبكات وكيف تجد الحاويات بعضها وكيف نعزل قاعدة البيانات، ثم وحدات التخزين (volumes) لحفظ البيانات، ثم السجلات (registries) لنشر الصور. وفي النهاية يعمل ShopLite كاملاً بالأمر docker compose up.
:::

```slide
type: cards
title: "Today: ship the whole stack"
cards:
  - title: "Images"
    text: "Dockerfiles that are small, cached, non-root and healthy."
    icon: "▣"
  - title: "Compose"
    text: "Database, API and shop: one file, one command."
    icon: "≡"
    color: teal
  - title: "Networks"
    text: "Services find each other by name; the database stays private."
    icon: "⇄"
  - title: "Volumes"
    text: "Data that outlives its containers."
    icon: "◉"
  - title: "Registries"
    text: "Build once in CI, pull anywhere."
    icon: "⇪"
    color: teal
notes: |
  Ask who has had a "works on my machine" bug. Today's goal is that ShopLite can't have one: same image on every laptop and server.
```

## Docker Images

### Containers and images

A **container** is an ordinary process on the host with walls around it. The Linux kernel gives it its own view of
the system (**namespaces**: its own process list, network interfaces, file system and hostname) and limits what it may
use (**cgroups**: CPU, memory). There is no second operating system: containers share the host's kernel, start in
milliseconds and use only the memory their process uses.

A **virtual machine** emulates a whole computer and boots its own kernel. It isolates more strongly and can run a
different operating system, but it is heavier: gigabytes of disk, seconds to minutes to boot, memory reserved up front.
The two work together: in the cloud, containers usually run inside virtual machines.

An **image** is a read-only template for containers: a stack of file-system **layers** plus configuration (the command
to run, environment variables, the user, exposed ports). Each layer records the changes made by one build step, and
layers are shared: ten images built on `node:26-alpine` store its layers once. A **container** is an image plus a thin
**writable layer** on top. Everything the program writes goes there and is lost when the container is removed, which
is why data belongs in volumes (later in this session).

| | Container | Virtual machine |
|---|---|---|
| Isolation | Processes, with namespaces and cgroups; shares the host's kernel | A whole computer with its own kernel |
| Start-up | Milliseconds | Seconds to minutes |
| Size | Megabytes (the app and its libraries) | Gigabytes (a full operating system) |
| Runs | Linux containers on a Linux kernel (Windows containers on Windows) | Any operating system |

**Docker on your computer.** Docker Engine (the `dockerd` daemon) runs containers on Linux. **Docker Desktop** brings
it to Windows and macOS by running a small Linux virtual machine (on Windows, through **WSL 2**), and adds the
dashboard, Compose, BuildKit and settings. The `docker` CLI talks to the engine the same way everywhere. Images and
containers follow the **OCI** (Open Container Initiative) standards, so an image built by Docker also runs on Podman,
containerd and Kubernetes.

### Working with images and containers

```bash
docker pull node:26-alpine                 # download an image (docker run does this when needed)
docker image ls                            # images on this computer, with their sizes
docker run --rm -it node:26-alpine node    # a container from it: an interactive Node.js shell; removed on exit
docker run -d --name hello -p 3001:3000 -e GREETING=Ahlan hello-docker   # in the background, a port, a setting
docker ps                                  # running containers (-a: stopped ones too)
docker logs -f hello                       # what it prints
docker exec -it hello sh                   # a shell inside the running container
docker stop hello && docker rm hello       # stop (SIGTERM, then SIGKILL after 10 s) and remove
docker system df                           # disk used by images, containers, volumes and the build cache
docker system prune                        # remove stopped containers, unused networks, dangling images
```

`-p 3001:3000` **publishes** a port: `HOST:CONTAINER`. The container's program listens on 3000 inside its own network;
the host forwards its port 3001 to it. `-e` sets environment variables: the usual way to configure a container, so the
same image runs in development and production with different settings.

### Building Docker images using Dockerfiles

A **Dockerfile** is the recipe for an image: one instruction per line, run top to bottom. Example 01 builds a tiny
Node.js server:

```dockerfile
FROM node:26-alpine            # the base image: Node.js 26 on Alpine Linux (a pinned version, never latest)
WORKDIR /app                   # the folder the next instructions (and the container) work in
COPY server.mjs ./             # files from the build context into the image
ENV PORT=3000                  # a default setting, overridable with -e
EXPOSE 3000                    # documentation: the port the program listens on
CMD ["node", "server.mjs"]     # the command a container runs
```

```bash
docker build -t hello-docker .        # "." is the build context: the folder sent to the builder
docker run --rm -p 3001:3000 hello-docker
```

| Instruction | Does |
|---|---|
| `FROM image AS name` | Starts a stage from a base image |
| `WORKDIR /path` | Sets (and creates) the working folder |
| `COPY src dest` / `COPY --from=stage …` | Copies files from the context, or from another stage; `--chown=user:group` sets the owner |
| `RUN command` | Runs a command at build time and saves the result as a layer (installing packages, building) |
| `ENV KEY=value` | An environment variable, at build time and in containers |
| `ARG NAME=default` | A build-time variable (`--build-arg NAME=…`); not kept in the image's settings |
| `EXPOSE port` | Documents a port; doesn't publish it |
| `USER name` | The user for the next instructions and for containers |
| `CMD ["prog", "arg"]` | The default command; replaced by anything after the image name in `docker run` |
| `ENTRYPOINT ["prog"]` | A fixed program; `CMD` then supplies its default arguments |
| `HEALTHCHECK CMD …` | A command Docker runs regularly to decide whether the container is healthy |
| `LABEL key=value` | Metadata, such as `org.opencontainers.image.source` |

**The build context and `.dockerignore`.** `docker build .` sends the folder to the builder; `COPY` can only take
files from it. `.dockerignore` lists what to leave out: `node_modules` (installed inside the image instead), `.git`,
`.env` files with secrets, tests, build output. It makes builds faster and keeps secrets out of images. A Dockerfile can
have its own ignore file next to it: `api/Dockerfile.dockerignore` is used instead of `.dockerignore` when building
`api/Dockerfile`.

**Layers and the build cache.** Each `RUN`, `COPY` and `ADD` creates a layer. On the next build, Docker reuses a layer
from its cache if the instruction and its inputs haven't changed; once one step changes, every step after it runs
again. So order matters: put what changes rarely (the base image, installing dependencies) before what changes often
(your source code). `docker history hello-docker` lists an image's layers and their sizes.

**BuildKit** is Docker's builder (the default since Docker Engine 23, and behind `docker buildx`). It builds stages in
parallel, skips stages the target doesn't need, and adds **cache mounts** (`RUN --mount=type=cache,target=/root/.npm`
keeps npm's download cache between builds without putting it in the image) and **build secrets**
(`RUN --mount=type=secret,id=npmrc …` makes a token available to one step without saving it in a layer).

### Multi-stage builds

A React app needs Node.js and hundreds of packages to **build**, but only a web server and the `dist/` folder to
**run**. A **multi-stage build** uses several `FROM`s: early stages build, the last stage copies only the result.
Example 03:

```dockerfile
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci                                   # cached until the lock file changes
COPY . .
ARG APP_TITLE="Multi-stage"                  # docker build --build-arg APP_TITLE=…
ENV VITE_APP_TITLE=$APP_TITLE
RUN npm run build

FROM nginx:1.30-alpine AS runtime            # the final image: nginx and static files, no Node.js
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
```

The final image is a fraction of the build stage's size, and has no compiler, no source code and no `node_modules` for
an attacker to use. `docker build --target build .` stops at a named stage: useful for debugging, and for images with
several uses, such as ShopLite's API image with a `test` stage and a `runtime` stage.

The nginx configuration matters as much as the image: a single-page app needs `try_files $uri $uri/ /index.html` so
that a deep link like `/products/lamp` serves the app instead of a 404, and Vite's hashed files under `/assets/` can be
cached for a year (`Cache-Control: public, max-age=31536000, immutable`).

### Best practices for writing Dockerfiles

Example 02 builds the same Express API twice. `Dockerfile.careless` is what most first attempts look like:

```dockerfile
FROM node:latest
COPY . /app
WORKDIR /app
RUN npm install
CMD npm start
```

It works, and has seven problems the careful `Dockerfile` fixes:

| Careless | Problem | Careful |
|---|---|---|
| `FROM node:latest` | A different Node.js whenever `latest` moves; about 1 GB of Debian with compilers | `FROM node:26-alpine`: a pinned major version, a small base |
| `COPY . /app` with no `.dockerignore` | `.env` (secrets), `.git`, `node_modules` from Windows, tests: all in the image | `.dockerignore`; copy only `package*.json` and `src/` |
| `COPY` everything, then `npm install` | Any change to any file reinstalls every package | Dependencies first, cached until the lock file changes |
| `npm install` | Can change versions; installs dev dependencies (ESLint, Prettier) | `npm ci --omit=dev`, with a cache mount |
| Runs as root | A bug in the app is a bug as root in the container | `USER node` |
| `CMD npm start` (shell form) | `sh` and npm are PID 1; `node` never gets SIGTERM, so `docker stop` waits 10 s, then kills | `CMD ["node", "src/server.js"]` (exec form) |
| No health check | Docker only knows the process is running, not that it answers | `HEALTHCHECK` calling `/health` |

Measured in the example: the careless image runs as uid 0, contains `.env` and ESLint, and takes 10 seconds to stop;
the careful one runs as uid 1000, contains neither, stops in a fraction of a second, becomes `healthy`, and rebuilds in
seconds after a source change because the `npm ci` step is `CACHED`.

The rest of the checklist:

- **Pin and choose base images deliberately.** A major version tag (`node:26-alpine`, `nginx:1.30-alpine`,
  `mongo:9.0`) gets security fixes without surprise upgrades; a **digest** (`node:26-alpine@sha256:…`) pins one exact
  image. Small bases (`-alpine`, `-slim`, distroless) have less to patch. **Docker Hardened Images** (`dhi.io`, free
  since December 2025, `docker login dhi.io` first) are minimal, non-root versions of popular images with a known list
  of vulnerabilities.
- **One process per container.** The API and the database are separate containers, connected by a network: each can
  be restarted, updated and scaled on its own.
- **Signals.** In exec form, your program is PID 1 and receives `SIGTERM` from `docker stop`: close the server and the
  database connection, then exit (ShopLite's API already does this). A program that doesn't handle signals can run
  under `docker run --init`, which adds a tiny init process.
- **Health checks.** Alpine has no `curl`; use the runtime you already have (`node -e "fetch(…)"`) or `wget` (in
  BusyBox). Compose waits for `healthy` before starting dependants.
- **No secrets in images.** Not in `ENV`, not in `ARG` (both are visible in `docker history` and `docker inspect`),
  not in copied files. Secrets arrive at run time as environment variables or files; build-time tokens use
  `--mount=type=secret`.
- **Labels and scanning.** `LABEL org.opencontainers.image.source=https://github.com/…` links the image to its code;
  `docker scout quickview` lists known vulnerabilities in an image's packages.

::: deprecated `MAINTAINER` → `LABEL`
#### What it is
`MAINTAINER Mina <mina@example.com>`: an instruction that recorded the image's author.

#### Why it's deprecated
It set a single fixed field. Labels do the same job and any other metadata, in a standard format other tools read.

#### What replaced it
`LABEL org.opencontainers.image.authors="mina@example.com"`, alongside `…title`, `…source`, `…version` and the
other OCI annotation keys.

#### When you'll still see it
In older Dockerfiles and tutorials. Docker still accepts it but warns about it in build checks.
:::

::: deprecated The legacy builder → BuildKit (`docker buildx`)
#### What it is
Docker's original builder: one step at a time, every stage built even when not needed, no cache or secret mounts.

#### Why it's deprecated
It is slower, can't build for other platforms, and has no safe way to use secrets during a build.

#### What replaced it
BuildKit, the default builder since Docker Engine 23 (2023) and in every Docker Desktop. `docker build` uses it;
`docker buildx` exposes the rest (multi-platform builds, remote caches, bake files).

#### When you'll still see it
`DOCKER_BUILDKIT=0` in old scripts and CI files, which forces the legacy builder; remove it.
:::

::: deprecated Docker Toolbox and `docker-machine` → Docker Desktop
#### What it is
Before 2016, Docker on Windows and macOS meant Docker Toolbox: VirtualBox, a Linux VM created by `docker-machine`,
and a special terminal. Containers lived at the VM's IP address (`192.168.99.100`), not `localhost`.

#### Why it's deprecated
Docker Toolbox was retired once Docker Desktop could use Windows' and macOS's own virtualization; `docker-machine`
is archived.

#### What replaced it
Docker Desktop, with WSL 2 on Windows: `localhost` works, file sharing and networking are built in.

#### When you'll still see it
Old tutorials telling you to browse to `192.168.99.100` or run `eval $(docker-machine env)`.
:::

::: task Task 01: a production-ready Dockerfile
`tasks/01-dockerfile/` is a quotes API whose `Dockerfile` builds and runs but isn't fit for production. Improve the
`Dockerfile` and add a `.dockerignore` until `node scripts/check.mjs tasks/01-dockerfile` passes all eight checks: the
image builds; it runs as a non-root user; no development dependencies (`prettier`); no `.env`, `test/` or `Dockerfile`
in the image; an exec-form command; a health check that turns healthy; `docker stop` in under 3 seconds; and a change
to `src/` doesn't reinstall dependencies. The starter fails seven of the eight.
:::

::: solution
```dockerfile
FROM node:26-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev     # cached until package*.json change

FROM base AS runtime
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
USER node
ENV PORT=3000
EXPOSE 3000
HEALTHCHECK --interval=5s --timeout=3s --start-period=5s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/health').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "src/server.js"]
```

With a `.dockerignore` of `node_modules`, `.env`, `.env.*`, `.git`, `test`, `Dockerfile`, `.dockerignore` and
`README.md`. Check 8 builds a copy with a changed `src/` file and looks for `CACHED` on the `npm ci` step: that only
works because `package*.json` are copied and installed before `src/`.
:::

::: ar
الحاوية عملية عادية على الجهاز المضيف لكن لها جدران: يمنحها نظام Linux رؤية خاصة بها للنظام عبر namespaces، ويحدد مواردها عبر cgroups، وهي تشارك نواة النظام (kernel) مع المضيف، ولذلك تبدأ في أجزاء من الثانية بخلاف الآلة الافتراضية التي تشغّل نظاماً كاملاً. الصورة قالب للقراءة فقط مكوّن من طبقات (layers) وإعدادات، والحاوية هي الصورة مع طبقة قابلة للكتابة تُحذف بحذف الحاوية. على Windows و macOS يشغّل Docker Desktop آلة Linux صغيرة (عبر WSL 2 على Windows). ملف Dockerfile هو وصفة بناء الصورة، وكل خطوة فيه تُنتج طبقة تُخزَّن مؤقتاً (cache)، لذلك نضع ما يتغير نادراً، مثل تثبيت الحزم، قبل ما يتغير كثيراً، مثل الكود. البناء متعدد المراحل (multi-stage) يبني في مرحلة وينسخ النتيجة فقط إلى صورة نهائية صغيرة. وأفضل الممارسات: تثبيت إصدار الصورة الأساسية بدلاً من latest، وملف ‎.dockerignore، وتثبيت الحزم بـ npm ci --omit=dev، والتشغيل بمستخدم غير root، وصيغة exec في CMD حتى يستقبل البرنامج إشارة الإيقاف، وفحص الصحة (HEALTHCHECK)، وعدم وضع أي أسرار داخل الصورة.
:::

```slide
type: section
title: Docker Images
subtitle: Containers vs virtual machines, layers, Dockerfiles, multi-stage builds and the habits of a good image
```

```slide
type: compare
title: Containers and virtual machines
left:
  label: "Container"
  color: teal
  title: "A process with walls"
  items:
    - "Shares the host's kernel"
    - "Namespaces isolate, cgroups limit"
    - "Starts in milliseconds; megabytes"
right:
  label: "Virtual machine"
  color: accent
  title: "A whole computer"
  items:
    - "Its own kernel and operating system"
    - "Stronger isolation, any OS"
    - "Boots in seconds to minutes; gigabytes"
notes: |
  Docker Desktop runs a small Linux VM (WSL 2 on Windows) and the containers inside it. In the cloud, containers usually run inside VMs: they complement each other.
```

```slide
type: diagram
title: Images, layers and containers
steps:
  - caption: "An **image** is read-only layers plus settings; each build step adds a layer."
    nodes:
      - { id: base, label: "node:26-alpine layers", x: 0.6, y: 2.3, w: 4.6, h: 0.7, style: mist }
      - { id: deps, label: "npm ci: node_modules", x: 0.6, y: 1.5, w: 4.6, h: 0.7, style: mist }
      - { id: src, label: "COPY src", x: 0.6, y: 0.7, w: 4.6, h: 0.7, style: accent }
  - caption: "A **container** adds a thin writable layer: lost when the container is removed."
    nodes:
      - { id: base, label: "node:26-alpine layers", x: 0.6, y: 2.3, w: 4.6, h: 0.7, style: mist }
      - { id: deps, label: "npm ci: node_modules", x: 0.6, y: 1.5, w: 4.6, h: 0.7, style: mist }
      - { id: src, label: "COPY src", x: 0.6, y: 0.7, w: 4.6, h: 0.7, style: accent }
      - { id: rw1, label: "Container A: writable", x: 6.4, y: 0.7, w: 4.6, h: 0.7, style: teal }
      - { id: rw2, label: "Container B: writable", x: 6.4, y: 1.7, w: 4.6, h: 0.7, style: teal }
    edges:
      - [src, rw1]
      - [src, rw2]
notes: |
  Layers are shared: two containers of one image don't copy it. docker history <image> shows the layers and their sizes.
```

```slide
type: code
title: "A first Dockerfile"
lang: dockerfile
file: code/examples/01-first-image/Dockerfile
steps:
  - caption: "**Base**, working folder and files from the build context."
    code: |
      FROM node:26-alpine
      WORKDIR /app
      COPY server.mjs ./
  - caption: "**Settings and the command**: `ENV` can be overridden with `-e`; `CMD` in exec form."
    code: |
      ENV PORT=3000
      EXPOSE 3000
      CMD ["node", "server.mjs"]
  - caption: "**Build and run**: `-p HOST:CONTAINER` publishes the port."
    code: |
      docker build -t hello-docker .
      docker run --rm -p 3001:3000 -e GREETING=Ahlan hello-docker
notes: |
  Open http://localhost:3001: the hostname in the JSON is the container's ID, not your computer's name.
```

```slide
type: cards
title: "The daily commands"
cards:
  - title: "run"
    text: "Start a container, with ports and settings."
    icon: "▶"
  - title: "ps · logs"
    text: "What's running, and what it printed."
    icon: "≡"
  - title: "exec"
    text: "A shell inside a running container."
    icon: "›_"
    color: teal
  - title: "stop · rm"
    text: "SIGTERM, then SIGKILL after 10 s."
    icon: "■"
  - title: "image ls · history"
    text: "Sizes, and the layers behind them."
    icon: "▤"
  - title: "system df · prune"
    text: "Disk used, and the clean-up."
    icon: "♻"
notes: |
  Show Docker Desktop's Containers and Images views next to the CLI: same information.
```

```slide
type: diagram
title: The build cache
steps:
  - caption: "Each step is cached by its instruction and inputs."
    nodes:
      - { id: a, label: "FROM node:26-alpine", x: 0.4, y: 0.4, w: 3.4, h: 0.8, style: mist }
      - { id: b, label: "COPY package*.json", x: 4.2, y: 0.4, w: 3.4, h: 0.8, style: mist }
      - { id: c, label: "RUN npm ci", x: 8.0, y: 0.4, w: 3.4, h: 0.8, style: mist }
      - { id: d, label: "COPY src", x: 4.2, y: 2.0, w: 3.4, h: 0.8, style: accent }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
  - caption: "Change `src/`: only the last step runs again. `npm ci` is **CACHED**."
    nodes:
      - { id: a, label: "FROM: CACHED", x: 0.4, y: 0.4, w: 3.4, h: 0.8, style: teal }
      - { id: b, label: "COPY package*.json: CACHED", x: 4.2, y: 0.4, w: 3.4, h: 0.8, style: teal }
      - { id: c, label: "RUN npm ci: CACHED", x: 8.0, y: 0.4, w: 3.4, h: 0.8, style: teal }
      - { id: d, label: "COPY src: runs", x: 4.2, y: 2.0, w: 3.4, h: 0.8, style: accent }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
notes: |
  The careless order (COPY . then npm install) reinstalls everything on every edit. Task 01's check 8 tests exactly this.
```

```slide
type: code
title: "Multi-stage: build with Node.js, serve with nginx"
lang: dockerfile
file: code/examples/03-multi-stage/Dockerfile
steps:
  - caption: "**Stage 1** has Node.js and every package, and runs `vite build`."
    code: |
      FROM node:26-alpine AS build
      WORKDIR /app
      COPY package.json package-lock.json ./
      RUN npm ci
      COPY . .
      RUN npm run build
  - caption: "**Stage 2** is the image you ship: nginx and `dist/`, nothing else."
    code: |
      FROM nginx:1.30-alpine AS runtime
      COPY nginx.conf /etc/nginx/conf.d/default.conf
      COPY --from=build /app/dist /usr/share/nginx/html
notes: |
  Compare docker image ls for static-site and static-site:build (--target build). In nginx.conf, try_files makes deep links work.
```

```slide
type: compare
title: "Example 02: careless vs careful"
left:
  label: "Dockerfile.careless"
  color: accent
  title: "Works, but"
  items:
    - "node:latest; .env and .git copied in"
    - "npm install after COPY .: no cache"
    - "Root; shell-form CMD: stop takes 10 s"
right:
  label: "Dockerfile"
  color: teal
  title: "Ready for production"
  items:
    - "node:26-alpine; .dockerignore"
    - "npm ci --omit=dev, cached until the lock file changes"
    - "USER node; exec form; HEALTHCHECK"
notes: |
  Run the README's commands live: id shows uid 0 vs 1000; ls -a shows .env only in the careless one; time docker stop: 10 s vs instant.
```

```slide
type: cards
title: "A good image, checklist"
cards:
  - title: "Pinned, small base"
    text: "A version tag, never latest; Alpine or Hardened Images."
    icon: "📌"
  - title: "Cached order"
    text: "Lock file, install, then source."
    icon: "⚡"
  - title: "Nothing extra"
    text: "An ignore file, no dev packages, multi-stage."
    icon: "✂"
  - title: "Not root"
    text: "USER node, files owned by node."
    icon: "🛡"
    color: teal
  - title: "Signals and health"
    text: "Exec form; a health check on a real route."
    icon: "♥"
  - title: "No secrets"
    text: "Not in ENV, ARG or files: at run time only."
    icon: "🔒"
notes: |
  docker history shows ENV and ARG values: that's why secrets never go there.
```

```slide
type: lab
label: Task
title: "Task 01: a production-ready Dockerfile"
goal: Turn a Dockerfile that merely works into one that passes eight production checks.
tasks:
  - "Open `code/tasks/01-dockerfile/`"
  - "node scripts/check.mjs tasks/01-dockerfile: 7 of 8 fail"
  - "Pin the base, order for the cache, npm ci --omit=dev"
  - ".dockerignore; USER node; exec form; HEALTHCHECK"
starter: code/tasks/01-dockerfile/
done:
  - "8 of 8 checks pass"
notes: |
  The checker builds, inspects, runs, times docker stop and rebuilds a changed copy. Solution in solutions/01-dockerfile/.
```

## Docker Compose

### Defining multi-container applications

A real application is several containers: a database, an API, a web server. Starting them by hand means a long
`docker run` for each, with the right networks, volumes, variables and order. **Docker Compose** describes all of it
in one file, `compose.yaml`, and runs it with one command. Example 04 is an API that counts visits in MongoDB:

```yaml
name: visits                       # the project name: prefixes containers, networks and volumes

services:
  db:
    image: mongo:9.0
    volumes:
      - db-data:/data/db           # the data outlives the container
    healthcheck:
      test: ["CMD", "mongosh", "--quiet", "--eval", "db.adminCommand('ping')"]
      interval: 5s
      retries: 10

  api:
    build:                         # built from a Dockerfile instead of pulled
      context: ./api
      target: runtime
    environment:
      MONGODB_URI: mongodb://db:27017/visits   # "db": the service name is its address
    ports:
      - "3005:3000"
    depends_on:
      db:
        condition: service_healthy # start only when MongoDB answers

volumes:
  db-data: {}
```

```bash
docker compose up -d --build --wait    # build what's needed, start everything, wait until healthy
docker compose ps                      # the project's containers, their health and ports
docker compose logs -f api             # one service's output
docker compose exec api sh             # a shell in a running service
docker compose run --rm api node -v    # a one-off container of a service
docker compose config                  # the final configuration, with every variable filled in
docker compose down                    # stop and remove containers and networks (volumes stay; -v removes them)
```

The parts of a service:

| Key | Does |
|---|---|
| `image` / `build` | Where the image comes from: a registry, or a Dockerfile (`context`, `dockerfile`, `target`, `args`) |
| `environment` / `env_file` | Settings for the container; `env_file` reads them from a file such as `api/.env` |
| `ports` | Published ports, `HOST:CONTAINER`; leave them off services only other containers use |
| `depends_on` | Start order; with `condition: service_healthy` (or `service_completed_successfully`) it waits |
| `healthcheck` | Overrides or adds a health check |
| `volumes` | Named volumes and bind mounts |
| `networks` | Which networks the service joins |
| `restart` | `no`, `on-failure`, `unless-stopped` or `always` |
| `command` / `entrypoint` | Replace the image's command |
| `profiles` | The service starts only when its profile is enabled |

**Variables.** Compose fills `${VAR}` in `compose.yaml` from your shell and from a `.env` file next to it:
`${WEB_PORT:-8080}` uses 8080 when it's unset, and `${JWT_SECRET:?Set JWT_SECRET}` stops with that message. These
values configure Compose itself; they reach a container only through `environment` or `env_file`. ShopLite's root
`.env` is committed (it holds Vite's non-secret settings), so the API's secrets come from the gitignored `api/.env`
through `env_file`, and `environment` replaces the values that differ inside Docker.

### Using Docker Compose for development and testing

**Watch mode.** Rebuilding an image for every saved file is slow. `develop.watch` tells Compose what to do when files
change, and `docker compose up --watch` (or `docker compose watch`) does it:

```yaml
services:
  api:
    develop:
      watch:
        - action: sync+restart      # copy the changed file in, restart the container
          path: ./api/src
          target: /app/api/src
        - action: rebuild           # a new dependency means a new image
          path: ./api/package.json
  web:
    develop:
      watch:
        - action: sync              # Vite sees the change and updates the browser
          path: ./src
          target: /app/src
```

`sync` copies the file into the running container; `sync+restart` also restarts it (Node.js doesn't reload);
`rebuild` rebuilds the image and replaces the container. Watch works on Windows without the slow file-sharing that
bind-mounting a whole project brings, and `node_modules` stays the container's own (Linux packages, not Windows ones).

**Override files.** `docker compose -f compose.yaml -f compose.dev.yaml up` merges the second file into the first:
same service names add or replace settings. Compose loads `compose.override.yaml` automatically if it exists. YAML
tags control merging: `!override` replaces a list instead of appending to it, `!reset` removes a setting. ShopLite's
`compose.dev.yaml` switches the web service to the `dev` stage (Vite on 5173), publishes the API on 4000 and adds watch.

**Testing.** Tests that need a real database run well in Compose: the database is the same version as production and
starts clean.

```yaml
  api-test:
    profiles: [test]                 # not started by a plain "up"
    build: { context: ., dockerfile: api/Dockerfile, target: test }
    environment:
      TEST_MONGODB_URI: mongodb://mongo:27017
    depends_on:
      mongo: { condition: service_healthy }
```

```bash
docker compose --profile test run --rm api-test     # the exit code is the tests' exit code: CI can use it
```

**Profiles** keep optional services (tests, a seeding job, admin tools) in the same file without starting them every
time. In CI, `docker compose up -d --wait`, run the tests, `docker compose down -v` gives every run a fresh stack.

### Orchestrating services with Docker Compose

**Start-up order.** `depends_on` alone only orders the starts; it doesn't wait for a database to accept connections.
With health checks and `condition: service_healthy`, ShopLite starts in a safe order: `mongo` healthy, then `api`
healthy, then `web`. A one-off job uses `service_completed_successfully` (a migration that must finish first).
`docker compose up --wait` returns only when everything is running and healthy, and fails with the reason if not.

**Restarts and recovery.** `restart: unless-stopped` restarts a container that crashes, and after Docker restarts,
unless you stopped it yourself. The application should still survive a dependency restarting: MongoDB's driver
reconnects on its own; an API should report `db: "down"` in its health check while it does.

**Scaling and limits.** `docker compose up --scale api=3` runs three API containers behind the same service name
(Docker's DNS returns all of them); `deploy.resources.limits` caps CPU and memory. Published ports can't be shared by
replicas, so scaled services sit behind a proxy such as nginx.

**Splitting large projects.** A top-level `include:` pulls other Compose files into one project, so a team can keep
each part of a system in its own folder.

**Compose, Swarm and Kubernetes.** Compose runs a project on **one** Docker host: perfect for development, CI, demos
and small servers. Running across many servers, with rolling updates and self-healing, is the job of an
**orchestrator**: Docker Swarm (built into Docker, reads Compose files with `docker stack deploy`) or Kubernetes (the
industry standard, on every cloud). The images are the same; only the description of how to run them changes.

**ShopLite milestone 8** puts it all together in `shoplite/compose.yaml`:

```text
browser ──8080──▶ web (nginx: the built shop, /api/ forwarded) ──frontend──▶ api ──backend (internal)──▶ mongo
```

- `mongo:9.0` with the `mongo-data` volume and a health check; no published port; only on `backend`.
- `api` from `api/Dockerfile` (built from ShopLite's root, because the seed reads `data/products.json`), secrets from
  `api/.env`, `MONGODB_URI=mongodb://mongo:27017/shoplite`, `TRUST_PROXY=1`; waits for a healthy `mongo`.
- `web` from the root `Dockerfile` (Vite build, then nginx), published on `${WEB_PORT:-8080}`; waits for a healthy API.
- `seed` (profile `tools`) loads the products and the admin; `api-test` (profile `test`) runs the API's 22 tests.

::: deprecated `docker-compose` (Compose v1) and `version:` → `docker compose` (v2 and later)
#### What it is
`docker-compose`, a separate Python program, reading `docker-compose.yml` files that began with `version: "3.8"`.

#### Why it's deprecated
Compose v1 stopped receiving updates in 2023 and was removed from Docker Desktop. The `version:` key no longer
selects anything: today's Compose reads the single, current Compose Specification and only warns that `version` is
obsolete.

#### What replaced it
`docker compose` (with a space), a Docker CLI plugin: v2 in 2022, now v5, which also offers Compose as a Go SDK and
hands builds to BuildKit's Bake. The preferred file name is `compose.yaml`; `docker-compose.yml` still works.

#### When you'll still see it
In older READMEs, CI scripts and tutorials. Replace `docker-compose` with `docker compose` and delete the `version`
line; note that v2 names containers `project-service-1` (dashes, not underscores).
:::

::: task Task 02: compose the notes app
`tasks/_shared/` has a notes app in two parts, each with a Dockerfile: `notes-api` (Node.js, needs `MONGODB_URI`, has
a health check) and `notes-web` (nginx, proxies `/api/` to `http://api:3000`). Write `tasks/02-compose/compose.yaml`
so that `docker compose up -d --wait` starts everything healthy; http://localhost:8182 shows the page and `/api/health`
answers `{"status":"ok","db":"up"}`; notes survive `down` and `up`; only `web` publishes a port; and there are two
networks, `frontend` (web, api) and an internal `backend` (api, db), so the web container can't reach the database.
Check it with `node scripts/check.mjs tasks/02-compose`.
:::

::: solution
```yaml
name: task02
services:
  db:
    image: mongo:9.0
    volumes: [notes-data:/data/db]
    healthcheck:
      test: ["CMD", "mongosh", "--quiet", "--eval", "db.adminCommand('ping')"]
      interval: 5s
      retries: 10
    networks: [backend]
  api:
    build: ../_shared/notes-api
    environment:
      MONGODB_URI: mongodb://db:27017/notes
    depends_on: { db: { condition: service_healthy } }
    networks: [frontend, backend]      # the only service on both
  web:
    build: ../_shared/notes-web
    ports: ["8182:80"]
    depends_on: { api: { condition: service_healthy } }
    networks: [frontend]               # can reach api; can't even resolve db
networks:
  frontend: {}
  backend: { internal: true }
volumes:
  notes-data: {}
```

The checker validates the file, starts it with `--wait`, loads the page and `/api/health`, saves a note, runs `down`
and `up`, checks the note is still there, checks the published ports, and checks that `backend` is internal and that
`web` can't connect to `db:27017`.
:::

::: ar
يصف Docker Compose تطبيقاً كاملاً من عدة حاويات في ملف واحد هو compose.yaml ويشغّله بأمر واحد. لكل خدمة (service) مصدر صورتها (image أو build)، وإعداداتها عبر environment أو env_file، والمنافذ المنشورة، و depends_on مع شرط service_healthy حتى لا تبدأ الواجهة البرمجية قبل أن تجيب قاعدة البيانات. يملأ Compose المتغيرات مثل ‎${WEB_PORT:-8080}‎ من الطرفية ومن ملف ‎.env‎، أما أسرار ShopLite فتأتي من الملف api/.env غير المرفوع إلى Git. للتطوير نستخدم develop.watch لنسخ الملفات المعدَّلة إلى الحاوية دون إعادة بناء، وملفات override مثل compose.dev.yaml. وللاختبار نستخدم profiles لخدمات لا تعمل إلا عند طلبها، مثل خدمة الاختبارات وخدمة تعبئة البيانات (seed). يعمل Compose على جهاز واحد، أما التشغيل على عدة خوادم فهو مهمة منظِّم (orchestrator) مثل Docker Swarm أو Kubernetes. وفي المرحلة الثامنة يعمل ShopLite كاملاً: mongo ثم api ثم web، ولا يُنشر إلا منفذ web.
:::

```slide
type: section
title: Docker Compose
subtitle: A multi-container application in one file, for production-like runs, development and testing
```

```slide
type: code
title: "compose.yaml: services, health and order"
lang: yaml
file: code/examples/04-compose/compose.yaml
steps:
  - caption: "**A database** from a registry, with its data in a named volume and a health check."
    code: |
      services:
        db:
          image: mongo:9.0
          volumes:
            - db-data:/data/db
          healthcheck:
            test: ["CMD", "mongosh", "--quiet", "--eval", "db.adminCommand('ping')"]
  - caption: "**The API** built from a Dockerfile; the service name `db` is its database's address."
    code: |
        api:
          build: { context: ./api, target: runtime }
          environment:
            MONGODB_URI: mongodb://db:27017/visits
          ports: ["3005:3000"]
          depends_on:
            db: { condition: service_healthy }
  - caption: "**One command** for all of it."
    code: |
      docker compose up -d --build --wait
      docker compose logs -f api
      docker compose down        # -v also deletes the volume
notes: |
  curl localhost:3005 a few times, then down and up: the count continues. down -v: back to 1.
```

```slide
type: cards
title: "The Compose commands"
cards:
  - title: "up -d --build --wait"
    text: "Build, start, wait until healthy."
    icon: "▶"
  - title: "ps · logs"
    text: "Health and ports; one service's output."
    icon: "≡"
  - title: "exec · run --rm"
    text: "A shell in a service; a one-off job."
    icon: "›_"
    color: teal
  - title: "config"
    text: "The final file, variables filled in."
    icon: "✓"
  - title: "down (-v)"
    text: "Remove containers and networks; -v: volumes too."
    icon: "■"
notes: |
  docker compose config is the first thing to run when a setting doesn't seem to apply.
```

```slide
type: diagram
title: Development with watch
steps:
  - caption: "Save a file: Compose copies it into the container. No rebuild, no bind mount."
    nodes:
      - { id: ed, label: "Editor: save src/App.tsx", x: 0.3, y: 1.2, w: 3.4, h: 0.9, style: mist }
      - { id: cw, label: "compose watch: sync", x: 4.2, y: 1.2, w: 3.4, h: 0.9, style: accent }
      - { id: vt, label: "web (Vite): browser updates", x: 8.1, y: 1.2, w: 3.6, h: 0.9, style: teal }
    edges:
      - [ed, cw]
      - [cw, vt]
  - caption: "`sync+restart` for Node.js; `rebuild` when `package.json` changes."
    nodes:
      - { id: s, label: "sync", x: 0.6, y: 1.2, w: 3.0, h: 0.9, style: teal }
      - { id: sr, label: "sync+restart", x: 4.4, y: 1.2, w: 3.0, h: 0.9, style: accent }
      - { id: rb, label: "rebuild", x: 8.2, y: 1.2, w: 3.0, h: 0.9, style: mist }
notes: |
  docker compose -f compose.yaml -f compose.dev.yaml up --build --watch in shoplite/, then edit a component live.
```

```slide
type: compare
title: "Development and testing in Compose"
left:
  label: "compose.dev.yaml"
  color: teal
  title: "Override for development"
  items:
    - "-f compose.yaml -f compose.dev.yaml"
    - "web: target dev (Vite on 5173)"
    - "api published on 4000; develop.watch"
right:
  label: "profiles"
  color: accent
  title: "Jobs that run on demand"
  items:
    - "seed: --profile tools / run --rm seed"
    - "api-test: --profile test run --rm api-test"
    - "Its exit code is the tests' exit code"
notes: |
  ShopLite's api-test runs the same 22 tests as npm test, against the stack's MongoDB (TEST_MONGODB_URI) instead of an in-memory one.
```

```slide
type: diagram
title: "ShopLite milestone 8"
steps:
  - caption: "**Health-ordered start**: mongo, then api, then web. One published port."
    nodes:
      - { id: br, label: "Browser :8080", x: 0.2, y: 1.3, w: 2.3, h: 0.9, style: mist }
      - { id: web, label: "web: nginx + built shop", x: 3.0, y: 1.3, w: 2.9, h: 0.9, style: accent }
      - { id: api, label: "api: Express", x: 6.4, y: 1.3, w: 2.3, h: 0.9, style: accent }
      - { id: db, label: "mongo + volume", x: 9.2, y: 1.3, w: 2.5, h: 0.9, style: teal }
    edges:
      - [br, web]
      - [web, api]
      - [api, db]
  - caption: "**Jobs**: `seed` (tools) and `api-test` (test) join only when asked."
    nodes:
      - { id: api, label: "api", x: 2.4, y: 0.6, w: 2.3, h: 0.9, style: accent }
      - { id: db, label: "mongo", x: 6.6, y: 0.6, w: 2.3, h: 0.9, style: teal }
      - { id: seed, label: "seed", x: 5.0, y: 2.3, w: 2.0, h: 0.8, style: mist }
      - { id: test, label: "api-test", x: 8.0, y: 2.3, w: 2.3, h: 0.8, style: mist }
    edges:
      - [api, db]
      - [seed, db]
      - [test, db]
notes: |
  cp api/.env.example api/.env; docker compose up -d --build --wait; docker compose run --rm seed; open localhost:8080 and place an order.
```

```slide
type: compare
title: "Compose or an orchestrator?"
left:
  label: "Docker Compose"
  color: teal
  title: "One host"
  items:
    - "Development, CI, demos, small servers"
    - "Health-ordered start, restart policies"
    - "--scale for a few replicas"
right:
  label: "Swarm / Kubernetes"
  color: accent
  title: "Many hosts"
  items:
    - "Scheduling across servers"
    - "Rolling updates, self-healing"
    - "Same images; another description"
notes: |
  This track stops at Compose. The images students build today are exactly what Kubernetes would run.
```

```slide
type: lab
label: Task
title: "Task 02: compose the notes app"
goal: Write the Compose file that runs a database, an API and a web server with one command.
tasks:
  - "Open `code/tasks/02-compose/compose.yaml`"
  - "db: volume + health check; api: MONGODB_URI, waits for db"
  - "web: only published port (8182)"
  - "frontend + internal backend networks"
  - "node scripts/check.mjs tasks/02-compose"
starter: code/tasks/02-compose/
done:
  - "7 of 7 checks pass"
  - "Notes survive down and up"
notes: |
  The Dockerfiles are given (tasks/_shared/): this task is only the Compose file. Solution in solutions/02-compose/.
```

## Docker Networking

### Docker network types (bridge, host, overlay, none)

Every container gets a network stack: interfaces, an IP address, routes, DNS. A **network driver** decides how that
stack connects to other containers and the outside.

| Driver | What the container gets | Use it for |
|---|---|---|
| `bridge` (default) | A private network on the host; outgoing traffic is NAT-ed; incoming only through published ports | Almost everything on one host |
| `host` | No isolation: the host's own network stack; ports aren't published, the program binds the host's ports directly | Performance-sensitive or port-heavy tools on Linux; opt-in on Docker Desktop 4.34+ (Settings → Resources → Network, signed in) |
| `overlay` | A network spanning several Docker hosts, with encryption available | Swarm services across servers (`docker swarm init` first) |
| `none` | Only the loopback interface: no network at all | Batch jobs that must not reach anything |
| `macvlan` / `ipvlan` | Its own address on the physical network | Containers that must look like machines on the LAN |

There are two kinds of bridge. The **default bridge** (`bridge`, used by `docker run` with no `--network`) has no
name resolution: containers can only find each other by IP. A **user-defined bridge** (`docker network create shop`,
and every network Compose creates) adds DNS by container name, better isolation (only containers you attach), and
attaching or detaching while running.

```bash
docker network ls                                       # bridge, host, none, and your networks
docker network create shop                              # a user-defined bridge
docker run -d --name db --network shop mongo:9.0
docker run --rm --network shop node:26-alpine node -e "require('dns').lookup('db', (e, a) => console.log(a))"
docker run --rm --network none node:26-alpine node -e "console.log(Object.keys(require('os').networkInterfaces()))"   # [ 'lo' ]
docker network inspect shop                             # subnet, gateway and attached containers
```

### Container-to-container communication

On a user-defined network, Docker runs a DNS server (at `127.0.0.11` inside each container) that resolves **container
names, Compose service names and aliases** to the right IP address. IP addresses change when containers are
recreated; names don't. So the API's connection string is `mongodb://db:27017`, never an IP.

The mistake everyone makes once: **`localhost` inside a container is the container itself.** `mongodb://localhost:27017`
works when the API runs on your computer next to MongoDB, and fails in a container with `ECONNREFUSED 127.0.0.1:27017`,
because nothing listens on port 27017 inside the API's container.

Containers on the same network reach each other on the **container's** port (the one the program listens on), and
need no published port at all: `ports:` is only for traffic from outside Docker. Containers on different networks can't
reach each other; a service on several networks bridges them. Making the database's network **internal**
(`internal: true`) also cuts it off from the internet, so only the API can reach it.

### Connecting containers to external networks

**Inbound.** `-p 8080:80` (or `ports:`) publishes a container port on the host. By default it listens on every
interface of the host, so other computers on the network can reach it too; `127.0.0.1:8080:80` limits it to your own
computer, a good default for development databases and admin tools. Published ports bypass some host firewalls on
Linux, another reason not to publish what doesn't need publishing.

**Outbound.** Containers on a bridge network reach the internet through the host (NAT): pulling packages, calling
payment APIs. An `internal` network has no route out.

**The host from a container.** `host.docker.internal` resolves to your computer from inside a container on Docker
Desktop: a container can call a server you're running in a terminal. On Linux, add it with
`--add-host=host.docker.internal:host-gateway` (`extra_hosts:` in Compose).

**Existing networks.** `docker network connect shop some-container` attaches a running container to another network.
In Compose, `external: true` joins a network created outside the project, so two Compose projects (or a project and
a reverse proxy) can share it:

```yaml
networks:
  proxy:
    external: true          # created once with: docker network create proxy
    name: proxy
```

### Network configuration with Docker Compose

Compose creates a network per project (`<project>_default`) and puts every service on it, so services can reach each
other by name with no configuration. Declare networks yourself to separate tiers. Example 05:

```yaml
name: tiers
services:
  proxy:
    image: nginx:1.30-alpine
    ports: ["127.0.0.1:8085:80"]     # only this computer
    networks: [frontend]
  api:
    build: ../04-compose/api
    networks: [frontend, backend]
  db:
    image: mongo:9.0
    networks:
      backend:
        aliases: [mongo]             # reachable as "db" and as "mongo"
networks:
  frontend: {}
  backend:
    internal: true                   # no internet, and nothing outside can reach it
```

The example's `toolbox` service, on `frontend` only, proves the isolation: `proxy` and `api` resolve and connect, `db`
gives `ENOTFOUND`. Inside `db`, the internet is unreachable; inside `api`, it works.

::: deprecated `--link` and `links:` → user-defined networks
#### What it is
`docker run --link db:mongo api` (and `links:` in old Compose files): a way to let one container find another by
name, by writing the other's IP into `/etc/hosts` and copying its environment variables.

#### Why it's deprecated
It works only on the default bridge, breaks when the linked container is recreated with a new IP, and leaks
environment variables (including passwords) between containers. Docker marks it as legacy and may remove it.

#### What replaced it
User-defined networks: every container on them resolves the others by name, and aliases give extra names. Compose
does this for every project automatically.

#### When you'll still see it
In Compose files from 2014–2017 and old tutorials. Delete `links:`: the default network already does the job.
:::

::: task Task 03: debug a Compose project
`tasks/03-debug-compose/compose.yaml` should run the notes app on http://localhost:8183, but has five bugs. Don't hunt
for them by reading: start it with `docker compose -f tasks/03-debug-compose/compose.yaml up -d --wait`, and use
`docker compose ps -a`, `logs`, `config`, `exec` (`wget -qO- http://api:3000/api/health` from `web`) and `docker
inspect` to find each one. Symptoms in order: the API exits at once; it can't reach the database; nothing answers on
8183; the page loads but API calls fail with 502; notes disappear after `down` and `up`. Write the symptom, cause and
fix of each in `FIXES.md`, and run `node scripts/check.mjs tasks/03-debug-compose`.
:::

::: solution
| # | Symptom | Cause | Fix |
|---|---|---|---|
| 1 | The API exits (`logs`: "MONGODB_URI is not set") | The variable was `MONGO_URI` | `MONGODB_URI` |
| 2 | `connect ECONNREFUSED 127.0.0.1:27017` | `localhost` is the API's own container | `mongodb://db:27017/notes` |
| 3 | Nothing on 8183 (`ps`: `0.0.0.0:80->8183/tcp`) | Ports are `HOST:CONTAINER`; written backwards | `"8183:80"` |
| 4 | 502 on every `/api/` call (`exec web wget …`: "bad address 'api'") | web on `frontend`, api only on `backend` | api on both networks |
| 5 | Notes gone after `down`/`up` (`inspect`: an anonymous volume on `/data/db`) | The named volume was on `/data`, MongoDB writes to `/data/db` | `notes-data:/data/db` |

Each fix reveals the next symptom: a good order to discuss them in class. Bug 5 is the subtle one: the image declares
`VOLUME /data/db`, so MongoDB's data went into an anonymous volume that `down` threw away.
:::

::: ar
لكل حاوية شبكة خاصة بها، ويحدد نوع الشبكة (network driver) كيف تتصل بغيرها: bridge هو الافتراضي وهو شبكة خاصة على الجهاز المضيف، و host يلغي العزل ويستخدم شبكة المضيف مباشرة، و overlay يمتد عبر عدة خوادم في Swarm، و none بلا شبكة على الإطلاق. الشبكة التي ينشئها المستخدم، ومنها كل شبكة ينشئها Compose، فيها خادم DNS يترجم أسماء الحاويات والخدمات إلى عناوينها، لذلك نكتب mongodb://db:27017 ولا نكتب عنوان IP أبداً. والخطأ الشائع أن localhost داخل الحاوية يعني الحاوية نفسها لا جهازك. لا تحتاج الحاويات على الشبكة نفسها إلى نشر منافذ، فـ ports للوصول من خارج Docker فقط، ويُفضَّل ربطها بـ 127.0.0.1 أثناء التطوير. ومن داخل الحاوية نصل إلى جهازك عبر host.docker.internal. وفي Compose نفصل الطبقات بشبكتين: frontend للويب والواجهة البرمجية، و backend الداخلية (internal) لقاعدة البيانات فلا يصل إليها أحد من الخارج ولا تصل هي إلى الإنترنت.
:::

```slide
type: section
title: Docker Networking
subtitle: Network types, names instead of addresses, the outside world, and a database nobody else can reach
```

```slide
type: cards
title: Network types
cards:
  - title: "bridge"
    text: "The default: a private network on one host; DNS by name on user-defined bridges."
    icon: "⇄"
    color: teal
  - title: "host"
    text: "No isolation: the host's own network. Linux; opt-in on Docker Desktop 4.34+."
    icon: "⌂"
  - title: "overlay"
    text: "One network across several hosts, for Swarm services."
    icon: "☁"
  - title: "none"
    text: "Only loopback: no network at all."
    icon: "∅"
notes: |
  Run the README's networkInterfaces() commands with --network none and the default: lo only vs lo + eth0.
```

```slide
type: compare
title: "localhost is the container itself"
left:
  label: "On your computer"
  color: mist
  title: "mongodb://localhost:27017"
  items:
    - "API and MongoDB on one machine"
    - "Works"
right:
  label: "In a container"
  color: accent
  title: "mongodb://db:27017"
  items:
    - "localhost: ECONNREFUSED 127.0.0.1"
    - "Use the service name; Docker's DNS resolves it"
notes: |
  This is bug 2 in task 03. Ask: where would localhost point from the web container? From the db container?
```

```slide
type: diagram
title: "Example 05: tiers"
steps:
  - caption: "Only the proxy is published, and only on 127.0.0.1."
    nodes:
      - { id: host, label: "127.0.0.1:8085", x: 0.2, y: 0.5, w: 2.6, h: 0.9, style: mist }
      - { id: proxy, label: "proxy (nginx)", x: 3.4, y: 0.5, w: 2.6, h: 0.9, style: accent }
      - { id: api, label: "api", x: 6.6, y: 0.5, w: 2.0, h: 0.9, style: accent }
      - { id: db, label: "db (alias mongo)", x: 9.1, y: 0.5, w: 2.6, h: 0.9, style: teal }
      - { id: fe, label: "frontend network", x: 3.4, y: 2.2, w: 5.2, h: 0.7, style: mist }
      - { id: be, label: "backend: internal", x: 6.6, y: 3.0, w: 5.1, h: 0.7, style: teal }
    edges:
      - [host, proxy]
      - [proxy, api]
      - [api, db]
notes: |
  docker compose --profile tools run --rm toolbox: api resolves and connects, db is ENOTFOUND. docker network inspect tiers_backend shows Internal: true.
```

```slide
type: cards
title: "Reaching the outside"
cards:
  - title: "Inbound"
    text: "Bind to 127.0.0.1 so only your computer can connect."
    icon: "⇲"
  - title: "Outbound"
    text: "Bridge networks reach the internet through the host; internal ones don't."
    icon: "⇱"
  - title: "To the host"
    text: "host.docker.internal from inside a container."
    icon: "⌂"
    color: teal
  - title: "Shared networks"
    text: "Join a network another project created."
    icon: "⇄"
notes: |
  A MongoDB published on 0.0.0.0:27017 with no password is one of the most common real-world data leaks.
```

```slide
type: lab
label: Task
title: "Task 03: debug a Compose project"
goal: Find five bugs by their symptoms, using Docker's own tools.
tasks:
  - "Start it: docker compose -f tasks/03-debug-compose/compose.yaml up -d --wait"
  - "ps -a, logs api, config"
  - "exec web wget -qO- http://api:3000/api/health"
  - "inspect the db container's Mounts"
  - "One line per bug in FIXES.md"
starter: code/tasks/03-debug-compose/
done:
  - "6 of 6 checks pass; FIXES.md has five rows"
notes: |
  Each fix reveals the next symptom. Solution and FIXES.md in solutions/03-debug-compose/.
```

## Docker Volumes

A container's writable layer is deleted with the container, and containers are replaced all the time: a new image
version, a changed setting, `docker compose down`. Anything that must last (a database's files, uploads, logs you
need) goes in **storage that lives outside the container**:

| Kind | Where the data lives | Use it for |
|---|---|---|
| **Named volume** (`db-data:/data/db`) | Managed by Docker (inside Docker Desktop's VM on Windows and macOS) | Databases and any data the app owns |
| **Bind mount** (`./site:/usr/share/nginx/html`) | A folder on your computer, shown inside the container | Config files, development, sharing files with the host |
| **tmpfs mount** (`tmpfs: /tmp`) | Memory only; gone when the container stops | Scratch files, secrets that must never touch disk |
| Anonymous volume | A volume with a random name, from an image's `VOLUME` or `-v /path` | Avoid: hard to find, easy to lose |

```bash
docker volume create notes-data
docker run -d -v notes-data:/data/db mongo:9.0           # named volume: -v NAME:PATH
docker run -d -v "${PWD}/site:/usr/share/nginx/html:ro" -p 8086:80 nginx:1.30-alpine   # bind mount, read-only
docker run --rm --tmpfs /tmp node:26-alpine df -h /tmp   # memory only
docker volume ls                                          # (docker volume ls -f dangling=true: unused ones)
docker volume inspect notes-data
docker volume rm notes-data                               # or: docker compose down -v
```

`--mount type=volume,source=notes-data,target=/data/db` is the longer, explicit syntax; `-v` is the short one. In
Compose, top-level `volumes:` declares named volumes and the service lists `NAME:PATH[:ro]` or `./path:PATH[:ro]`.

**Mount at the right path.** A volume only helps if it's mounted where the program writes. MongoDB writes to
`/data/db`; mounting a volume on `/data` leaves `/data/db` to the image's own anonymous volume, and the data is lost on
`down` (bug 5 of task 03). The image's documentation, or `docker image inspect --format '{{.Config.Volumes}}'`, says
where.

**Read-only and sharing.** `:ro` stops the container from changing a mount: the right default for configuration and
static files. A named volume can be mounted by several containers: in example 06, `writer` appends to `/data/visits.txt`
in the `logs` volume and nginx serves the same volume read-only at `/log/`.

**Back up and restore** a volume with a throwaway container that mounts both the volume and a folder of yours:

```bash
docker run --rm -v storage_logs:/data -v "${PWD}:/backup" node:26-alpine tar czf /backup/logs.tgz -C /data .
docker run --rm -v storage_logs:/data -v "${PWD}:/backup" node:26-alpine tar xzf /backup/logs.tgz -C /data
```

For a database, prefer its own tool while it runs (`mongodump`, `pg_dump`) so the copy is consistent.

**Bind mounts on Windows.** Files under `C:\Users\…` reach the Linux VM through file sharing, which is much slower for
thousands of small files (`node_modules`) and doesn't always pass file-change events. Keep projects inside the WSL 2
file system (`\\wsl$\Ubuntu\home\…`) if you bind-mount source code, or use Compose watch, which copies files instead.

**Permissions.** A container running as `node` (uid 1000) can only write to mounts that uid 1000 may write to. Named
volumes copy the image's files and ownership at that path the first time they're used, so create the folder in the
Dockerfile with the right owner (`RUN mkdir -p /app/uploads && chown node:node /app/uploads`) before `USER node`.

::: deprecated Data-only containers and `volumes_from` → named volumes
#### What it is
A container created only to hold a volume (`docker create -v /data --name data busybox`), shared with others through
`--volumes-from data` (`volumes_from:` in Compose).

#### Why it's deprecated
It was a workaround from before Docker had named volumes (2015): the data's lifetime was tied to a container that did
nothing, and deleting it with `-v` deleted the data.

#### What replaced it
Named volumes, managed with `docker volume` and declared in Compose's top-level `volumes:`; any number of containers
can mount one.

#### When you'll still see it
In very old Compose files (`volumes_from` isn't supported by Swarm or Kubernetes) and in old backup recipes.
:::

::: ar
الطبقة القابلة للكتابة في الحاوية تُحذف بحذفها، والحاويات تُستبدل باستمرار، لذلك نحفظ ما يجب أن يبقى خارجها. هناك ثلاثة أنواع: وحدة التخزين المسماة (named volume) التي يديرها Docker وهي الأنسب لقواعد البيانات، وربط مجلد من جهازك (bind mount) وهو مناسب لملفات الإعدادات والتطوير، و tmpfs في الذاكرة فقط للملفات المؤقتة. أما وحدة التخزين المجهولة (anonymous volume) فيسهل فقدانها. يجب ربط وحدة التخزين بالمسار الذي يكتب فيه البرنامج فعلاً، فـ MongoDB يكتب في ‎/data/db‎. ونضيف ‎:ro‎ للقراءة فقط، ويمكن لعدة حاويات مشاركة وحدة تخزين واحدة. ونأخذ نسخة احتياطية بحاوية مؤقتة تربط وحدة التخزين ومجلداً من جهازك وتضغط المحتوى بـ tar، ولقواعد البيانات نفضّل أدواتها مثل mongodump. وعلى Windows يكون ربط المجلدات بطيئاً لملفات كثيرة صغيرة، فنستخدم نظام ملفات WSL 2 أو Compose watch.
:::

```slide
type: section
title: Docker Volumes
subtitle: Data that outlives containers, files from your computer, and memory-only scratch space
```

```slide
type: cards
title: Three ways to keep files
cards:
  - title: "Named volume"
    text: "db-data:/data/db. Docker manages it; for databases."
    icon: "◉"
    color: teal
  - title: "Bind mount"
    text: "./site:/usr/share/nginx/html:ro. Your folder, inside."
    icon: "⇆"
  - title: "tmpfs"
    text: "Memory only; gone when the container stops."
    icon: "⚡"
  - title: "Anonymous"
    text: "A random name from VOLUME: easy to lose. Name it."
    icon: "?"
notes: |
  docker volume ls after the examples: count the anonymous ones with long hex names. Each was data someone might have needed.
```

```slide
type: diagram
title: "Example 06: one volume, two containers"
steps:
  - caption: "`writer` appends to the `logs` volume; nginx serves it **read-only**, next to a bind-mounted site."
    nodes:
      - { id: w, label: "writer (node)", x: 0.3, y: 0.5, w: 2.8, h: 0.9, style: accent }
      - { id: v, label: "volume: logs", x: 4.4, y: 0.5, w: 2.8, h: 0.9, style: teal }
      - { id: n, label: "web (nginx) :8086", x: 8.5, y: 0.5, w: 3.0, h: 0.9, style: accent }
      - { id: s, label: "./site (bind, :ro)", x: 8.5, y: 2.2, w: 3.0, h: 0.9, style: mist }
    edges:
      - [w, v]
      - [v, n]
      - [s, n]
notes: |
  Edit site/index.html and reload: the change is instant (bind mount). docker compose exec web touch /usr/share/nginx/html/x fails: read-only.
```

```slide
type: code
title: "Back up and restore a volume"
lang: bash
file: code/examples/06-volumes/README.md
steps:
  - caption: "**Back up**: a throwaway container mounts the volume and your folder."
    code: |
      docker run --rm -v storage_logs:/data -v "${PWD}:/backup" \
        node:26-alpine tar czf /backup/logs.tgz -C /data .
  - caption: "**Restore** into an empty volume the same way."
    code: |
      docker compose down -v && docker compose up -d
      docker run --rm -v storage_logs:/data -v "${PWD}:/backup" \
        node:26-alpine tar xzf /backup/logs.tgz -C /data
notes: |
  For MongoDB itself, mongodump/mongorestore give a consistent copy while it runs. Homework part 3 does this with the notes app.
```

## Docker Registries

A **registry** stores images and serves them to `docker pull`. An image's full name says where it lives:

```text
ghcr.io / minalouisleon / shoplite-api : 1.4.0
registry   namespace      repository     tag          (@sha256:… : the digest, one exact image)
```

With no registry, the name means **Docker Hub** (`docker.io`), and with no namespace, Docker Hub's **official images**
(`node` is `docker.io/library/node`). With no tag, `latest`.

### Docker Hub

Docker Hub is the default public registry: **Docker Official Images** (`node`, `nginx`, `mongo`, `postgres`, curated
and patched), **Verified Publisher** images from companies, and anyone's own images. Pulls are rate-limited per
6 hours: 100 for anonymous users (per IP address), 200 for signed-in free accounts, unlimited on paid plans. Sign in
(`docker login`, with an **access token** instead of your password) on CI runners and shared networks such as a
training lab, where many people share one IP. **Docker Hardened Images** (`dhi.io`) are minimal, non-root versions of
popular images, free since December 2025.

```bash
docker login                                   # Docker Hub; the password prompt takes an access token
docker tag hello-docker YOUR-USER/hello-docker:1.0.0
docker push YOUR-USER/hello-docker:1.0.0       # public on a free account
```

### Private registries

Images with your company's code shouldn't be public. Options:

| Registry | Notes |
|---|---|
| GitHub Container Registry (`ghcr.io`) | Next to your code; GitHub Actions pushes with the built-in `GITHUB_TOKEN`; private or public per package |
| GitLab Container Registry | Built into every GitLab project |
| Cloud registries | Amazon ECR, Azure Container Registry, Google Artifact Registry: next to the servers that pull |
| Docker Hub private repositories | Private repositories on a Docker account |
| Self-hosted | `registry:3` (the open-source Distribution registry) for a lab or a LAN; Harbor adds users, scanning and replication |

Example 07 runs one on your computer: `docker compose up -d` starts `registry:3` on `localhost:5000`;
`docker tag hello-docker localhost:5000/hello-docker:1.0`, `docker push`, delete the local copy, `docker pull`, and it
comes back from your registry. `curl http://localhost:5000/v2/_catalog` lists its repositories. Docker treats
`localhost` registries as trusted; any other plain-HTTP registry must be listed as an insecure registry, so real
private registries use HTTPS.

### Tags, digests and publishing from CI

A **tag** is a movable label: `node:26-alpine` points to a newer image after every security release, which is what you
want for a base image and what you don't want for "the version running in production". Tag your own images with
something that identifies the code: a version (`1.4.0`, and `1.4` for "the latest 1.4"), the commit
(`sha-1a2b3c4`), the branch (`main`). A **digest** (`@sha256:…`) identifies one exact image and can never change:
`docker compose pull` then always gets the same bytes. `docker buildx imagetools inspect IMAGE` shows an image's digest
and the platforms it was built for (`docker buildx build --platform linux/amd64,linux/arm64` builds both, for Intel
servers and ARM laptops).

Images are best built by **CI**, not on a laptop: from a known commit, with a clean cache, after the tests pass. The
workflow in example 07 (and ShopLite's in `11-docker/project/`) does it on every push to `main`:

```yaml
permissions:
  contents: read
  packages: write                       # lets GITHUB_TOKEN push to ghcr.io
steps:
  - uses: actions/checkout@v6
  - uses: docker/setup-buildx-action@v4
  - uses: docker/login-action@v4
    with: { registry: ghcr.io, username: "${{ github.actor }}", password: "${{ secrets.GITHUB_TOKEN }}" }
  - id: meta
    uses: docker/metadata-action@v6     # tags from Git: main, sha-1a2b3c4, 1.4.0 and 1.4 for a v1.4.0 tag
    with:
      images: ghcr.io/${{ github.repository }}
      tags: |
        type=ref,event=branch
        type=sha,format=short
        type=semver,pattern={{version}}
  - uses: docker/build-push-action@v7
    with:
      push: true
      tags: ${{ steps.meta.outputs.tags }}
      cache-from: type=gha
      cache-to: type=gha,mode=max
```

A server then needs no source code: a Compose file with `image: ghcr.io/…@sha256:…` instead of `build:`, and
`docker compose pull && docker compose up -d`.

::: deprecated Docker Hub automated builds → building in CI
#### What it is
Docker Hub could watch a GitHub repository and build its Dockerfile on every push, on Docker's servers.

#### Why it's deprecated
Docker removed automated builds from free accounts in 2021; they remain a paid feature with few options (no tests
before the push, limited caching, one registry).

#### What replaced it
A CI workflow (GitHub Actions, GitLab CI) with `docker/build-push-action`: tests first, BuildKit caching,
multi-platform images, and any registry.

#### When you'll still see it
"Automated build" badges in old READMEs, and repositories whose images stopped updating in 2021.
:::

::: ar
السجل (registry) يخزّن الصور ويقدّمها لأمر docker pull، واسم الصورة الكامل يحدد مكانها: السجل ثم المساحة ثم المستودع ثم الوسم (tag)، وإذا لم يُذكر السجل فهو Docker Hub. على Docker Hub توجد الصور الرسمية (Official Images) مثل node و nginx و mongo، وللسحب حدود كل ست ساعات، لذلك نسجّل الدخول برمز وصول (access token) خاصة في المعامل حيث يشترك كثيرون في عنوان IP واحد. ولصور الشركة نستخدم سجلات خاصة مثل GitHub Container Registry و GitLab وسجلات السحابة، أو نشغّل registry:3 بأنفسنا كما في المثال السابع. الوسم يمكن أن يتغير ليشير إلى صورة أحدث، أما البصمة (digest) فتحدد صورة واحدة بعينها لا تتغير أبداً. والأفضل أن تُبنى الصور في CI مثل GitHub Actions بعد نجاح الاختبارات، وتُنشر بوسوم من Git، ثم يسحبها الخادم ويشغّلها دون الحاجة إلى الكود المصدري.
:::

```slide
type: section
title: Docker Registries
subtitle: Names, tags and digests; Docker Hub, private registries, and publishing from CI
```

```slide
type: diagram
title: "An image's full name"
steps:
  - caption: "Registry, namespace, repository, tag. Leave out the registry and it's Docker Hub."
    nodes:
      - { id: r, label: "ghcr.io", x: 0.3, y: 1.0, w: 2.4, h: 0.9, style: accent }
      - { id: n, label: "minalouisleon", x: 3.0, y: 1.0, w: 2.9, h: 0.9, style: mist }
      - { id: p, label: "shoplite-api", x: 6.2, y: 1.0, w: 2.7, h: 0.9, style: teal }
      - { id: t, label: ":1.4.0", x: 9.2, y: 1.0, w: 2.4, h: 0.9, style: mist }
  - caption: "A **tag** can move; a **digest** names one exact image forever."
    nodes:
      - { id: tag, label: "node:26-alpine → moves", x: 0.6, y: 1.0, w: 4.8, h: 0.9, style: accent }
      - { id: dig, label: "…@sha256:4f2a… → fixed", x: 6.3, y: 1.0, w: 4.8, h: 0.9, style: teal }
notes: |
  docker image inspect --format '{{index .RepoDigests 0}}' shows a pulled image's digest.
```

```slide
type: cards
title: Where images live
cards:
  - title: "Docker Hub"
    text: "Official images; sign in for more pulls."
    icon: "◎"
  - title: "Hardened Images"
    text: "Minimal and non-root; free since 2025."
    icon: "🛡"
  - title: "GHCR"
    text: "Next to your code; Actions push to it."
    icon: "⇪"
    color: teal
  - title: "Cloud"
    text: "AWS, Azure, Google: next to your servers."
    icon: "☁"
  - title: "Self-hosted"
    text: "A registry of your own for a lab or company."
    icon: "⌂"
notes: |
  Run example 07 live: push to localhost:5000, delete the local image, pull it back. Then the curl to /v2/_catalog.
```

```slide
type: diagram
title: Build once, pull anywhere
steps:
  - caption: "CI builds after the tests pass, tags from Git, pushes. Servers only pull."
    nodes:
      - { id: git, label: "git push main", x: 0.2, y: 1.2, w: 2.4, h: 0.9, style: mist }
      - { id: ci, label: "Actions: test, build", x: 3.0, y: 1.2, w: 2.8, h: 0.9, style: accent }
      - { id: reg, label: "ghcr.io: main, sha-…", x: 6.2, y: 1.2, w: 2.8, h: 0.9, style: teal }
      - { id: srv, label: "Server: compose pull", x: 9.4, y: 1.2, w: 2.4, h: 0.9, style: mist }
    edges:
      - [git, ci]
      - [ci, reg]
      - [reg, srv]
notes: |
  code/examples/07-registry/.github/workflows/docker.yml and 11-docker/project/docker-publish.yml (two images, tests gate the API).
```

```slide
type: lab
label: Homework
title: "Homework: ship the notes app"
goal: Images built by CI, run from the registry with nothing to build, data you can restore.
tasks:
  - "A workflow pushing notes-api and notes-web to GHCR"
  - "compose.release.yaml: image: only, the API by digest"
  - "Back up the database volume, down -v, restore"
  - "FINDINGS.md: sizes, history, digests vs tags"
starter: code/homework/
done:
  - "docker compose -f compose.release.yaml up -d --wait works with no source code"
notes: |
  model-answer/ has parts 1 and 2. Make sure students set the packages to public, or the pull needs docker login ghcr.io.
```

```slide
type: lab
label: Project
title: "Homework five: ShopLite in Docker"
goal: Your own ShopLite, database, API and shop, running with one command and published by CI.
tasks:
  - "api/Dockerfile (test + runtime) and the shop's Dockerfile + nginx"
  - "compose.yaml: health order, internal backend, volume, secrets from api/.env"
  - "seed and api-test profiles; compose.dev.yaml with watch"
  - "docker-publish.yml: both images to GHCR"
starter: 11-docker/project/
done:
  - "Every command in the brief works; DOCKER.md"
notes: |
  The reference is shoplite/ (milestone 8). The brief's grading table adds up to 100 points; secrets in the repository cost 15.
```

## Homework and Course Project

**The homework: ship the notes app** (`code/homework/`). Copy `tasks/_shared/notes-api` and `notes-web` into a
repository of your own with your Task 02 `compose.yaml`. (1) A GitHub Actions workflow builds both images and pushes
them to GitHub Container Registry, tagged with the branch and the short commit SHA. (2) `compose.release.yaml` runs the
same stack with `image:` and no `build:`, the API pinned by digest, and works in a folder with no source code.
(3) Back up the database volume with a throwaway container, delete it with `down -v`, restore it, and show the notes are
back. (4) `FINDINGS.md`: the commands and output, both image sizes with one way to shrink each, the biggest layer in
`docker history` and why, and digests versus tags. The model answer for parts 1 and 2 is in `homework/model-answer/`.

**Homework five, the course project: ShopLite in Docker** (`11-docker/project/`). Containerize your own ShopLite from
Course 09: `api/Dockerfile` with `test` and `runtime` stages, built from ShopLite's root; the shop's multi-stage
`Dockerfile` with `nginx/default.conf` (deep links, `/api/` proxy, cache headers); `compose.yaml` with a health-ordered
start, an internal `backend` network, the `mongo-data` volume, secrets from `api/.env`, and `seed` and `api-test`
profiles; `compose.dev.yaml` with watch; and `docker-publish.yml` pushing both images to GHCR after the API's tests pass.
Hand in the repository, links to both packages, and a `DOCKER.md`. The brief lists the commands that must work and the
grading table; the reference solution is the course's `shoplite/` folder (milestone 8), with milestone 7 kept as
`09-node/project/reference-m7-api.zip`.

::: mistakes
- `FROM node:latest` or no tag at all: a different base image every few weeks.
- No `.dockerignore`: `.env`, `.git` and Windows `node_modules` copied into the image.
- `COPY . .` before installing dependencies, so every edit reinstalls every package.
- `npm install` instead of `npm ci --omit=dev`; dev tools shipped to production.
- Running as root; secrets in `ENV`, `ARG` or copied files (visible in `docker history`).
- Shell-form `CMD npm start`: `docker stop` always waits 10 seconds and kills the process.
- `localhost` in a connection string inside a container.
- `ports` written backwards (`CONTAINER:HOST`), or a database published on `0.0.0.0` "just for testing".
- `depends_on` without a health check, then "the API crashes on the first start".
- A volume mounted on the wrong path, or `docker compose down -v` without meaning to delete the data.
- Bind-mounting a whole project from `C:\Users\…` on Windows and wondering why it's slow.
- `docker-compose` (v1), `version:` and `links:` copied from old tutorials.
- Deploying `:latest` of your own image, so nobody knows which code is running.
:::

::: discussion
1. A teammate says "Docker is a lightweight VM". What's right about that, and what's wrong?
2. Which of ShopLite's settings belong in the image, which in `compose.yaml`, and which in `api/.env`? Why?
3. The API's image is 180 MB. Where would you look first to make it smaller, and when is it not worth it?
4. Should the database run in Docker in production? What would you have to get right if it does?
5. Your laptop is ARM (Apple silicon) and your server is Intel. What can go wrong, and how do you build for both?
6. A tag or a digest in the production Compose file: what does each make easy, and what does each make risky?
7. What would you need to add to ShopLite's Compose setup to run it on a real server with HTTPS?
:::

::: quiz
1. What does a container share with its host that a virtual machine doesn't?
2. What is the difference between an image and a container?
3. Why should `COPY package*.json` and `RUN npm ci` come before `COPY src`?
4. What's wrong with `CMD npm start`, and what's the fix?
5. Give three things a multi-stage build removes from a React app's final image.
6. Why must secrets not go in `ENV` or `ARG`?
7. What does `depends_on` with `condition: service_healthy` add to plain `depends_on`?
8. In `ports: ["8080:80"]`, which number is the host's and which the container's?
9. What do `sync`, `sync+restart` and `rebuild` do in Compose watch?
10. What are Compose profiles for? Give two examples.
11. Why does `mongodb://localhost:27017` fail from the API's container?
12. What does a user-defined bridge network give you that the default bridge doesn't?
13. What does `internal: true` do to a network?
14. When would you use the `host` network driver, and what happens to published ports?
15. How does a container reach a server running on your own computer?
16. Name the three kinds of mounts and one use for each.
17. Why did task 03's notes disappear after `down` and `up`?
18. How do you back up a named volume without stopping Docker?
19. In `ghcr.io/acme/shop-api:1.4.0`, which part is the registry, the repository and the tag? Where does `node:26-alpine` come from?
20. What is the difference between a tag and a digest?
21. Why build images in CI rather than on a laptop?
:::

::: answers
1. The operating system's kernel: a container is an isolated process on the host's kernel; a VM boots its own.
2. An image is a read-only template (layers and settings); a container is a running (or stopped) instance of it with its own writable layer.
3. So that changing source code doesn't invalidate the cached install layer: dependencies reinstall only when the package files change.
4. In shell form, `sh` and npm run as PID 1 and `node` doesn't receive `SIGTERM`, so `docker stop` waits 10 seconds and kills it; use exec form, `CMD ["node", "src/server.js"]`.
5. Any three: Node.js, `node_modules`, the source code, the build tools and compilers, the npm cache.
6. Their values are saved in the image's settings and history (`docker history`, `docker inspect`), where anyone with the image can read them.
7. It waits until the dependency's health check passes, not just until its container has started.
8. `8080` is the host's port, `80` the container's (`HOST:CONTAINER`).
9. `sync` copies changed files into the container; `sync+restart` copies them and restarts the container; `rebuild` rebuilds the image and recreates the container.
10. Optional services that start only when their profile is enabled: a test runner (`--profile test`), a seeding job, admin tools such as a database UI.
11. Inside a container, `localhost` is the container itself, where nothing listens on 27017; use the service name, `mongodb://db:27017`.
12. Name resolution (containers find each other by name), isolation from containers on other networks, and attaching or detaching containers while they run.
13. It has no route to or from outside Docker: containers on it can talk to each other but can't reach the internet, and nothing outside can reach them.
14. For performance or programs that use many ports, on Linux (opt-in on Docker Desktop 4.34+); published ports are ignored because the container uses the host's network directly.
15. Through `host.docker.internal` on Docker Desktop; on Linux, add `--add-host=host.docker.internal:host-gateway`.
16. Named volume (a database's files), bind mount (a config file or source code from your computer), tmpfs (scratch files or secrets kept in memory).
17. The named volume was mounted on `/data`, but MongoDB writes to `/data/db`, which the image declares as an anonymous volume; `down` removed that container and its data was not in the named volume.
18. Run a throwaway container that mounts the volume and a host folder, and `tar` the volume into the folder; for a database, use its dump tool (`mongodump`) for a consistent copy.
19. Registry `ghcr.io`, namespace `acme`, repository `shop-api`, tag `1.4.0`; `node:26-alpine` is `docker.io/library/node:26-alpine`, an official image on Docker Hub.
20. A tag is a name that can be moved to another image; a digest is the content hash of one exact image and never changes.
21. CI builds from a known commit in a clean environment, after the tests pass, with the same steps every time, and pushes with credentials that never sit on a laptop.
:::

```slide
type: quiz
question: "The API in a container can't reach MongoDB at mongodb://localhost:27017. Why?"
options:
  - "MongoDB needs a published port"
  - "localhost is the API's own container"
  - "Containers can't use port 27017"
  - "The network must be host"
answer: 1
explain: "Use the service name (mongodb://db:27017); Docker's DNS resolves it on the shared network."
```

```slide
type: quiz
question: "Every small code change reinstalls all npm packages during the build. The fix?"
options:
  - "Use npm install instead of npm ci"
  - "Add node_modules to the image"
  - "Copy package*.json and install before copying the source"
  - "Disable BuildKit"
answer: 2
explain: "Layers are cached in order: the install stays cached until the package files change."
```

```slide
type: quiz
question: "docker stop always takes 10 seconds. What's the most likely cause?"
options:
  - "CMD in shell form, so node never gets SIGTERM"
  - "The image is too large"
  - "The health check is too slow"
  - "The container has no volume"
answer: 0
explain: "Exec form (CMD [\"node\", …]) makes node PID 1, so it receives the signal and exits at once."
```

```slide
type: quiz
question: "Which keeps the database reachable by the API but not by the web server or the internet?"
options:
  - "Publish 27017 on 127.0.0.1"
  - "Put db on the host network"
  - "A shared default network"
  - "db and api on an internal backend network; web on frontend only"
answer: 3
explain: "Services on different networks can't reach each other, and internal: true removes the route outside."
```

```slide
type: recap
items:
  - "Containers are isolated processes; images are layers plus settings; containers add a writable layer"
  - "Good Dockerfiles: pinned small bases, cache-friendly order, npm ci --omit=dev, multi-stage, USER node, exec form, HEALTHCHECK, no secrets"
  - "Compose: one file, health-ordered start, env from files, watch for development, profiles for tests and jobs"
  - "Networks: service names not localhost, publish only what's needed, internal networks for data"
  - "Volumes for data that must last, mounted at the right path; bind mounts for config; back up with a throwaway container"
  - "Registries: tags from Git, digests for exact images, built and pushed by CI"
notes: |
  Next course: Functional Documentation and Unit Testing. ShopLite's tests now run in CI with the same images students built today.
```
