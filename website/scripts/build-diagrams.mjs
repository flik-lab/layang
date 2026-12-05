// Builds the live architecture diagrams from ../architecture with Farchi.
// Farchi is not public, so CI cannot run this: run it locally after changing architecture/
// and commit public/diagrams/architecture.html. The binary comes from FARCHI_BIN or PATH.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workspace = resolve(site, "..", "architecture");
const out = join(site, "public", "diagrams");
const bin = process.env.FARCHI_BIN || "farchi";

const run = (args) => execFileSync(bin, args, { stdio: ["ignore", "inherit", "inherit"] });

mkdirSync(out, { recursive: true });
run(["check", workspace]);
run(["build", workspace, "-o", join(out, "architecture.html")]);
console.log("diagram: public/diagrams/architecture.html");
