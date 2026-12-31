---
name: tanstack-feature
description: Add or change a route, loader, server function or mutation in a React 19 TanStack Start or Router app. Use when implementing a page or tracing its data flow.
---

1. Read package.json, vite.config.ts, the router factory, root document and a sibling route. Identify Start versus Router alone. Match local file naming and aliases. For a new Start app use src/routes and ~/ for src. For Kinetic use src/client/routes. Leave generated route trees untouched.
2. Put shareable filters in validated search parameters. Parse path IDs before querying. Include search inputs in loaderDeps so changing a filter reloads the correct result. Keep short-lived interaction state in the component.
3. In Start, call a createServerFn from the loader. Use GET for reads and POST for changes. Validate input at the server boundary using the installed version's validator API. Import .server modules inside the handler. Resolve the actor per request and check the target resource before every write. Return a small serializable projection. In a Router SPA use its authenticated API or RLS client instead.
4. Keep the root document responsible for HeadContent, Scripts and global CSS. Put title and canonical metadata on public pages. Preserve existing admin layouts. Avoid window, local time and random values during initial SSR.
5. Distinguish empty lists, missing resources, denied access and failed loads. Use one queryOptions factory with a stable key per resource and scope. In Start SSR, create the QueryClient inside getRouter and integrate it with setupRouterSsrQueryIntegration. Load with ensureQueryData, read with useSuspenseQuery and invalidate matching query keys on mutation success. In a static Start SPA never ship a server function that needs an absent server runtime. Preserve form values on failure. Introduce another cache only for a demonstrated requirement.
6. Run the repo's tests, build and type check. Test a direct URL, client navigation, refresh, back navigation, invalid input and narrow viewport. For SSR verify meaningful HTML before hydration. Report the changed route, access rule and evidence.
