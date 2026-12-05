// Runs the Astro CLI with its telemetry off, so building the docs sends nothing anywhere.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const cli = join(site, "node_modules", "astro", "bin", "astro.mjs");
const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  cwd: site,
  stdio: "inherit",
  env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" },
});
process.exit(result.status ?? 1);
