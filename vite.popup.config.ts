import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Builds popup.html into dist/ as a regular Vite HTML build (hashed assets
// are fine here — only manifest.json's reference to "popup.html" matters).
// This is the first of the three extension build passes, so it owns
// clearing dist/.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "popup.html"),
    },
  },
});
