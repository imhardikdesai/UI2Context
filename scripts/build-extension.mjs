import { execFileSync } from "node:child_process";
import { copyFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { generateIcons } from "./generate-icons.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

rmSync(dist, { recursive: true, force: true });

function build(config) {
  execFileSync("npx", ["vite", "build", "--config", config], { stdio: "inherit", cwd: root });
}

build("vite.popup.config.ts");
build("vite.content.config.ts");
build("vite.background.config.ts");

copyFileSync(path.join(root, "src/manifest.json"), path.join(dist, "manifest.json"));
generateIcons(path.join(dist, "icons"));

console.log("\nExtension build complete → dist/");
