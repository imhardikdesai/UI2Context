import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The content script must be a single, dependency-free bundle (no runtime
// `import`) since it's injected via chrome.scripting.executeScript — hence
// library mode with a fixed IIFE output name instead of the normal HTML
// build used for the popup.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: false,
  // React's dev-mode checks (`process.env.NODE_ENV`) aren't stripped by
  // Vite's library-mode build the way they are for its normal app build —
  // content scripts have no `process` global, so left unreplaced this
  // throws "process is not defined" at runtime on injection.
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, "src/content/index.ts"),
      formats: ["iife"],
      name: "ContextSnapContent",
      fileName: () => "content.js",
    },
  },
});
