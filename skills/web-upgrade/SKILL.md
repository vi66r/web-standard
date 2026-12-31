---
name: web-upgrade
description: Compare a project with the web-standard release and migrate dependencies, runtime pins and generated project files.
---
Run bun starter/scripts/doctor.mjs ../target from a trusted kit checkout. Review target scripts and service profile before accepting changes. Record resolved lockfile versions, browser scenarios and rollback revision. Separate security patches from feature work.

Upgrade Start, Router, Vite, React plugin and adapter as a compatible set. Verify the resolved transitive server core against published advisories. Update package.json, version files, Docker stages and baseline together. Regenerate the lock with the pinned Bun, then verify a clean frozen install. Never copy a privileged environment, overwrite business code or replace custom service startup with the starter.

Generate a new sample, run check and browser tests and compare production behavior. Roll out to one app first and document exceptions before updating the rest.
