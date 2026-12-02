# syntax=docker/dockerfile:1
# Next.js standalone build for Fly.io. Build-time values (SITE_URL, Umami, AdSense) come from [build.args] in
# fly.toml because they are baked into statically rendered pages; runtime secrets come from `fly secrets`.

FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@10.28.0 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG SITE_URL
ARG UMAMI_SCRIPT_URL
ARG UMAMI_WEBSITE_ID
ARG UMAMI_DOMAINS
ARG NEXT_PUBLIC_ADSENSE_CLIENT
ARG NEXT_PUBLIC_ADSENSE_SLOT_RAIL
ARG NEXT_PUBLIC_ADSENSE_SLOT_FOOTER
ARG NEXT_PUBLIC_ADSENSE_SLOT_MOBILE
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
COPY --from=build --chown=app:app /app/public ./public
USER app
EXPOSE 3000
CMD ["node", "server.js"]
