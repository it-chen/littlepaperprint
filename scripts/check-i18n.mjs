#!/usr/bin/env node
/* check-i18n.mjs — strict-reviewer automation (v1.5, 2026-12-23)
 * Run after scripts/build-i18n.mjs. Fails (exit 1) on:
 *  - en pages with Chinese/Japanese residue above allowlist threshold
 *  - ja/zh pages missing kana/han body text (build failure smell)
 *  - missing canonical / hreflang alternates on generated pages
 *  - dead internal .html links inside zh/ja/en
 * Allowlist: pages whose subject matter legitimately contains the other
 * script (kana practice, hanzi grids, cross-language holiday cards).
 * Thresholds are han+kana character counts in visible text (scripts stripped).
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["zh", "ja", "en"];
// en residue ceilings (han+kana). Baseline measured 2026-12-23 after v1.5 fix;
// keep tight so new residue trips the check. Raise only with a reason in AGENTS.md.
const EN_CEILING = {
  "index.html": 40, "japanese.html": 420, "tianzige.html": 60,
  "pinyin-tianzige.html": 60, "calendar.html": 40,
  "calendar-china-2027.html": 60, "calendar-japan-2027.html": 40,
  "calendar-taiwan-2027.html": 40, "calendar-us-2027.html": 190,
  "passport.html": 60, "weekly.html": 60, "coloring.html": 40,
  "flashcards.html": 40,
};
const EN_DEFAULT_CEILING = 25;

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");
}
const count = (s, re) => (s.match(re) || []).length;

let failures = 0;
const fail = (msg) => { failures++; console.log("FAIL " + msg); };

for (const lang of LANGS) {
  const dir = join(root, lang);
  const files = readdirSync(dir).filter((f) => f.endsWith(".html")).sort();
  for (const file of files) {
    const html = readFileSync(join(dir, file), "utf8");
    const text = visibleText(html);
    const han = count(text, /[\u4e00-\u9fff]/g);
    const kana = count(text, /[\u3040-\u30ff]/g);
    if (lang === "en") {
      const ceiling = EN_CEILING[file] ?? EN_DEFAULT_CEILING;
      if (han + kana > ceiling)
        fail(`en/${file}: han+kana=${han + kana} > ceiling ${ceiling} (i18n residue?)`);
    }
    if (lang === "ja" && kana < 30) fail(`ja/${file}: kana=${kana} suspiciously low`);
    if (lang === "zh" && han < 80) fail(`zh/${file}: han=${han} suspiciously low`);
    if (!html.includes('rel="canonical"')) fail(`${lang}/${file}: missing canonical`);
    for (const alt of ["zh", "ja", "en", "x-default"])
      if (!html.includes(`hreflang="${alt}"`)) fail(`${lang}/${file}: missing hreflang ${alt}`);
    for (const m of html.matchAll(/href="([a-z0-9-]+\.html)(?:[?#][^"]*)?"/g))
      if (!existsSync(join(dir, m[1]))) fail(`${lang}/${file}: dead link ${m[1]}`);
  }
  console.log(`${lang}: ${files.length} pages checked`);
}
console.log(failures ? `\n${failures} failure(s)` : "\nAll i18n checks passed");
process.exit(failures ? 1 : 0);
