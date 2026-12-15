import { existsSync, readFileSync } from "node:fs";
import { brotliCompressSync, gzipSync } from "node:zlib";

// Metro reads the ES module. It ships unminified (the app's bundler minifies), so the budget is
// generous against the raw text and tight enough to catch an accidentally bundled peer (react-native-svg
// alone is several times the whole entry). Raise it deliberately, in the same commit as the components
// that need it, and say why here.
//
// 0.5.0, 40 -> 48 kB: Metro does not tree-shake (an app that imports one component loads the whole
// entry), so the number is what every app pays; it is ~41 kB of unminified text, small next to an
// app's Hermes bundle. Splitting Combobox, the chat components and Menu (~6 kB gzip together) into
// subpath entries was weighed and rejected: the root has to keep exporting them until a major, so an
// app would still load them and only this file would look smaller, and the entries would import each
// other in a cycle. If a major ever drops them from the root, split them then.
const BUDGETS = { "build/index.mjs": 48_000 };
const OUTPUTS = [
  ...Object.keys(BUDGETS),
  "build/index.cjs",
  "build/index.d.ts",
];

const missing = OUTPUTS.filter((file) => !existsSync(file));
if (missing.length > 0) {
  console.error(
    `report-size: missing ${missing.join(", ")}; run "npm run build" first`
  );
  process.exit(1);
}

const kb = (bytes) => `${(bytes / 1000).toFixed(2)} kB`;
let over = false;
console.log("| File | Raw | Gzip | Brotli | Gzip budget |");
console.log("| --- | --- | --- | --- | --- |");
for (const file of OUTPUTS) {
  const content = readFileSync(file);
  const gzip = gzipSync(content, { level: 9 }).length;
  const budget = BUDGETS[file];
  console.log(
    `| \`${file}\` | ${kb(content.length)} | ${kb(gzip)} | ${kb(brotliCompressSync(content).length)} | ${budget === undefined ? "" : kb(budget)} |`
  );
  if (budget !== undefined && gzip > budget) {
    console.error(`${file}: ${kb(gzip)} gzip is over its ${kb(budget)} budget`);
    over = true;
  }
}
process.exit(over ? 1 : 0);
