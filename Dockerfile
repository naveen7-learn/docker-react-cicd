# syntax=docker/dockerfile:1.7

FROM node:20-alpine AS build

WORKDIR /app

# Build-time variables for Vite must start with VITE_.
ARG VITE_APP_TITLE=Production React Docker App
ARG VITE_API_BASE_URL=https://api.example.com
ENV VITE_APP_TITLE=$VITE_APP_TITLE
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
