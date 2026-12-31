> Historical v1 review before the security fixes and stable Start migration. See the root README and current baseline for new work.

# Adoption snapshot

These are declared versions from the six reviewed manifests. Ranges may already resolve to the target in a lockfile. Verify before changing versions.

| App | React | Vite | TypeScript | Supabase JS | Start | Router | Zod | Tailwind |
|---|---|---|---|---|---|---|---|---|
| Baseline | 19.2.4 | 6.4.1 | 5.9.3 | 2.100.1 | 1.166.2 | 1.166.2 | 4.3.6 | 4.2.1 |
| drtahina | ^19.0.0 | ^6.4.1 | ^5.7.0 | ^2.100.1 | ^1.166.2 | ^1.166.2 | ^4.3.6 | ^4.1.0 |
| atc-platform | ^19.0.0 | ^6.4.1 | ^5.7.0 | ^2.100.1 | ^1.166.2 | ^1.166.2 | ^4.3.6 | ^4.1.0 |
| kinetic | ^19.0.0 | ^6.4.1 | ^5.7.0 | ^2.49.1 | — | ^1.114.3 | — | ^4.1.0 |
| hq-system | 19.2.4 | 6.4.1 | 5.9.3 | 2.100.1 | — | — | ^4.6.5 | — |
| calendar-system | ^19.0.0 | ^6.4.1 | ^5.7.0 | ^2.49.1 | — | — | ^3.24.0 | — |
| personal-site | ^19.0.0 | ^6.4.1 | ^5.7.0 | ^2.100.1 | ^1.166.2 | ^1.166.2 | ^4.3.6 | ^4.1.0 |

## Rollout in separate, reversible changes

1. **personal-site first.** Record its current resolved versions, render a public article and test an admin save in isolation. Introduce the version files, frozen check and CI in a branch. Preserve font loading, build stamp, immutable asset rules, photo volume and session isolation. Compare rendered metadata and response headers.
2. **drtahina and atc-platform.** Repeat the successful changes separately. Verify editor hydration and upload persistence for Tahina. Verify sign-in redirects, browser-only map rendering and file exclusions for ATC. Keep the existing workflows until replacement CI passes.
3. **kinetic.** Adopt the shared pins where compatible, scripts and tests. Keep nginx and Router SPA serving. Check nested reloads, two-user RLS, realtime reconnect and push delivery before changing Supabase JS or Router.
4. **hq-system and calendar-system.** Keep service entry points. Normalize tooling and the check command independently of routing. In HQ keep server type checks and verify concurrent editing, role changes and WebSocket reconnect. In Calendar isolate Zod 3 to 4 migration from runtime changes. Verify DST, worker retries and caller-scoped Taskboard reads.

Use the audit command to inventory differences. For existing services treat missing Start dependencies and different scripts as review items. Define a service-specific baseline for ongoing checks if a service remains separate. Never install unused packages just to satisfy the new-project checker.

Each change should list affected contracts, previous image, test evidence and accepted exceptions. Roll back through the previous image and lockfile. Keep schema migrations separate from tooling changes.
