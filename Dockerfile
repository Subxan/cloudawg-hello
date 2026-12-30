FROM node:24-alpine
WORKDIR /app
COPY server.js package.json ./
USER node
CMD ["node", "server.js"]
