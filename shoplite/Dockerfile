# ShopLite's web front end. Stages:
#   dev      the Vite dev server (compose.dev.yaml)
#   build    type-check and build the app
#   runtime  nginx serving the built files and proxying /api/ (compose.yaml, production)

FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS dev
COPY . .
ENV API_PROXY_TARGET=http://api:4000
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

FROM deps AS build
COPY . .
# VITE_ variables are built into the JavaScript: settings, never secrets
ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL VITE_API_MOCK=false
RUN npm run build

FROM nginx:1.30-alpine AS runtime
LABEL org.opencontainers.image.title="shoplite-web"
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s CMD wget -q --spider http://127.0.0.1/ || exit 1
