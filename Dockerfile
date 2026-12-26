FROM oven/bun:1-alpine AS builder

ARG SITE_URL

WORKDIR /app

RUN apk add --no-cache nodejs

COPY package.json bun.lock ./
COPY nuxt.config.ts drizzle.config.ts ./

ENV NITRO_PRESET=bun
ENV NUXT_PUBLIC_SITE_URL=$SITE_URL

RUN bun install --frozen-lockfile --ignore-scripts

COPY . .

RUN node ./node_modules/nuxt/bin/nuxt.mjs prepare && node ./node_modules/nuxt/bin/nuxt.mjs build

FROM oven/bun:1-alpine AS runner

ARG VERSION
ARG BUILD_TIME

WORKDIR /app

COPY --from=builder /app/.output ./.output

ENV NODE_ENV=production
ENV NUXT_PUBLIC_META_VERSION=$VERSION
ENV NUXT_PUBLIC_META_BUILD_TIME=$BUILD_TIME

EXPOSE 3000

ENTRYPOINT ["bun", ".output/server/index.mjs"]