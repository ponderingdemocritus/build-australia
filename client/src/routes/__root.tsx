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
        <div className="min-h-screen flex flex-col overflow-x-hidden">
          <Header />
          <main className="flex-1">{children}</main>
          <footer className="border-t bg-muted/30 mt-16">
            <div className="container mx-auto px-6 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* About */}
                <div className="md:col-span-2">
                  <h3 className="font-semibold mb-4">Build Australia</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    A movement to reignite Australian industry, excellence, and ambition. 
                    We exist to ensure our luck persists for generations to come.
                  </p>
                </div>
                
                {/* Navigation */}
                <div>
                  <h4 className="font-semibold mb-4 text-sm">Navigation</h4>
                  <div className="space-y-2 text-sm">
                    <a href="/home" className="block text-muted-foreground hover:text-foreground transition-colors">Home</a>
                    <a href="/manifesto" className="block text-muted-foreground hover:text-foreground transition-colors">Manifesto</a>
                    <a href="/projects" className="block text-muted-foreground hover:text-foreground transition-colors">Projects</a>
                    <a href="/about" className="block text-muted-foreground hover:text-foreground transition-colors">About</a>
                    <a href="/newsletter" className="block text-muted-foreground hover:text-foreground transition-colors">Newsletter</a>
                  </div>
                </div>
                
                {/* Social */}
                <div>
                  <h4 className="font-semibold mb-4 text-sm">Follow Us</h4>
                  <div className="space-y-2 text-sm">
                    <a href="https://linkedin.com/company/build-australia" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
                    <a href="https://x.com/buildaustralia" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-foreground transition-colors">X (Twitter)</a>
                    <a href="https://instagram.com/buildaustralia" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-6 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                <p>© 2025 Build Australia. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                  <a href="/newsletter" className="hover:text-foreground transition-colors">Contact</a>
                  <button className="hover:text-foreground transition-colors">Privacy</button>
                </div>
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
