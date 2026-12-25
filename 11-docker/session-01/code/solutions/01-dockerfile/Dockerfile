# Task 01, solution
FROM node:26-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# Dependencies first, in their own layer: rebuilt only when package*.json change (check 8)
FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

FROM base AS runtime
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
# Not root (check 2)
USER node
ENV PORT=3000
EXPOSE 3000
# Alpine has no curl: Node.js's own fetch does the request (check 6)
HEALTHCHECK --interval=5s --timeout=3s --start-period=5s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/health').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
# Exec form: node is PID 1 and receives SIGTERM from docker stop (checks 5 and 7)
CMD ["node", "src/server.js"]
