---
name: web-testing
description: Validate a feature or migration using Biome, Vitest, Bun service tests and Playwright against the production artifact.
---
Start with the user-visible failure. Add a small deterministic regression test near the feature. Freeze time and control time zone for dates, and create a new QueryClient per test with retries disabled. Check empty, denied, stale and retry states. Keep Bun runtime tests for Bun-only APIs.

Run bun run check before bun run test:browser. The starter uses sample mode with both Supabase variables absent. Test the built bundle, capture page errors, and exercise refresh and browser navigation. For a custom Bun service, serve its static client with production CSP and host metadata. Confirm that page links, editor state and sign-out still work. Repeat authenticated workflows only with isolated test identities. State what was skipped.
