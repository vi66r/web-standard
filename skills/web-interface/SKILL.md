---
name: web-interface
description: Build accessible React forms and product-specific interfaces with Tailwind 4, Base UI, TanStack Form, Lucide and Zod.
---
Inspect adjacent screens for tokens, spacing, focus and responsive behavior. Keep product branding in CSS variables. Prefer semantic HTML and use Base UI for dialogs, menus and popovers that require focus management. Give icon-only buttons names and mark decorative Lucide icons hidden. Avoid global resets when integrating into an existing editor.

Use TanStack Form for interactive validation and submission. Validate with Zod again on the server. Associate errors with their fields, preserve input on failure, prevent duplicate submission and return focus after a modal closes. Use Luxon with an explicit zone for wall-clock scheduling. Prefer CSS transitions and respect reduced motion. Verify keyboard order, narrow screens and long labels.
