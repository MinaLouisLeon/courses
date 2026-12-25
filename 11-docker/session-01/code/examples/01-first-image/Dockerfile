# A first image: a base image, a working folder, the app's file, and the command to run.
FROM node:26-alpine

WORKDIR /app
COPY server.mjs .

ENV PORT=3000
EXPOSE 3000

CMD ["node", "server.mjs"]
