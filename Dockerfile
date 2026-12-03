FROM node:24-slim AS base
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./

# ---------- DEV ----------
FROM base AS dev
RUN npm install
COPY . .
RUN npx prisma generate
CMD ["npm", "run", "dev:docker"]

# ---------- PROD ----------
FROM base AS prod
ENV NODE_ENV=production
RUN npm ci --omit=dev
COPY . .
RUN npx prisma generate
USER node
CMD ["node", "src/main.js"]