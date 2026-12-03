import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { outDir: "docs", emptyOutDir: true },
  test: { environment: "jsdom", setupFiles: "./src/test-setup.js" },
});
