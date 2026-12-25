# 02: a careless Dockerfile and a careful one

```bash
docker build -f Dockerfile.careless -t notes:careless .
docker build -t notes:careful .
docker image ls notes                         # compare the sizes
docker run --rm notes:careless id             # uid=0 (root)
docker run --rm notes:careful id              # uid=1000 (node)
docker run --rm notes:careless ls node_modules/.bin | grep eslint   # dev tools shipped to production
docker run --rm notes:careless ls -a          # .env, .git… whatever was in the folder

# Change src/server.js, then rebuild: the careful build reuses the "npm ci" layer (CACHED)
docker build -t notes:careful .

docker run -d --name notes -p 3003:3000 notes:careful
docker ps                                     # STATUS shows (healthy) after a few seconds
docker stop notes                             # stops at once: node gets SIGTERM and closes the server
docker rm notes
```
