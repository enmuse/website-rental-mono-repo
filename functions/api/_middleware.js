const ALLOWED_ORIGINS = new Set([
  "https://ridgelinetrade.com",
  "https://www.ridgelinetrade.com",
  "https://clients.ridgelinetrade.com",
  "https://preview.ridgelinetrade.com",
  "https://wnc-client-sites.pages.dev"
]);

const BAD_UA_REGEX = /(?:sqlmap|nikto|nuclei|masscan|zgrab|wpscan|dirbuster|gobuster|nmap|nessus|acunetix|burpsuite|metasploit|ffuf|wfuzz|havij|commix|hydra|scrapy|semrushbot|ahrefsbot|mj12bot|dotbot|petalbot|bytespider|gptbot|ccbot)/i;
const MEM_RATE_MAP = new Map();

function getClientIp(request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}

function isOriginAllowed(origin) {
  if (!origin) return true;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const u = new URL(origin);
    return u.hostname === "localhost" || u.hostname === "127.0.0.1" || u.hostname.endsWith(".wnc-client-sites.pages.dev");
  } catch {
    return false;
  }
}

async function checkEdgeRateLimit(scope, ip, limit, windowSec) {
  if (ip === "unknown") return { allowed: true };
  const nowSec = Math.floor(Date.now() / 1000);
  const bucket = Math.floor(nowSec / windowSec);
  const key = `${scope}:${ip}:${bucket}`;
  const mem = MEM_RATE_MAP.get(key) || 0;
  if (mem >= limit) return { allowed: false, retryAfter: windowSec - (nowSec % windowSec) };
  let count = mem;
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheUrl = `https://ratelimit.internal/${encodeURIComponent(key)}`;
  if (cache) {
    try {
      const cached = await cache.match(cacheUrl);
      if (cached) count = Math.max(count, parseInt(await cached.text(), 10) || 0);
    } catch {}
  }
  if (count >= limit) {
    MEM_RATE_MAP.set(key, count);
    return { allowed: false, retryAfter: windowSec - (nowSec % windowSec) };
  }
  const nextCount = count + 1;
  MEM_RATE_MAP.set(key, nextCount);
  if (cache) {
    try {
      await cache.put(cacheUrl, new Response(String(nextCount), { headers: { "Cache-Control": `public, max-age=${windowSec}` } }));
    } catch {}
  }
  return { allowed: true };
}

export async function onRequest(context) {
  const { request, next } = context;
  const ua = request.headers.get("user-agent") || "";
  if (BAD_UA_REGEX.test(ua)) {
    return new Response(JSON.stringify({ error: "Access denied" }), { status: 403, headers: { "Content-Type": "application/json" } });
  }
  if (request.method !== "OPTIONS") {
    const origin = request.headers.get("origin");
    if (origin && !isOriginAllowed(origin)) {
      return new Response(JSON.stringify({ error: "Forbidden origin" }), { status: 403, headers: { "Content-Type": "application/json" } });
    }
    const ip = getClientIp(request);
    const limit = request.method === "POST" ? 10 : 30;
    const rl = await checkEdgeRateLimit("rental_api", ip, limit, 60);
    if (!rl.allowed) {
      return new Response(JSON.stringify({ error: "Too many requests", retryAfterSeconds: rl.retryAfter }), {
        status: 429,
        headers: { "Content-Type": "application/json", "Retry-After": String(rl.retryAfter) }
      });
    }
  }
  const res = await next();
  const headers = new Headers(res.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cache-Control", "no-store");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}
