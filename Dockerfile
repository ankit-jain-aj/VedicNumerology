# Stage 1: Build React client
FROM node:20-alpine AS client-builder

WORKDIR /app/client

COPY client/package*.json ./
RUN npm install

COPY client/ ./
RUN npm run build

# Stage 2: Production server
FROM node:20-alpine

WORKDIR /app

# Copy server
COPY server/package*.json ./
RUN npm install --omit=dev

COPY server/ ./

# Copy built client into server/public
COPY --from=client-builder /app/client/build ./public

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["node", "src/index.js"]
