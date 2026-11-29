// Generates resized WebP copies of every site photo at build time:
//   public/images/w/<width>/<path>.webp   (widths 384, 640, 1080, 1920)
// The site serves these as plain static files (see src/lib/image-loader.ts), so it does not depend on
// Vercel's image optimizer. Runs automatically before `npm run dev` and `npm run build`.
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/images");
const OUT = path.join(ROOT, "w");
const WIDTHS = [384, 640, 1080, 1920];
const SKIP_DIRS = new Set(["w", "gallery", "og"]);
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) yield* walk(p); }
    else if (EXT.has(path.extname(e.name).toLowerCase()) && !e.name.startsWith("nomad-logo")) yield p;
  }
}

const mtime = async (p) => { try { return (await fs.stat(p)).mtimeMs; } catch { return 0; } };
let made = 0, skipped = 0, failed = 0;
const jobs = [];
for await (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  const srcTime = await mtime(file);
  for (const w of WIDTHS) {
    const out = path.join(OUT, String(w), rel + ".webp");
    if ((await mtime(out)) > srcTime) { skipped++; continue; }
    jobs.push({ file, out, w });
  }
}
const run = async ({ file, out, w }) => {
  try {
    await fs.mkdir(path.dirname(out), { recursive: true });
    await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: w >= 1920 ? 70 : 74 }).toFile(out);
    made++;
  } catch (err) { failed++; console.warn("variant failed:", file, w, err.message); }
};
const queue = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = queue.shift()); ) await run(j); }));
console.log(`image variants: ${made} made, ${skipped} up to date, ${failed} failed`);
