// Little Paper Print — Free Workers AI helper (lpp-ai-helper)
// Routes:
//   GET  /api/health
//   POST /api/ai-suggest   { tool, prompt, lang }
//   POST /api/request      { message, email?, name?, website (honeypot), lang }
//   OPTIONS /api/ai-suggest, /api/request
//
// Bindings required:
//   AI            — Workers AI binding (@cf/zai-org/glm-4.7-flash)
//   RL            — KV namespace for privacy-safe hashed-IP rate limiting (lpp-ai-rl)
//   AI_GATEWAY_ID — plain_text binding ("lpp-ai-gateway")
//
// Privacy:
//   - Raw IP addresses are SHA-256 hashed before touching KV.
//   - Workers AI model has Zero Data Retention.
//   - Only the prompt user types when clicking "Generate" is sent; tool fields stay local.
//   - /api/request stores the visitor's message (+ optional name/email for a
//     one-time "it's ready" notice) in KV under req:*; never echoed publicly.

const MODEL = "@cf/zai-org/glm-4.7-flash";
const ALLOWED_ORIGINS = new Set([
  "https://littlepaperprint.com",
  "https://littlepaperprint.pages.dev",
]);
const ALLOWED_TOOLS = new Set([
  "checklist",
  "labels",
  "flashcards",
  "english-lines",
  "tianzige",
  "habit-chart",
  "oshitaku",
]);
const IP_DAILY_LIMIT = 15;
const GLOBAL_DAILY_LIMIT = 500;
const CACHE_TTL_SEC = 86400; // 24h edge cache

const LANG_NAME = {
  zh: "Simplified Chinese",
  ja: "Japanese",
  en: "English",
};

function systemPromptFor(tool, lang) {
  const L = LANG_NAME[lang] || "English";
  switch (tool) {
    case "checklist": {
      const ex = lang === "ja" ? "# 衣類\nダウンジャケット|防寒\n手袋\n# 日用品\nリップクリーム|乾燥対策"
        : lang === "zh" ? "# 冬季衣物\n羽绒服|保暖\n手套\n# 日常用品\n润唇膏|防干裂"
        : "# Clothing\nDown jacket|warm\nGloves\n# Essentials\nLip balm|dry";
      return [
        `You generate printable checklist items strictly in ${L} for families and kids.`,
        "Every group header, item and note MUST be written in " + L + " (never English unless " + L + " is English).",
        "Output ONLY plain text lines ready to paste into a checklist tool.",
        "ONLY group headers start with '# ' (3 to 4 groups). Regular item lines do NOT start with '#', and use 'Item|short note' (note <=8 chars).",
        `Example format:\n${ex}`,
        "Include 15 to 24 practical items total. No intro, no outro, no markdown fences, no bullets, no numbering.",
      ].join(" ");
    }
    case "labels": {
      const ex = lang === "ja" ? "冬服|クローゼット\nお米・パスタ|キッチン"
        : lang === "zh" ? "冬装衣物|衣柜\n调料干货|厨房"
        : "Winter Coats|Closet\nPasta & Rice|Pantry";
      return [
        `You generate printable storage/organization label lines strictly in ${L}.`,
        "Every single label MUST be written in " + L + " (never English unless " + L + " is English).",
        "Output ONLY 10 to 16 lines, one label per line.",
        "Format: 'Short Title|Optional Location' (main title <=18 English chars or <=8 CJK chars).",
        `Example format:\n${ex}`,
        "No intro, no outro, no markdown fences, no numbering, no bullets.",
      ].join(" ");
    }
    case "flashcards": {
      const ex = lang === "ja" ? "いぬ|ワンとなく動物 🐶\nりんご|あかくてあまい 🍎"
        : lang === "zh" ? "苹果|红红甜甜的水果 🍎\n小狗|会汪汪叫的动物 🐶"
        : "Lion|Big wild cat 🦁\nApple|Sweet red fruit 🍎";
      return [
        `You generate kid-friendly printable flashcard lines based on the user's topic.`,
        `Write in ${L} unless the user's prompt asks for bilingual/translation cards.`,
        "Output ONLY 12 to 16 distinct lines, one card per line.",
        "Format: 'Front|Back' (word/character on Front, short meaning/hint/reading on Back; optionally include one simple emoji).",
        `Example format:\n${ex}`,
        "No intro, no outro, no markdown fences, no numbering, no bullets.",
      ].join(" ");
    }
    case "english-lines":
      return [
        "You generate English handwriting practice lines for children.",
        "Output ONLY 6 to 10 short English words or very simple sentences (each <=28 characters), one per line.",
        "Use kid-safe, encouraging vocabulary matching the user's topic.",
        "No intro, no outro, no markdown fences, no numbering, no bullets, no translations.",
      ].join(" ");
    case "tianzige":
      return [
        "You select Chinese characters (Hanzi) for children to practice writing in tianzige grid paper.",
        "Output ONLY 10 to 16 distinct Simplified Chinese characters matching the TOPIC as a single string, with NO spaces, NO punctuation, NO pinyin.",
        "Do NOT copy instruction words like 小学, 年级, 生字, 汉字, 练习, 描红 from the user's prompt. Instead output real thematic vocabulary characters (e.g. for spring -> 春花草木风雨水鸟柳芽燕绿青田云阳).",
      ].join(" ");
    case "habit-chart":
      return [
        `You generate positive daily habits for a child's printable reward/habit chart strictly in ${L}. Every line MUST be in ${L} (never English unless ${L} is English).`,
        "Output ONLY 6 to 8 short, concrete habit lines, one per line (each <=18 English chars or <=10 CJK chars).",
        "No intro, no outro, no markdown fences, no numbering, no bullets.",
      ].join(" ");
    case "oshitaku":
      return [
        `You generate concrete step-by-step morning/evening routine card items for a child's printable routine board strictly in ${L}. Every line MUST be in ${L} (never English unless ${L} is English).`,
        "Output ONLY 6 to 8 short action steps in chronological order, one per line (each <=18 English chars or <=10 CJK chars).",
        "No intro, no outro, no markdown fences, no numbering, no bullets.",
      ].join(" ");
    default:
      return `Respond concisely in ${L} with plain lines only.`;
  }
}

