// Static build for GitHub Pages. Lovable keeps using vite.config.ts.
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: path("./pages"),
  base: "./", // relative URLs, so any repository name works
  publicDir: path("./public"),
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path("./src") } },
  build: { outDir: path("./dist-pages"), emptyOutDir: true },
});
