FROM node:20.20.2-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# live backend (no mock data): social, mail and Act 106 come from the API
ENV VITE_API_BASE_URL=/api/v1 VITE_USE_MOCKS=false VITE_SOCIAL_API=true VITE_MAIL_API=true
ARG VITE_SHIELD_APP_URL
RUN npx vite build

FROM nginx:1.30.6-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
