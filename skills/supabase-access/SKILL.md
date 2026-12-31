---
name: supabase-access
description: Design or review Supabase reads, writes, SQL migrations, RLS, authentication and server-only credentials for the web apps.
---

Start by writing a small permission matrix for anonymous, owner, member and unrelated signed-in callers. Identify which app owns the table and inspect current grants, policies, migrations and session helpers.

## Choose the client

- Public content uses an anon client with a published-only SELECT policy. Select named columns, order deterministically and bound the result. A UI filter cannot enforce visibility.
- For user data, pass the caller's token to a request-scoped client and enforce RLS. For a separate Bun API verify the bearer with auth.getUser(token) before using its identity. Derive ownership from the verified user. Ignore client-supplied actor IDs.
- For a privileged job prefer a scoped role. A service-role key bypasses RLS. Keep it server-only, authorize the operation explicitly and isolate the client from sign-in flows. Disable persistence and refresh. Never call signIn or setSession on a shared admin client.
- Preserve local snake_case mappings at the boundary. Validate returned rows and avoid forwarding raw database errors or private columns.

## Change and prove

Use a new incremental migration with the existing app prefix. Review grants as well as RLS. Cover SELECT and DELETE with USING, INSERT with WITH CHECK and UPDATE with both. Test changing owner or space IDs. Check whether views or security-definer functions bypass the intended policy.

Exercise the matrix in an isolated database or rolled-back transaction. Verify allowed reads and writes, filtered rows, rejected inserts and zero affected rows on denied updates. Repeat with two parallel user sessions. Never replay a destructive baseline against existing data. Report untested policies and the rollback or forward repair plan.
