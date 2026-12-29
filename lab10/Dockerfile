# syntax=docker/dockerfile:1
ARG NODE_VERSION=22
FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production
WORKDIR /usr/src/app

# Copy the package files first so this layer is cached until they change
COPY package*.json ./
RUN npm ci --omit=dev

# Run as the non-root user that comes with the image
USER node

COPY . .

EXPOSE 5000
CMD ["node", "server.js"]
