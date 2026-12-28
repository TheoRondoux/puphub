FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


# Runtime: nginx serves the app and proxies /api to the back end.
FROM nginx:1.29-alpine AS production

# Address of puphub-back, without a path. Override it at run time.
ENV API_URL=http://puphub-back:8080

# The image fills in the environment variables of the templates on start.
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
