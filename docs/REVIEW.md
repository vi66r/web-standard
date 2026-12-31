> Historical v1 review before the security fixes and stable Start migration. See the root README and current baseline for new work.

# What to share across the six apps

**Start with one SSR starter and four engineering skills.** The most reusable unit is the path from a typed route through a server function to Supabase and back to rendered HTML. The three Start apps repeat the plumbing. The family apps contribute useful practices for access control, service boundaries, and testing.

## Evidence from the default branches

| Repository | Routing and runtime | What to carry forward |
| --- | --- | --- |
| [personal-site](https://github.com/vi66r/personal-site/blob/main/src/router.tsx) | Start, Nitro on Bun | Router factory, scroll restoration, missing page, [session isolation](https://github.com/vi66r/personal-site/blob/main/src/lib/supabase.ts) |
| [drtahina](https://github.com/vi66r/drtahina/blob/main/src/routes/__root.tsx) | Same Start shell | Document metadata and CSS links. [Uploads](https://github.com/vi66r/drtahina/blob/main/Dockerfile) require persistent storage only when enabled. |
| [atc-platform](https://github.com/vi66r/atc-platform/blob/main/vite.config.ts) | Same Start plugins, custom file exclusions | Keep the [auth provider](https://github.com/vi66r/atc-platform/blob/main/src/routes/__root.tsx), maps, 3D assets and local scan exclusions project-specific. |
| [kinetic](https://github.com/vi66r/kinetic/blob/main/CLAUDE.md) | Router SPA, [nginx](https://github.com/vi66r/kinetic/blob/main/Dockerfile), direct Supabase | Use RLS and authenticated realtime for shared interactive state. A useful second template if another static client appears. |
| [hq-system](https://github.com/vi66r/hq-system/blob/main/README.md) | React and Bun/Hocuspocus | Test role boundaries and collaboration reconnects. Keep Yjs and BlockNote local. |
| [calendar-system](https://github.com/vi66r/calendar-system/blob/main/server/index.ts) | React PWA and Bun API | Verify bearer identity, use a scoped database login and preserve caller permissions across apps. |

All six package manifests declare React 19, TypeScript, Vite 6 and Supabase JS. All six Dockerfiles install from a frozen Bun lock. Four use TanStack Router and Tailwind 4, including three using Start. Five declare Zod, with Calendar on v3. None declares React Query. The kit keeps router loaders as the initial cache boundary.

The three Start projects repeat the same [Vite plugin order](https://github.com/vi66r/drtahina/blob/main/vite.config.ts), generated route tree, root document and server Supabase helpers. Their tsr option failed type checking in the extracted project with Start 1.166.2. Defaults generated the same paths successfully. The kit uses the personal-site lock as a starting point, trims unrelated packages and adds Bun types.

## Where reuse stops

- **Content sites.** The two sites share Milkdown, CodeMirror, Markdown processing, seeding and photo storage. Extract those together when building the next editorial site. Their admin workflows and public designs can evolve separately.
- **Access.** The three Start helpers use privileged clients. The starter deliberately uses anonymous published reads with row-level security. Keep private data behind verified user permissions. Centralizing a privileged singleton would spread the risk of a session leaking across requests.
- **Operations.** Five repos have GHCR and Coolify in .github/workflows/deploy.yml. I could not verify that path for ATC. Use a common release checklist and bind secrets per app. Kinetic ships static dist, HQ and Calendar need their servers, and Start ships .output.
- **Existing apps.** Leave HQ and Calendar on their current routers and services. A shared template alone gives little reason to migrate. First reuse the skills on a real feature, then promote repeated code when two consumers need the same interface.

This is a source review of manifests, configs, containers, available docs, workflows and selected implementation files. Only the extracted starter was built and tested.
