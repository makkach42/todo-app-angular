FROM node:22-alpine
WORKDIR /frontend

COPY package*.json ./
RUN npm ci

COPY angular.json tsconfig*.json .postcssrc.json ./
COPY src ./src
COPY public ./public

CMD ["npx", "ng", "serve", "--host", "0.0.0.0"]