#!/usr/bin/env node
/* check-i18n.mjs — strict-reviewer automation (v1.5 -> v2.9.1, 2027-01-02)
 * Run after scripts/build-i18n.mjs. Fails (exit 1) on:
 *  - zh/ja/en directory file-list mismatch
 *  - en pages with Chinese/Japanese residue above allowlist threshold
 *  - ja/zh pages missing kana/han body text or containing large untranslated EN blocks
 *  - zh/ja pages with English-only <h1>, <summary>, or FAQPage JSON-LD questions
 *  - en pages with CJK inside FAQPage JSON-LD questions
 *  - invalid JSON-LD or raw HTML entities inside JSON-LD
 *  - CJK leaks in en/ placeholder/title/aria-label (except allowlisted examples)
 *  - Simplified-Chinese-only chars in ja/ placeholder/title/aria-label
 *  - Japanese kana inside zh/ <nav>
 *  - missing canonical / hreflang alternates on generated pages
 *  - dead internal .html links inside zh/ja/en
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["zh", "ja", "en"];

// en residue ceilings (han+kana in visible text, scripts/style stripped).
// Keep tight so new residue trips the check. Raise only with a reason in AGENTS.md.
const EN_CEILING = {
  "index.html": 35, "japanese.html": 15, "tianzige.html": 25,
  "pinyin-tianzige.html": 35, "calendar.html": 20,
  "calendar-china-2027.html": 20, "calendar-japan-2027.html": 15,
  "calendar-taiwan-2027.html": 15, "calendar-us-2027.html": 12,
  "passport.html": 35, "weekly.html": 30, "coloring.html": 15,
  "flashcards.html": 15,
};
const EN_DEFAULT_CEILING = 18;

// Strictly Simplified-Chinese-only characters (not Japanese shinjitai).
const STRICT_SIMP_RE = /[这为个们发时页纸练习选项费设备请输欢关隐许愿张宽竖单颜边标题级带购紧络书词涂惯节调拼错误网站浏览复链击钮默认动适应预签课红护册给从让对还经过进运块种样现实读说话语汉笔顺齐岁孩妈爸师园龄盒柜找勾栏简统计总约满剩导显开闭启续终结帮议详细净轻软绿黑浓阴阳农历庆纪诞圣乐贺奖赞评测体验证订阅邮码脑键盘缩剪叠撕绘艺钟闹饭鱼鸡盐酱鲜锅筷篮皂裤袜鞋镜钥墙电风气云热车飞铁桥馆厅间门锁]/g;
const CJK_RE = /[\u4e00-\u9fff\u3040-\u30fa\u30fc-\u30ff]/;
const KANA_RE = /[\u3040-\u30fa\u30fc-\u30ff]/;
const RAW_ENTITY_RE = /&(?:amp|lt|gt|quot|apos|nbsp|#\d+|#x[0-9a-fA-F]+);/;

// Intentional multilingual examples allowed inside en/ form placeholder attributes.
const EN_ATTR_ALLOWLIST = {
  "kindergarten.html": ["e.g. Emma / ゆい / 小明", "e.g. trains / ねこ / 恐龙"],
  "passport.html": ["e.g. Emma / ゆい / 小明"],
  "weekly.html": ["e.g. Emma / ゆい / 小明"],
  "name-tracing.html": ["やまだ はな"],
};

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
}
function bodyContent(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
}
const count = (s, re) => (s.match(re) || []).length;

let failures = 0;
const fail = (msg) => { failures++; console.log("FAIL " + msg); };

const fileLists = {};
for (const lang of LANGS) {
  fileLists[lang] = readdirSync(join(root, lang)).filter((f) => f.endsWith(".html")).sort();
}
const baseSet = JSON.stringify(fileLists.zh);
for (const lang of LANGS) {
  if (JSON.stringify(fileLists[lang]) !== baseSet) {
    fail(`file parity mismatch: ${lang}/ (${fileLists[lang].length}) != zh/ (${fileLists.zh.length})`);
  }
}

const printCounts = process.argv.includes("--counts");
for (const lang of LANGS) {
  const dir = join(root, lang);
  const files = fileLists[lang];
  for (const file of files) {
    const html = readFileSync(join(dir, file), "utf8");
    const text = visibleText(html);
    const body = bodyContent(html);
    const han = count(text, /[\u4e00-\u9fff]/g);
    const kana = count(text, /[\u3040-\u30fa\u30fc-\u30ff]/g);

    if (lang === "en") {
      const ceiling = EN_CEILING[file] ?? EN_DEFAULT_CEILING;
      if (printCounts) console.log(`  en/${file}: ${han + kana} (ceiling ${ceiling})`);
      if (han + kana > ceiling)
        fail(`en/${file}: han+kana=${han + kana} > ceiling ${ceiling} (i18n residue?)`);
    }
    if (lang === "ja" && kana < 30) fail(`ja/${file}: kana=${kana} suspiciously low`);
    if (lang === "zh" && han < 80) fail(`zh/${file}: han=${han} suspiciously low`);

    // Untranslated English body block check in zh/ and ja/
    if (lang === "zh" || lang === "ja") {
      const plainBody = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const enWords = count(plainBody, /[A-Za-z]{3,}/g);
      const cjkChars = count(plainBody, /[\u4e00-\u9fff\u3040-\u30fa\u30fc-\u30ff]/g);
      if (enWords > cjkChars * 0.4) {
        fail(`${lang}/${file}: enWords=${enWords} > 0.4 * cjkChars=${cjkChars} (untranslated English block?)`);
      }
      // Check H1 and FAQ <summary> contain CJK
      for (const m of body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)) {
        const h1Text = m[1].replace(/<[^>]+>/g, "").trim();
        if (h1Text && !CJK_RE.test(h1Text)) {
          fail(`${lang}/${file}: <h1> has no CJK: "${h1Text.slice(0, 60)}"`);
        }
      }
      for (const m of body.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)) {
        const sText = m[1].replace(/<[^>]+>/g, "").trim();
        if (sText && !CJK_RE.test(sText)) {
          fail(`${lang}/${file}: <summary> has no CJK: "${sText.slice(0, 60)}"`);
        }
      }
    }

    // Check zh/ <nav> has no Japanese kana
    if (lang === "zh") {
      const navMatch = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
      if (navMatch) {
        const navText = navMatch[1].replace(/<[^>]+>/g, " ");
        if (KANA_RE.test(navText)) {
          fail(`zh/${file}: <nav> contains Japanese kana: "${navText.match(/[^\s]*[\u3040-\u30fa\u30fc-\u30ff][^\s]*/)?.[0]}"`);
        }
      }
    }

    // Attribute leak checks (placeholder, title, aria-label) outside header/footer/scripts
    for (const m of body.matchAll(/\b(placeholder|title|aria-label)="([^"]*)"/g)) {
      const [, attr, val] = m;
      if (lang === "en" && CJK_RE.test(val)) {
        const allowed = EN_ATTR_ALLOWLIST[file] || [];
        if (!allowed.includes(val)) {
          fail(`en/${file}: @${attr} contains CJK: "${val.slice(0, 70)}"`);
        }
      }
      if (lang === "ja") {
        const clean = val.replace(/拼音|田字格|米字格|回宫格|回宮格|声母|韵母|调休|春节|端午|中秋|清明|国庆|元旦|劳动节/g, "");
        const simp = clean.match(STRICT_SIMP_RE);
        if (simp) {
          fail(`ja/${file}: @${attr} contains Simplified Chinese [${[...new Set(simp)].join("")}]: "${val.slice(0, 70)}"`);
        }
      }
    }

    // JSON-LD validity, raw HTML entity check, and FAQ question language check
    for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      const raw = m[1];
      let obj;
      try {
        obj = JSON.parse(raw);
      } catch (e) {
        fail(`${lang}/${file}: invalid JSON-LD (${e.message})`);
        continue;
      }
      if (RAW_ENTITY_RE.test(raw)) {
        fail(`${lang}/${file}: JSON-LD contains raw HTML entity: ${raw.match(RAW_ENTITY_RE)?.[0]}`);
      }
      if (obj && obj["@type"] === "FAQPage" && Array.isArray(obj.mainEntity)) {
        for (const q of obj.mainEntity) {
          const name = String(q?.name || "");
          if ((lang === "zh" || lang === "ja") && name && !CJK_RE.test(name)) {
            fail(`${lang}/${file}: FAQPage JSON-LD question has no CJK: "${name.slice(0, 60)}"`);
          }
          if (lang === "en" && CJK_RE.test(name)) {
            fail(`en/${file}: FAQPage JSON-LD question contains CJK: "${name.slice(0, 60)}"`);
          }
        }
      }
    }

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
