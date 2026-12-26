# lpp-ai-helper (Cloudflare Workers AI Free Tier)

Opt-in AI content helper routed at `https://littlepaperprint.com/api/*`.

- **Model**: `@cf/zai-org/glm-4.7-flash` (Workers AI Free tier: 10,000 Neurons/day, Zero Data Retention)
- **Caching**: 24h edge cache via `caches.default` (keyed by SHA-256 of `tool | lang | normalizedPrompt`)
- **Rate Limiting**: Workers KV namespace `lpp-ai-rl` (`RL` binding)
  - Stores SHA-256 hashed IP keys (`ip:YYYY-MM-DD:<hash24>`) — raw IPs are never stored.
  - Per-IP cap: `15` uncached requests / day.
  - Global cap: `500` uncached requests / day.
- **CORS**: Restricted to `https://littlepaperprint.com` and `https://littlepaperprint.pages.dev`.
- **Supported tools**: `checklist`, `labels`, `flashcards`, `english-lines`, `tianzige`, `habit-chart`, `oshitaku`.
- **Endpoints**:
  - `GET /api/health`
  - `POST /api/ai-suggest` (`{ tool, prompt, lang }`)
