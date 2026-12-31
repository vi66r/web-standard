---
name: web-release
description: Validate Bun and Vite builds, Docker images, environment boundaries and GHCR to Coolify releases for Start, static and Bun service deployments.
---

Read package scripts, lockfile, Dockerfile, ignore rules and actual workflow before choosing commands. A release review ends with a plan unless deployment is requested.

1. Install with bun install --frozen-lockfile in a clean tree using the image's Bun version. Run available unit tests and browser or database checks with isolated fixtures. For the starter use bun run check. Route generation must precede standalone tsc in a fresh Start checkout.
2. Classify every setting as public build input or server runtime input. VITE_ values are public. Check Docker context exclusions and inspect emitted public assets for accidental credential references. Never print secret values.
3. Exercise the production artifact locally. Start uses Bun and .output/server/index.mjs. Verify rendered HTML, a missing path and hashed assets. Static nginx needs dist, security headers and direct navigation to a nested route. Bun services need server code and production dependencies. Probe /health and an authenticated endpoint without credentials. Check WebSocket upgrades for collaboration.
4. Confirm the runtime user, port and writable mounts. For photo uploads test persistence across replacement. Confirm the SPA fallback does not turn missing assets into HTML.
5. For a requested release, verify registry target, immutable revision, configured Coolify application and previous healthy image. Check schema compatibility before rollout. Follow the repository workflow and verify the running revision after health and functional checks. On failure restore a compatible previous image. Handle data changes separately.
6. Report exact checks, failures, skipped steps and rollback target. Distinguish a locally built bundle from a tested image and a live deployment.
