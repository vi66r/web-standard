FROM oven/bun:1.5.0 AS runtime
FROM node:26.15.1-bookworm-slim AS build
COPY --from=runtime /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
COPY . .
RUN --mount=type=secret,id=build_ca if [ -f /run/secrets/build_ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/build_ca; fi && bun run check
FROM runtime
WORKDIR /app
COPY --from=build /app/.output ./.output
ENV NODE_ENV=production PORT=3000
USER bun
EXPOSE 3000
CMD ["bun", ".output/server/index.mjs"]
