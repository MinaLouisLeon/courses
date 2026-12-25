# 03: a multi-stage build

```bash
docker build -t static-site --build-arg APP_TITLE="Multi-stage" --build-arg BUILT_AT="$(date -u +%FT%TZ)" .
docker run -d --name site -p 3004:80 static-site     # http://localhost:3004 and http://localhost:3004/products/lamp
docker image ls static-site                          # small: no Node.js, no node_modules
docker run --rm static-site ls /usr/share/nginx/html
docker build --target build -t static-site:build .   # stop at the first stage: useful for debugging
docker rm -f site
```

On Windows PowerShell, replace `$(date -u +%FT%TZ)` with `$(Get-Date -Format o)`.
