# Stage 1: Build static assets
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

# Optional build-time LCEN legal notice & editorial contact overrides
ARG VITE_LEGAL_PUBLISHER_STATUS
ARG VITE_LEGAL_PUBLISHER_NAME
ARG VITE_LEGAL_EDITORIAL_EMAIL
ARG VITE_LEGAL_HOST_NAME
ARG VITE_LEGAL_HOST_ADDRESS
ARG VITE_LEGAL_HOST_CONTACT
ARG VITE_LEGAL_PUBLICATION_DIRECTOR

ENV VITE_LEGAL_PUBLISHER_STATUS=$VITE_LEGAL_PUBLISHER_STATUS \
    VITE_LEGAL_PUBLISHER_NAME=$VITE_LEGAL_PUBLISHER_NAME \
    VITE_LEGAL_EDITORIAL_EMAIL=$VITE_LEGAL_EDITORIAL_EMAIL \
    VITE_LEGAL_HOST_NAME=$VITE_LEGAL_HOST_NAME \
    VITE_LEGAL_HOST_ADDRESS=$VITE_LEGAL_HOST_ADDRESS \
    VITE_LEGAL_HOST_CONTACT=$VITE_LEGAL_HOST_CONTACT \
    VITE_LEGAL_PUBLICATION_DIRECTOR=$VITE_LEGAL_PUBLICATION_DIRECTOR

RUN npm run build

# Stage 2: Serve with minimal nginx (ARM64/x86_64 compatible, <15 MB RAM)
FROM nginx:alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
