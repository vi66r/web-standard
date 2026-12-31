# Web standard 2.0.0

Use the pinned stack in scripts/baseline.json. Start from the nearest existing feature. Use the local skills for implementation, access control, household integrations and release checks. Do not select a new stack during feature work.

- Add file routes under src/routes. Keep route components thin. Put reusable business logic and tests outside the route tree. Use validated search params for shareable state and component state for temporary interaction.
- Use loader prefetch and TanStack Query for reusable server data. Scope each QueryClient to its router instance. Write through validated POST server functions. Resolve identity per request, enforce resource access and invalidate affected query keys and any route-owned data. Use .server.ts modules for private integrations. Avoid a second client cache until a measured need exists.
- Use Tailwind 4 and app-owned CSS variables. Keep visual identity local. Use the existing auth and database owner for each domain. Add incremental migrations with policy tests.
- Prefer platform APIs and installed dependencies. Pin added packages exactly. Change a core version through a separate baseline upgrade, with a compatibility test and rollback plan.
- Run bun run check before handoff. For interactive changes exercise the actual user journey and report browser coverage separately. Never edit generated routes or deploy as part of a feature check.
