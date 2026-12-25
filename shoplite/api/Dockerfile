# ShopLite's API. Built from ShopLite's root folder, because the seed reads ../data/products.json:
#   docker build -f api/Dockerfile -t shoplite-api .        (Compose does this for you)
# Node.js runs the TypeScript directly: no build step, so no build stage.

FROM node:26-alpine AS base
WORKDIR /app/api
ENV NODE_ENV=production

# Production dependencies only, cached until package*.json change
FROM base AS deps
COPY api/package.json api/package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# The test image: every dependency, the tests, and npm test as its command (docker compose run --rm api-test)
FROM base AS test
ENV NODE_ENV=test
COPY api/package.json api/package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY data /app/data
COPY api/ ./
CMD ["npm", "test"]

FROM base AS runtime
LABEL org.opencontainers.image.title="shoplite-api" \
      org.opencontainers.image.description="ShopLite's REST API (Node.js, Express, MongoDB)"
COPY --from=deps --chown=node:node /app/api/node_modules ./node_modules
COPY --chown=node:node data /app/data
COPY --chown=node:node api/package.json ./
COPY --chown=node:node api/src ./src
USER node
ENV PORT=4000
EXPOSE 4000
HEALTHCHECK --interval=10s --timeout=3s --start-period=15s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/api/health').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "src/server.ts"]
