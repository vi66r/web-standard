import type { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import css from "~/styles/app.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Field notes" },
      ],
      links: [{ rel: "stylesheet", href: css }],
    }),
    component: () => <Outlet />,
    shellComponent: ({ children }) => (
      <html lang="en">
        <head>
          <HeadContent />
        </head>
        <body>
          <main className="mx-auto max-w-2xl px-6 py-20">{children}</main>
          <Scripts />
        </body>
      </html>
    ),
    notFoundComponent: () => <a href="/">Page missing. Return to notes</a>,
    errorComponent: () => (
      <p role="alert">
        Notes are unavailable. <a href="/">Retry</a>
      </p>
    ),
  },
);
