# Task 01: make this Dockerfile pass every check:  node scripts/check.mjs tasks/01-dockerfile
# It builds and runs today, but it fails most of them. Read the checklist in README.md.
FROM node:26-alpine
COPY . /app
WORKDIR /app
RUN npm install
EXPOSE 3000
CMD npm start
