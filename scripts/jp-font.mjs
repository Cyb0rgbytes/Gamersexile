/* Makes app/fonts/jp-*.woff2: the site's two Japanese typefaces, cut down to
 * the characters its own Japanese labels use. The full faces come as ~120
 * slices per weight, and a page of short labels pulled about 40 of them.
 *
 * Run it after adding a Japanese label:  node scripts/jp-font.mjs
 * A character that is missing here still shows, from the full face.
 * Both typefaces are under the SIL Open Font License. */
import fs from "node:fs";
import path from "node:path";

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const files = [...["app", "components", "lib"].flatMap(walk).filter((f) => /\.tsx?$/.test(f)), ...walk("dictionaries/en")];
const text = files.map((f) => fs.readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "")).join("");
const glyphs = [...new Set(text.match(/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/g))].sort().join("");

const FACES = [
  ["jp-400", "Zen Kaku Gothic New", 400],
  ["jp-500", "Zen Kaku Gothic New", 500],
  ["jp-700", "Zen Kaku Gothic New", 700],
  ["jp-brush", "Yuji Boku", 400],
];
fs.mkdirSync("app/fonts", { recursive: true });
for (const [name, family, weight] of FACES) {
  const query = new URLSearchParams({ family: `${family}:wght@${weight}`, text: glyphs });
  // Google picks the file format by browser; this one gets WOFF2.
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`, { headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36" } })).text();
  const url = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('woff2'\)/.exec(css)?.[1];
  if (!url) throw new Error(`No WOFF2 for ${family} ${weight}`);
  const font = Buffer.from(await (await fetch(url)).arrayBuffer());
  fs.writeFileSync(`app/fonts/${name}.woff2`, font);
  console.log(`${name}.woff2  ${(font.length / 1024).toFixed(1)} KB  ${[...glyphs].length} characters`);
}