async function sha256Hex(str) {
  const buf = new TextEncoder().encode(str);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function corsHeaders(origin) {
  const headers = {
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(body, status, origin, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...corsHeaders(origin),
      ...extraHeaders,
    },
  });
}

function cleanAiOutput(raw, tool) {
  if (!raw || typeof raw !== "string") return "";
  let s = raw.trim();
  s = s.replace(/^```[a-zA-Z]*\s*\n?/, "").replace(/\n?```$/, "").trim();
  const lines = s
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (tool === "checklist") {
        if (/^#+\s*/.test(line)) {
          const stripped = line.replace(/^#+\s*/, "").trim();
          // Guard against models prefixing regular "Item|note" rows with "# "
          if (stripped.includes("|")) return stripped;
          return "# " + stripped;
        }
        return line.replace(/^(?:[-*•・]|\d+[.)、])\s*/, "").trim();
      }
      return line.replace(/^(?:[-*•・#]|\d+[.)、])\s*/, "").trim();
    })
    .filter(Boolean);

  if (tool === "tianzige") {
    const han = lines.join("").match(/[\u4e00-\u9fff]/g) || [];
    const seen = new Set();
    const out = [];
    for (const ch of han) {
      if (!seen.has(ch)) {
        seen.add(ch);
        out.push(ch);
      }
      if (out.length >= 20) break;
    }
    return out.join("");
  }

  if (tool === "labels" || tool === "habit-chart" || tool === "oshitaku" || tool === "flashcards") {
    const seen = new Set();
    const dedup = [];
    for (const line of lines) {
      const key = line.split(/[|｜]/)[0].trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      dedup.push(line);
      if (dedup.length >= 24) break;
    }
    return dedup.join("\n");
  }

  return lines.slice(0, 32).join("\n");
}

function extractAiText(res) {
  if (!res) return "";
  if (typeof res === "string") return res;
  if (typeof res.response === "string") return res.response;
  if (Array.isArray(res.choices) && res.choices[0]) {
    const msg = res.choices[0].message;
    if (msg && typeof msg.content === "string") return msg.content;
    if (typeof res.choices[0].text === "string") return res.choices[0].text;
  }
  if (res.result && typeof res.result.response === "string") {
    return res.result.response;
  }
  return "";
}

async function checkAndIncrementLimits(env, ip) {
  if (!env.RL) return { ok: true };
  const day = new Date().toISOString().slice(0, 10);
  const ipHash = (await sha256Hex("lpp-rl:" + day + ":" + (ip || "anon"))).slice(0, 24);
  const ipKey = `ip:${day}:${ipHash}`;
  const globalKey = `global:${day}`;

  const [ipRaw, globalRaw] = await Promise.all([
    env.RL.get(ipKey),
    env.RL.get(globalKey),
  ]);
  const ipCount = parseInt(ipRaw || "0", 10) || 0;
  const globalCount = parseInt(globalRaw || "0", 10) || 0;

  if (ipCount >= IP_DAILY_LIMIT || globalCount >= GLOBAL_DAILY_LIMIT) {
    return { ok: false, ipCount, globalCount };
  }

  await Promise.all([
    env.RL.put(ipKey, String(ipCount + 1), { expirationTtl: 86400 }),
    env.RL.put(globalKey, String(globalCount + 1), { expirationTtl: 86400 }),
  ]);
  return { ok: true };
}

const REQ_IP_DAILY_LIMIT = 5;
const REQ_GLOBAL_DAILY_LIMIT = 100;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function handleRequest(request, env, origin) {
  if (request.method === "OPTIONS") {
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(null, { status: 403 });
    }
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (request.method !== "POST") {
    return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, origin);
  }
  if (!origin || !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ ok: false, error: "forbidden_origin" }, 403, origin);
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
  }
  // Honeypot: bots that fill the hidden field get a silent fake success.
  if (String(body?.website || "").trim()) {
    return jsonResponse({ ok: true }, 200, origin);
  }
  const message = String(body?.message || "").trim();
  const email = String(body?.email || "").trim();
  const name = String(body?.name || "").trim().slice(0, 60);
  const lang = ["zh", "ja", "en"].includes(body?.lang) ? body.lang : "en";
  if (message.length < 2 || message.length > 1000) {
    return jsonResponse({ ok: false, error: "invalid_message" }, 400, origin);
  }
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) {
    return jsonResponse({ ok: false, error: "invalid_email" }, 400, origin);
  }
  if (!env.RL) {
    return jsonResponse({ ok: false, error: "storage_unavailable" }, 503, origin);
  }
  // Rate limit (hashed IP, same privacy approach as AI limits).
  const day = new Date().toISOString().slice(0, 10);
  const ip = request.headers.get("CF-Connecting-IP") || "";
  const ipHash = (await sha256Hex("lpp-req:" + day + ":" + (ip || "anon"))).slice(0, 24);
  const ipKey = `req-ip:${day}:${ipHash}`;
  const globalKey = `req-global:${day}`;
  try {
    const [ipRaw, globalRaw] = await Promise.all([env.RL.get(ipKey), env.RL.get(globalKey)]);
    const ipCount = parseInt(ipRaw || "0", 10) || 0;
    const globalCount = parseInt(globalRaw || "0", 10) || 0;
    if (ipCount >= REQ_IP_DAILY_LIMIT || globalCount >= REQ_GLOBAL_DAILY_LIMIT) {
      return jsonResponse({ ok: false, error: "rate_limit" }, 429, origin);
    }
    await Promise.all([
      env.RL.put(ipKey, String(ipCount + 1), { expirationTtl: 86400 }),
      env.RL.put(globalKey, String(globalCount + 1), { expirationTtl: 86400 }),
    ]);
  } catch {
    return jsonResponse({ ok: false, error: "storage_unavailable" }, 503, origin);
  }
  const ts = new Date().toISOString();
  const rand = (await sha256Hex(ts + ":" + ipHash + ":" + message)).slice(0, 12);
  try {
    await env.RL.put(
      `req:${ts}:${rand}`,
      JSON.stringify({ ts, lang, name, email, message, status: "new" })
    );
  } catch {
    return jsonResponse({ ok: false, error: "storage_unavailable" }, 503, origin);
  }
  return jsonResponse({ ok: true }, 200, origin);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";

    if (url.pathname === "/api/health" && request.method === "GET") {
      return jsonResponse(
        { ok: true, service: "lpp-ai-helper", model: MODEL },
        200,
        origin
      );
    }

    if (url.pathname === "/api/request") {
      return handleRequest(request, env, origin);
    }

    if (url.pathname !== "/api/ai-suggest") {
      return jsonResponse({ ok: false, error: "not_found" }, 404, origin);
    }

    if (request.method === "OPTIONS") {
      if (origin && !ALLOWED_ORIGINS.has(origin)) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "POST") {
      return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, origin);
    }

    if (!origin || !ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse({ ok: false, error: "forbidden_origin" }, 403, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
    }

    const tool = String(body?.tool || "").trim().toLowerCase();
    const lang = ["zh", "ja", "en"].includes(body?.lang) ? body.lang : "en";
    const prompt = String(body?.prompt || "").trim().replace(/\s+/g, " ");

    if (!ALLOWED_TOOLS.has(tool)) {
      return jsonResponse({ ok: false, error: "invalid_tool" }, 400, origin);
    }
    if (prompt.length < 2 || prompt.length > 180) {
      return jsonResponse({ ok: false, error: "invalid_prompt" }, 400, origin);
    }

    // 1. Edge cache lookup first (0 Neurons, 0 KV writes on hit)
    const cacheHash = await sha256Hex(`${tool}|${lang}|${prompt.toLowerCase()}`);
    const cacheKey = new Request(
      `https://cache.littlepaperprint.internal/ai-v5/${tool}/${lang}/${cacheHash}`,
      { method: "GET" }
    );
    const cache = caches.default;
    const cachedRes = await cache.match(cacheKey);
    if (cachedRes) {
      const cachedData = await cachedRes.json();
      return jsonResponse(
        { ok: true, result: cachedData.result, cached: true },
        200,
        origin,
        { "X-LPP-Cache": "HIT" }
      );
    }

    // 2. Privacy-safe KV rate limit
    const ip = request.headers.get("CF-Connecting-IP") || "";
    try {
      const rl = await checkAndIncrementLimits(env, ip);
      if (!rl.ok) {
        return jsonResponse({ ok: false, error: "rate_limit" }, 429, origin);
      }
    } catch {
      // Fail soft if KV write quota is hit
    }

    // 3. Call Workers AI (Zero Data Retention, disable reasoning tokens for speed & low cost)
    try {
      const aiInput = {
        messages: [
          { role: "system", content: systemPromptFor(tool, lang) },
          { role: "user", content: prompt },
        ],
        max_tokens: 450,
        temperature: 0.4,
        chat_template_kwargs: { enable_thinking: false },
      };
      const aiOpts = env.AI_GATEWAY_ID ? { gateway: { id: env.AI_GATEWAY_ID } } : undefined;
      const aiRes = aiOpts
        ? await env.AI.run(MODEL, aiInput, aiOpts)
        : await env.AI.run(MODEL, aiInput);

      const cleanText = cleanAiOutput(extractAiText(aiRes), tool);
      if (!cleanText) {
        return jsonResponse({ ok: false, error: "ai_empty" }, 503, origin);
      }

      const toCache = new Response(JSON.stringify({ result: cleanText }), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": `public, max-age=${CACHE_TTL_SEC}`,
        },
      });
      ctx.waitUntil(cache.put(cacheKey, toCache));

      return jsonResponse(
        { ok: true, result: cleanText, cached: false },
        200,
        origin,
        { "X-LPP-Cache": "MISS" }
      );
    } catch (err) {
      return jsonResponse({ ok: false, error: "ai_unavailable" }, 503, origin);
    }
  },
};
