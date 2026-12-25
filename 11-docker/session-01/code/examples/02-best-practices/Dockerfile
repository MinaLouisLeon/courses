# ✔ The same API, built with care. Compare with Dockerfile.careless.

# 1. A pinned, small base image (a major version tag; pin a digest for fully reproducible builds)
FROM node:26-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# 2. Dependencies in their own stage and layer: package files first, so this layer is reused until they change
FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# 3. The runtime image: only production dependencies and the source, owned by the unprivileged "node" user
FROM base AS runtime
LABEL org.opencontainers.image.title="notes-api" \
      org.opencontainers.image.source="https://github.com/your-org/notes-api"
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
USER node

ENV PORT=3000
EXPOSE 3000
# Docker (and Compose) mark the container unhealthy if this fails three times in a row
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/health').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]

# Exec form: node is PID 1 and receives SIGTERM directly
CMD ["node", "src/server.js"]
