#!/usr/bin/env node
/**
 * Stage the production build into the Dreamweaver site folder for the
 * Fullerton faculty server.
 *
 * Deploys go through Dreamweaver's "Put", which can only upload files it can
 * see in its own local site folder. So `npm run deploy` builds to dist/ and
 * mirrors dist/ into the faculty-site mirror:
 *
 *   .../My Drive/Sites/www-fc-staff-graves/personal-finance/
 *
 * which publishes to https://ggraves.faculty.fullcoll.edu/personal-finance/
 *
 * The faculty mirror is a sibling of this project inside the Sites folder, so
 * we resolve it relative to this script rather than hard-coding a home path.
 *
 * Two rules this script enforces:
 *   1. Stale hashed assets are cleared before each copy (Vite renames them
 *      every build, so old ones would pile up on the server forever).
 *   2. Only the personal-finance/ folder is touched — never its siblings.
 */
import { cp, mkdir, rm, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, "..");
const dist = join(projectRoot, "dist");

// The faculty-site mirror is a sibling of this project: Sites/www-fc-staff-graves
const SITE = resolve(projectRoot, "..", "www-fc-staff-graves");
const FOLDER = "personal-finance";
const TARGET = join(SITE, FOLDER);

function bail(message) {
  console.error(`\n  ✗ ${message}\n`);
  process.exit(1);
}

if (!existsSync(dist)) {
  bail("No dist/ folder. Run `npm run build` first.");
}
if (!existsSync(SITE)) {
  bail(
    `Faculty site folder not found:\n    ${SITE}\n` +
      "  Check that Google Drive is mounted and the Sites folder is synced.",
  );
}

// Clear stale hashed assets, but leave anything else in the folder in place.
const assetsDir = join(TARGET, "assets");
if (existsSync(assetsDir)) {
  await rm(assetsDir, { recursive: true, force: true });
}
await mkdir(TARGET, { recursive: true });
await cp(dist, TARGET, { recursive: true });

async function summarize(dir, prefix = "") {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".DS_Store") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await summarize(full, `${prefix}${entry.name}/`)));
    } else {
      const { size } = await stat(full);
      out.push(`${prefix}${entry.name}  ${(size / 1024).toFixed(1)} kB`);
    }
  }
  return out;
}

const files = await summarize(TARGET);

console.log(`\n  Staged ${files.length} files into:`);
console.log(`    ${TARGET}\n`);
for (const f of files) console.log(`    ${f}`);
console.log(`
  Next, in Dreamweaver:
    1. Select the "${FOLDER}" folder in the Files panel.
    2. Put (Cmd+Shift+U). It uploads the folder and its contents.
    3. Open https://ggraves.faculty.fullcoll.edu/${FOLDER}/ to check.
`);
