import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";

import Header from "../components/Header";

import appCss from "../styles.css?url";

import type { QueryClient } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";

interface MyRouterContext {
  queryClient: QueryClient;
}

function DevtoolsClientOnly() {
  const [devtools, setDevtools] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    // Only load devtools on client side in development. Use dynamic paths to avoid SSR bundling.
    if (typeof window !== 'undefined' && import.meta.env.DEV) {
      const rqd = '@tanstack/react-devtools';
      const rrd = '@tanstack/react-router-devtools';
      const qd = '../integrations/tanstack-query/devtools';
      Promise.all([
        import(/* @vite-ignore */ rqd),
        import(/* @vite-ignore */ rrd),
        import(/* @vite-ignore */ qd)
      ]).then(([reactDevtools, routerDevtools, queryDevtools]) => {
        const DevtoolsComponent = () => (
          <reactDevtools.TanstackDevtools
            config={{
              position: "bottom-left",
            }}
            plugins={[
              {
                name: "Tanstack Router",
                render: React.createElement(routerDevtools.TanStackRouterDevtoolsPanel),
              },
              queryDevtools.default,
            ]}
          />
        );
        setDevtools(() => DevtoolsComponent);
      }).catch(() => {
        // Silently fail if devtools can't be loaded
      });
    }
  }, []);

  return devtools ? React.createElement(devtools) : null;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Build Australia - Tracking Progress",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <footer className="border-t bg-background mt-16">
            <div className="container mx-auto px-4 py-8">
              <div className="text-center text-sm text-muted-foreground">
                <p>Building a better Australia through data-driven insights</p>
                <p className="mt-2">
                  Data sourced from Australian government agencies and research
                  institutions
                </p>
              </div>
            </div>
          </footer>
        </div>
        {process.env.NODE_ENV === 'development' && <DevtoolsClientOnly />}
        <Scripts />
      </body>
    </html>
  );
}
