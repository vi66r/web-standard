---
name: family-app
description: Implement a household feature spanning Notebook (hq-system), Calendar (calendar-system), or Taskboard (kinetic), including identity, realtime, offline behavior and cross-app links.
---

1. Name the owner of each fact. Taskboard owns work and completion, Calendar owns dates and scheduled blocks, Notebook owns documents and context. Preserve repository names, image names and table prefixes when changing display names.
2. Trace the existing Family Identity configuration, sign-in callback, token refresh and sign-out in the target. Kinetic and HQ expose public Vite build settings. Calendar returns public config through /api/config at runtime. Keep private tokens out of URLs, logs and static bundles.
3. Prefer a stable foreign resource ID or deep link. For example, a scheduled task stores the task reference alongside the block. Read its current title with the caller's permissions. If access is revoked, hide cached details and keep the independently owned block usable. Avoid a second editable task record.
4. Match the runtime. Kinetic uses Router with direct Supabase access and realtime. Dispose subscriptions on account or board changes and refetch on reconnect. HQ edits go through its existing Yjs provider and schema. Test with two clients and permission revocation. Calendar uses the Bun API. Preserve idempotent external IDs, sync cursors and deletion handling. Test daylight-saving boundaries and repeated delivery for schedule changes.
5. Check touch and keyboard behavior, long labels, pending writes, lost connectivity and account switching. Reuse local typography, theme and motion preferences. Do not introduce a new design system for one feature.
6. Run available unit, browser and isolated database tests. Report which service writes each field, what happens when a sibling is down and what remains unverified.
