# Two stages: build with Node.js, serve with nginx. The final image has the built files and nginx, nothing else.

# Stage 1: build
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
# Build-time settings: docker build --build-arg APP_TITLE="ShopLite" .
ARG APP_TITLE="Static site"
ARG BUILT_AT="unknown"
RUN VITE_APP_TITLE="$APP_TITLE" VITE_BUILT_AT="$BUILT_AT" npm run build

# Stage 2: serve
FROM nginx:1.30-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s CMD wget -q --spider http://127.0.0.1/ || exit 1
