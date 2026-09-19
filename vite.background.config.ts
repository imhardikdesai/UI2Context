import { defineConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// MV3 service workers may be declared with "type": "module" in the
// manifest, so this can stay a plain ES module build (no react needed here).
export default defineConfig({
  publicDir: false,
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, "src/background/service-worker.ts"),
      formats: ["es"],
      fileName: () => "background.js",
    },
  },
});
