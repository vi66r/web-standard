# Web standard 2.0.1

Use Bun 1.5.0 and Node 26.15.1. Start from a clean checkout.

```sh
bun create.mjs ../my-app
cd ../my-app
bun run check
bun run dev
```

The generator requires a new directory and includes seven local skills, AGENTS.md, Docker and GitHub Actions. See [the sample](starter/README.md) for optional Supabase and [the pinned baseline](starter/scripts/baseline.json) for versions. No credentials are needed for the sample.

## Architecture

React 19 and TanStack Start run on Vite 8 with the Nitro Bun preset. File routes prefetch TanStack Query data. Each SSR router owns a separate cache. Use server functions for private work, validate inputs with Zod and keep user data behind RLS. Generate database types from each project's own isolated schema. Public sample reads use an anonymous key.

Use Tailwind 4 and product-owned CSS variables, Base UI primitives, Lucide, TanStack Form and Luxon. Keep local interactions in React and shareable navigation in the URL. Add Zustand or Motion only for a concrete need. The seven [skills](skills) cover features, UI, Supabase access, family integrations, testing, releases and upgrades.

[Notebook](https://github.com/vi66r/hq-system) exercises the service profile. Start emits a static SPA shell, the custom Bun service handles HTTP and WebSockets, and Query manages space membership. Preserve server ownership of authentication, collaboration and gateway traffic. Omit Nitro and SSR-specific Query integration in that profile.

## Verification and upgrades

Run bun run check for drift, frozen install, Biome, Vitest, production build and TypeScript. Install a Playwright browser with bun x playwright install chromium and run bun run test:browser after building. CHROMIUM_PATH can select a local browser. Build with docker build -t web-app . inside the generated app. The container exposes port 3000. Release separately through the app's GHCR and Coolify configuration.

Use bun starter/scripts/doctor.mjs ../my-app from the kit to compare core dependencies, scripts, lockfile presence and toolchain pins. Product additions are allowed. The local doctor uses the app snapshot and checks actual runtime versions. Review intentional service differences before applying changes.

Review dependency upgrades monthly and security advisories immediately. Update the manifest, lockfile, version files, baseline, CI and Docker together. Verify a generated sample and a pilot app, then release a versioned commit. Use the previous revision and lockfile for rollback. Image tags are versioned, not digest-pinned. Renovate requires separate GitHub installation.

## Dependency audit

CI runs Bun 1.5.0 against the full lockfile before the Docker build on pushes, pull requests and Mondays at 06:17 UTC. Any reported severity fails the check. Run `bun audit --audit-level=low` in the app directory to reproduce it. Review fixes, commit the updated lockfile and rerun the build. A weekly run can flag new advisories without any code changes.
