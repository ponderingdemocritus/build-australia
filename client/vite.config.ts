import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

const config = defineConfig({
  plugins: [
    // this is the plugin that enables path aliases
    viteTsConfigPaths({
      projects: ["./tsconfig.json"],
    }),
    tailwindcss(),
    tanstackStart({
      customViteReactPlugin: true,
      target: "cloudflare-pages",
    }),
    viteReact(),
  ],
  server: {
    port: 3000,
    allowedHosts: true,
  },
  ssr: {
    // Exclude devtools from SSR build to prevent solid-js/web errors
    external: [
      "@tanstack/react-devtools",
      "@tanstack/react-router-devtools", 
      "@tanstack/react-query-devtools",
      "@tanstack/devtools"
    ],
  },
});

export default config;
