import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import { NextRequest, NextResponse } from "next/server";

const CACHE_FILE = path.join(process.cwd(), ".ta-cache.json");
const ipv4Agent = new https.Agent({ keepAlive: true, maxSockets: 10, family: 4 });

const serverTaCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string | null>>();
let cacheLoaded = false;
let saveTimer: ReturnType<typeof setTimeout> | null = null;

function ensureCacheLoaded() {
  if (cacheLoaded) return;
  cacheLoaded = true;
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        for (const [k, v] of Object.entries(parsed)) {
          if (typeof v === "string" && v.trim()) {
            serverTaCache.set(k, v);
          }
        }
      }
    }
  } catch {
    // ignore corrupt/missing cache file
  }
}

function scheduleCacheSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      const obj: Record<string, string> = {};
      for (const [k, v] of serverTaCache.entries()) {
        obj[k] = v;
      }
      fs.writeFileSync(CACHE_FILE, JSON.stringify(obj, null, 2), "utf8");
    } catch {
      // ignore write errors
    }
  }, 500);
}

const SKIP_EXACT = new Set([
  "BuildWell Constructions Ltd",
  "BuildWell",
  "Vender Structural",
  "Zenelait InfoTech",
  "Zenelait ERP",
  "BuildCon Constructions",
  "Global Builders Ltd",
  "BuildCon ERP",
  "MySQL",
  "ERP",
  "AI",
  "API",
  "SQL",
  "BOQ",
  "NCR",
  "MEP",
  "RCC",
  "PPE",
  "LTI",
  "MTD",
  "YTD",
  "ROI",
  "KPI",
  "GST",
  "TDS",
  "DLP",
  "EBITDA",
  "QA/QC",
  "HSE",
  "EHS",
  "BIM",
  "CAD",
  "PO",
  "GRN",
  "RFQ",
  "CEO",
  "MD",
  "HR",
  "PM",
  "QS",
]);

function shouldSkipTranslation(text: string): boolean {
  const s = text.trim();
  if (!s || s.length < 2 || s.length > 1000) return true;
  if (SKIP_EXACT.has(s)) return true;
  if (/[\u0B80-\u0BFF]/.test(s)) return true;
  if (!/[A-Za-z]{2,}/.test(s)) return true;
  if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(s)) return true;
  if (/^(https?:\/\/|\/api\/)/i.test(s)) return true;
  if (/^(?=.*\d)[A-Z0-9_/-]{2,14}$/.test(s) || /^[A-Z]+_[A-Z0-9_]+$/.test(s)) return true;
  if (/^[₹$€£]?\s*[\d,.]+\s*(%|L|K|M|B)?$/i.test(s)) return true;
  return false;
}

function httpsGetJson(urlStr: string, timeoutMs = 6000): Promise<any> {
  return new Promise((resolve, reject) => {
    const req = https.get(urlStr, { agent: ipv4Agent, timeout: timeoutMs }, (res) => {
      let data = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch (err) {
          reject(err);
        }
      });
    });
    req.on("timeout", () => {
      req.destroy(new Error("Request timeout"));
    });
    req.on("error", reject);
  });
}

async function fetchFromClients5(segment: string): Promise<string | null> {
  try {
    const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=ta&q=${encodeURIComponent(segment)}`;
    const data = await httpsGetJson(url, 6000);
    let translated: unknown = null;
    if (Array.isArray(data)) {
      const first = data[0];
      translated = Array.isArray(first) ? first[0] : first;
    } else if (data && typeof data === "object" && Array.isArray(data.sentences)) {
      translated = data.sentences.map((s: any) => s?.trans || "").join("");
    }
    if (
      typeof translated === "string" &&
      translated.trim() &&
      translated.trim().toLowerCase() !== segment.toLowerCase() &&
      /[\u0B80-\u0BFF]/.test(translated)
    ) {
      return translated.trim();
    }
  } catch {
    // fall through to backup provider
  }
  return null;
}

async function fetchSingleSegment(segment: string): Promise<string | null> {
  const primary = await fetchFromClients5(segment);
  if (primary) return primary;

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(segment)}&langpair=en|ta`;
    const data = await httpsGetJson(url, 6000);
    const translated = data?.responseData?.translatedText;
    if (
      typeof translated === "string" &&
      translated.trim() &&
      translated.trim().toLowerCase() !== segment.toLowerCase() &&
      !/MYMEMORY WARNING/i.test(translated) &&
      /[\u0B80-\u0BFF]/.test(translated)
    ) {
      return translated.trim();
    }
  } catch {
    // ignore backup failure
  }
  return null;
}

async function fetchTamilFromMyMemory(text: string): Promise<string | null> {
  const clean = text.trim();
  if (serverTaCache.has(clean)) {
    return serverTaCache.get(clean) || null;
  }
  const existing = inFlightRequests.get(clean);
  if (existing) return existing;

  const task = (async () => {
    try {
      let result: string | null = null;
      if (clean.length <= 420) {
        result = await fetchSingleSegment(clean);
      } else {
        const parts = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
        const out: string[] = [];
        for (const p of parts) {
          const seg = p.slice(0, 420);
          const tr = await fetchSingleSegment(seg);
          out.push(tr || seg);
        }
        const joined = out.join(" ").trim();
        if (/[\u0B80-\u0BFF]/.test(joined)) {
          result = joined;
        }
      }
      if (result) {
        serverTaCache.set(clean, result);
        scheduleCacheSave();
        return result;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(clean);
    }
  })();

  inFlightRequests.set(clean, task);
  return task;
}

export async function POST(req: NextRequest) {
  ensureCacheLoaded();
  try {
    const body = await req.json();
    const texts: unknown = body?.texts;
    const target: string = body?.target || "ta";

    if (target !== "ta" || !Array.isArray(texts)) {
      return NextResponse.json({ translations: {} });
    }

    const unique = Array.from(
      new Set(
        texts
          .filter((t): t is string => typeof t === "string")
          .map((t) => t.trim())
          .filter((t) => !shouldSkipTranslation(t))
      )
    ).slice(0, 30);

    const translations: Record<string, string> = {};
    const toFetch: string[] = [];

    for (const t of unique) {
      const cached = serverTaCache.get(t);
      if (cached) {
        translations[t] = cached;
      } else {
        toFetch.push(t);
      }
    }

    const CONCURRENCY = 8;
    for (let i = 0; i < toFetch.length; i += CONCURRENCY) {
      const chunk = toFetch.slice(i, i + CONCURRENCY);
      const results = await Promise.all(
        chunk.map(async (src) => ({ src, tr: await fetchTamilFromMyMemory(src) }))
      );
      for (const { src, tr } of results) {
        if (tr) translations[src] = tr;
      }
    }

    return NextResponse.json({ translations });
  } catch {
    return NextResponse.json({ translations: {} }, { status: 200 });
  }
}
