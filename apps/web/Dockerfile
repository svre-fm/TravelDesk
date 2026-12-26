FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY default.conf.template /etc/nginx/templates/
COPY --from=build /app/dist /usr/share/nginx/html