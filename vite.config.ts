import { defineConfig } from "vite";

// base "./" lets the build work on GitHub Pages (any sub-path) and itch.io zips.
export default defineConfig({
  base: "./",
  build: { chunkSizeWarningLimit: 1500 },
});
