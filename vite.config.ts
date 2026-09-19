import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Dev/preview playground for iterating on the ContextSnap selection +
// extraction UI against static sample fixtures, without reloading the
// unpacked extension on every change. Not part of the shipped extension —
// see vite.popup/content/background.config.ts + scripts/build-extension.mjs
// for that.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
  build: {
    // Kept separate from dist/ so `npm run build` (playground) and
    // `npm run build:extension` never clobber each other's output.
    outDir: "dist-playground",
  },
});
