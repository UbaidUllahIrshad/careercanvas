# Stage 1
FROM node:20-alpine AS dependencies

WORKDIR /app 

COPY package*.json ./   
COPY prisma ./prisma/

RUN npm ci
RUN npx prisma generate
RUN npm prune --omit=dev

# Stage 2
FROM  node:20-alpine as prod

WORKDIR /app

ENV NODE_ENV=production

COPY  --from=dependencies /app/node_modules ./node_modules

COPY  . .

EXPOSE 5000

CMD [ "node","server.js" ]





