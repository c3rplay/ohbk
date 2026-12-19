import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",
  base: "/ohbk/",
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
  build: {
    outDir: "docs",
    assetsInlineLimit: 0,
  },
});
