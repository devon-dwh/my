import { ensureSchema, parseJsonRecord } from "./db";

export interface Env {
  MY_KV: KVNamespace;
  DB: D1Database;
  IMAGES_BUCKET?: R2Bucket;
  ADMIN_PASSWORD?: string;
  STATS_SALT?: string;
  SITE_STARTED_AT?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_SITE_KEY?: string;
  MEDIA_API_KEY?: string;
  IMAGE_MAX_BYTES?: string;
  SHORTLINK_RISK_ALLOWLIST?: string;
  SHORTLINK_RISK_BLOCKLIST?: string;
  REPORT_RETENTION_DAYS?: string;
}

export type RiskStatus = "safe" | "warning" | "blocked";

export interface RiskReason {
  code: string;
  severity: RiskStatus;
  message: string;
}

export interface LinkRiskAssessment {
  status: RiskStatus;
  score: number;
  reasons: RiskReason[];
  normalizedUrl?: string;
  hostname?: string;
  checkedAt: string;
}

export interface ShortLink {
  code: string;
  title: string;
  targetUrl: string;
  description?: string;
  enabled: boolean;
  createdAt: string;
  updatedAt?: string;
  expiresAt?: string | null;
  lastAccessedAt?: string;
  deletedAt?: string;
  risk?: LinkRiskAssessment;
}

export interface ShortLinkInput {
  title?: string;
  targetUrl?: string;
  code?: string;
  description?: string;
  enabled?: boolean;
  expiresAt?: string | null;
}

export interface ShortLinkIndex {
  codes: string[];
  updatedAt: string;
}

export interface ShortLinkTotalStats {
  code: string;
  totalClicks: number;
  uniqueVisitors: number;
  todayClicks?: number;
  todayKey?: string;
  lastAccessedAt?: string;
  updatedAt: string;
}

export interface ShortLinkDailyStats {
  code: string;
  date: string;
  clicks: number;
  uniqueVisitors: number;
  referrers: Record<string, number>;
  countries: Record<string, number>;
  updatedAt: string;
}

export interface ShortLinkSummary extends ShortLink {
  shortUrl: string;
  totalClicks: number;
  todayClicks: number;
  uniqueVisitors: number;
}

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const codePattern = /^[A-Za-z0-9_-]{3,32}$/;

export const jsonResponse = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "Content-Type": "application/json",
    ...corsHeaders,
  },
});

export const optionsResponse = () => new Response(null, {
  status: 204,
  headers: corsHeaders,
});

const timingSafeEqual = (a: string, b: string): boolean => {
  const encoder = new TextEncoder();
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  const maxLen = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < maxLen; i += 1) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0);
  }
  return diff === 0;
};

export const verifyAuth = (request: Request, env: Env): boolean => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return false;
  if (!env.ADMIN_PASSWORD) return false;
  return timingSafeEqual(authHeader.slice(7), env.ADMIN_PASSWORD);
};

export const requireAuth = (request: Request, env: Env): Response | null => {
  if (verifyAuth(request, env)) return null;
  return jsonResponse({ success: false, error: "Unauthorized" }, 401);
};

export const isValidCode = (code: string) => codePattern.test(code);

export const todayKey = () => new Date().toISOString().split("T")[0];

type ShortLinkRow = {
  code: string;
  title: string;
  target_url: string;
  description: string | null;
  enabled: number;
  created_at: string;
  updated_at: string | null;
  expires_at: string | null;
  last_accessed_at: string | null;
  deleted_at: string | null;
  risk_json: string | null;
};

type TotalStatsRow = {
  code: string;
  total_clicks: number;
  unique_visitors: number;
  today_clicks: number | null;
  today_key: string | null;
  last_accessed_at: string | null;
  updated_at: string;
};

type DailyStatsRow = {
  code: string;
  date: string;
  clicks: number;
  unique_visitors: number;
  referrers_json: string;
  countries_json: string;
  updated_at: string;
};

const rowToShortLink = (row: ShortLinkRow): ShortLink => ({
  code: row.code,
  title: row.title,
  targetUrl: row.target_url,
  description: row.description || undefined,
  enabled: Boolean(row.enabled),
  createdAt: row.created_at,
  updatedAt: row.updated_at || undefined,
  expiresAt: row.expires_at,
  lastAccessedAt: row.last_accessed_at || undefined,
  deletedAt: row.deleted_at || undefined,
  risk: row.risk_json ? JSON.parse(row.risk_json) as LinkRiskAssessment : undefined,
});

export const getIndex = async (env: Env): Promise<ShortLinkIndex> => {
  await ensureSchema(env);
  const { results } = await env.DB.prepare(
    "SELECT code FROM short_links WHERE deleted_at IS NULL ORDER BY created_at DESC",
  ).all<{ code: string }>();
  return {
    codes: (results || []).map((row) => row.code),
    updatedAt: new Date().toISOString(),
  };
};

/** Index is derived from short_links; kept for call-site compatibility. */
export const putIndex = async (_env: Env, _codes: string[]) => undefined;

export const getShortLink = async (env: Env, code: string): Promise<ShortLink | null> => {
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT * FROM short_links WHERE code = ?").bind(code).first<ShortLinkRow>();
  return row ? rowToShortLink(row) : null;
};

type ShortLinkWithStatsRow = ShortLinkRow & {
  total_clicks: number | null;
  unique_visitors: number | null;
  today_clicks: number | null;
  today_key: string | null;
  stats_last_accessed_at: string | null;
  stats_updated_at: string | null;
};

export const listShortLinksWithStats = async (
  env: Env,
): Promise<Array<{ link: ShortLink; total: ShortLinkTotalStats }>> => {
  await ensureSchema(env);
  const { results } = await env.DB.prepare(`
    SELECT
      l.*,
      s.total_clicks,
      s.unique_visitors,
      s.today_clicks,
      s.today_key,
      s.last_accessed_at AS stats_last_accessed_at,
      s.updated_at AS stats_updated_at
    FROM short_links l
    LEFT JOIN shortlink_stats_total s ON l.code = s.code
    WHERE l.deleted_at IS NULL
    ORDER BY l.created_at DESC
  `).all<ShortLinkWithStatsRow>();

  const now = new Date().toISOString();
  return (results || []).map((row) => ({
    link: rowToShortLink(row),
    total: {
      code: row.code,
      totalClicks: row.total_clicks || 0,
      uniqueVisitors: row.unique_visitors || 0,
      todayClicks: row.today_clicks || 0,
      todayKey: row.today_key || undefined,
      lastAccessedAt: row.stats_last_accessed_at || undefined,
      updatedAt: row.stats_updated_at || now,
    },
  }));
};

export const listDailyStatsRange = async (
  env: Env,
  code: string,
  dates: string[],
): Promise<ShortLinkDailyStats[]> => {
  if (!dates.length) return [];
  await ensureSchema(env);
  const startDate = dates[0];
  const endDate = dates[dates.length - 1];
  const { results } = await env.DB.prepare(
    "SELECT * FROM shortlink_stats_daily WHERE code = ? AND date >= ? AND date <= ?",
  ).bind(code, startDate, endDate).all<DailyStatsRow>();

  const byDate = new Map<string, DailyStatsRow>();
  for (const row of results || []) {
    byDate.set(row.date, row);
  }
  const now = new Date().toISOString();
  return dates.map((date) => {
    const row = byDate.get(date);
    if (!row) {
      return {
        code,
        date,
        clicks: 0,
        uniqueVisitors: 0,
        referrers: {},
        countries: {},
        updatedAt: now,
      };
    }
    return {
      code: row.code,
      date: row.date,
      clicks: row.clicks,
      uniqueVisitors: row.unique_visitors,
      referrers: parseJsonRecord(row.referrers_json),
      countries: parseJsonRecord(row.countries_json),
      updatedAt: row.updated_at,
    };
  });
};

export const putShortLink = async (env: Env, link: ShortLink) => {
  await ensureSchema(env);
  await env.DB.prepare(`
    INSERT INTO short_links (
      code, title, target_url, description, enabled, created_at, updated_at,
      expires_at, last_accessed_at, deleted_at, risk_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET
      title = excluded.title,
      target_url = excluded.target_url,
      description = excluded.description,
      enabled = excluded.enabled,
      updated_at = excluded.updated_at,
      expires_at = excluded.expires_at,
      last_accessed_at = excluded.last_accessed_at,
      deleted_at = excluded.deleted_at,
      risk_json = excluded.risk_json
  `).bind(
    link.code,
    link.title,
    link.targetUrl,
    link.description || null,
    link.enabled ? 1 : 0,
    link.createdAt,
    link.updatedAt || null,
    link.expiresAt || null,
    link.lastAccessedAt || null,
    link.deletedAt || null,
    link.risk ? JSON.stringify(link.risk) : null,
  ).run();
};

export const getTotalStats = async (env: Env, code: string): Promise<ShortLinkTotalStats> => {
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT * FROM shortlink_stats_total WHERE code = ?").bind(code).first<TotalStatsRow>();
  if (!row) {
    return {
      code,
      totalClicks: 0,
      uniqueVisitors: 0,
      updatedAt: new Date().toISOString(),
    };
  }
  return {
    code: row.code,
    totalClicks: row.total_clicks,
    uniqueVisitors: row.unique_visitors,
    todayClicks: row.today_clicks || 0,
    todayKey: row.today_key || undefined,
    lastAccessedAt: row.last_accessed_at || undefined,
    updatedAt: row.updated_at,
  };
};

export const putTotalStats = async (env: Env, stats: ShortLinkTotalStats) => {
  await ensureSchema(env);
  await env.DB.prepare(`
    INSERT INTO shortlink_stats_total (
      code, total_clicks, unique_visitors, today_clicks, today_key, last_accessed_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET
      total_clicks = excluded.total_clicks,
      unique_visitors = excluded.unique_visitors,
      today_clicks = excluded.today_clicks,
      today_key = excluded.today_key,
      last_accessed_at = excluded.last_accessed_at,
      updated_at = excluded.updated_at
  `).bind(
    stats.code,
    stats.totalClicks,
    stats.uniqueVisitors,
    stats.todayClicks || 0,
    stats.todayKey || null,
    stats.lastAccessedAt || null,
    stats.updatedAt,
  ).run();
};

export const getDailyStats = async (env: Env, code: string, date: string): Promise<ShortLinkDailyStats> => {
  await ensureSchema(env);
  const row = await env.DB.prepare(
    "SELECT * FROM shortlink_stats_daily WHERE code = ? AND date = ?",
  ).bind(code, date).first<DailyStatsRow>();
  if (!row) {
    return {
      code,
      date,
      clicks: 0,
      uniqueVisitors: 0,
      referrers: {},
      countries: {},
      updatedAt: new Date().toISOString(),
    };
  }
  return {
    code: row.code,
    date: row.date,
    clicks: row.clicks,
    uniqueVisitors: row.unique_visitors,
    referrers: parseJsonRecord(row.referrers_json),
    countries: parseJsonRecord(row.countries_json),
    updatedAt: row.updated_at,
  };
};

export const putDailyStats = async (env: Env, stats: ShortLinkDailyStats) => {
  await ensureSchema(env);
  await env.DB.prepare(`
    INSERT INTO shortlink_stats_daily (
      code, date, clicks, unique_visitors, referrers_json, countries_json, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(code, date) DO UPDATE SET
      clicks = excluded.clicks,
      unique_visitors = excluded.unique_visitors,
      referrers_json = excluded.referrers_json,
      countries_json = excluded.countries_json,
      updated_at = excluded.updated_at
  `).bind(
    stats.code,
    stats.date,
    stats.clicks,
    stats.uniqueVisitors,
    JSON.stringify(stats.referrers || {}),
    JSON.stringify(stats.countries || {}),
    stats.updatedAt,
  ).run();
};

const parseList = (value?: string) => new Set((value || "")
  .split(",")
  .map((item) => item.trim().toLowerCase())
  .filter(Boolean));

const isIpv4 = (hostname: string) => /^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname);

const isPrivateIpv4 = (hostname: string) => {
  if (!isIpv4(hostname)) return false;
  const parts = hostname.split(".").map(Number);
  if (parts.some((part) => part < 0 || part > 255)) return true;
  const [first, second] = parts;
  return first === 10 ||
    first === 127 ||
    first === 0 ||
    first === 169 && second === 254 ||
    first === 172 && second >= 16 && second <= 31 ||
    first === 192 && second === 168 ||
    first >= 224;
};

const addRiskReason = (reasons: RiskReason[], code: string, severity: RiskStatus, message: string) => {
  reasons.push({ code, severity, message });
};

export const assessTargetUrl = (
  targetUrl: string,
  requestUrl?: URL,
  code?: string,
  env?: Pick<Env, "SHORTLINK_RISK_ALLOWLIST" | "SHORTLINK_RISK_BLOCKLIST">,
): LinkRiskAssessment => {
  const reasons: RiskReason[] = [];
  const checkedAt = new Date().toISOString();
  let url: URL;

  try {
    url = new URL(targetUrl.trim());
  } catch {
    return {
      status: "blocked",
      score: 100,
      reasons: [{ code: "invalid-url", severity: "blocked", message: "请输入有效 URL" }],
      checkedAt,
    };
  }

  const hostname = url.hostname.toLowerCase();
  const blocklist = parseList(env?.SHORTLINK_RISK_BLOCKLIST);
  const allowlist = parseList(env?.SHORTLINK_RISK_ALLOWLIST);

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    addRiskReason(reasons, "protocol", "blocked", "目标 URL 只支持 http 或 https");
  }

  if (requestUrl && code && url.origin === requestUrl.origin && url.pathname === `/s/${code}`) {
    addRiskReason(reasons, "self-redirect", "blocked", "目标 URL 不能指向自身短链");
  }

  if (hostname === "localhost" || hostname.endsWith(".localhost")) {
    addRiskReason(reasons, "localhost", "blocked", "不能跳转到 localhost");
  }

  if (isPrivateIpv4(hostname)) {
    addRiskReason(reasons, "private-ip", "blocked", "不能跳转到私有或保留 IP");
  } else if (isIpv4(hostname)) {
    addRiskReason(reasons, "raw-ip", "warning", "目标使用裸 IP，建议确认来源可信");
  }

  if (hostname === "169.254.169.254") {
    addRiskReason(reasons, "metadata-ip", "blocked", "不能跳转到云元数据地址");
  }

  if (blocklist.has(hostname)) {
    addRiskReason(reasons, "blocklist", "blocked", "目标域名命中阻止列表");
  }

  if (allowlist.size > 0 && !allowlist.has(hostname)) {
    addRiskReason(reasons, "not-allowlisted", "warning", "目标域名不在允许列表中");
  }

  if (url.username || url.password) {
    addRiskReason(reasons, "credentials", "warning", "URL 包含用户名或密码信息");
  }

  if (url.href.length > 240) {
    addRiskReason(reasons, "long-url", "warning", "URL 过长，建议确认没有隐藏跳转参数");
  }

  if (hostname.split(".").length > 4) {
    addRiskReason(reasons, "deep-subdomain", "warning", "子域层级较深，请确认域名可信");
  }

  if (/\.(?:exe|msi|scr|bat|cmd|apk)(?:$|[?#])/i.test(url.pathname)) {
    addRiskReason(reasons, "downloadable", "warning", "目标可能直接下载可执行文件");
  }

  if (["bit.ly", "tinyurl.com", "t.co", "is.gd", "goo.gl", "ow.ly"].includes(hostname)) {
    addRiskReason(reasons, "nested-shortener", "warning", "目标本身是短链服务，可能隐藏真实地址");
  }

  if (hostname.includes("xn--")) {
    addRiskReason(reasons, "punycode", "warning", "目标域名包含 punycode，建议确认不是仿冒域名");
  }

  const status: RiskStatus = reasons.some((reason) => reason.severity === "blocked")
    ? "blocked"
    : reasons.length > 0 ? "warning" : "safe";
  const score = Math.min(100, reasons.reduce((total, reason) => total + (reason.severity === "blocked" ? 60 : 18), 0));

  return {
    status,
    score,
    reasons,
    normalizedUrl: url.href,
    hostname,
    checkedAt,
  };
};

export const validateTargetUrl = (targetUrl: string, requestUrl?: URL, code?: string): string | null => {
  const assessment = assessTargetUrl(targetUrl, requestUrl, code);
  const blockedReason = assessment.reasons.find((reason) => reason.severity === "blocked");
  return blockedReason?.message || null;
};

export const generateCode = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const values = crypto.getRandomValues(new Uint8Array(7));
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join("");
};

export const buildShortUrl = (request: Request, code: string) => `${new URL(request.url).origin}/s/${code}`;

export const isExpired = (link: ShortLink) => !!link.expiresAt && new Date(link.expiresAt).getTime() <= Date.now();

export const makeSummary = async (env: Env, request: Request, link: ShortLink): Promise<ShortLinkSummary> => {
  return makeSummaryFromStats(request, link, await getTotalStats(env, link.code));
};

export const makeSummaryFromStats = (
  request: Request,
  link: ShortLink,
  total: ShortLinkTotalStats,
): ShortLinkSummary => ({
  ...link,
  shortUrl: buildShortUrl(request, link.code),
  totalClicks: total.totalClicks,
  todayClicks: total.todayKey === todayKey() ? total.todayClicks || 0 : 0,
  uniqueVisitors: total.uniqueVisitors,
  lastAccessedAt: total.lastAccessedAt || link.lastAccessedAt,
});

const normalizeReferrer = (value: string | null) => {
  if (!value) return "direct";
  try {
    return new URL(value).hostname || "direct";
  } catch {
    return "unknown";
  }
};

const hashVisitor = async (request: Request, env: Env, code: string) => {
  const source = [
    request.headers.get("CF-Connecting-IP") || "unknown-ip",
    request.headers.get("User-Agent") || "unknown-agent",
    code,
    env.STATS_SALT || env.ADMIN_PASSWORD || "shortlinks",
  ].join("|");
  const data = new TextEncoder().encode(source);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
};

export const recordShortLinkClick = async (env: Env, request: Request, link: ShortLink) => {
  await ensureSchema(env);
  const now = new Date().toISOString();
  const date = todayKey();
  const visitorHash = await hashVisitor(request, env, link.code);
  const totalVisitorKey = `shortlink:visitor:${link.code}:${visitorHash}`;
  const dayVisitorKey = `shortlink:visitor-day:${link.code}:${date}:${visitorHash}`;
  const [daily, totalSeen, daySeen] = await Promise.all([
    getDailyStats(env, link.code, date),
    env.MY_KV.get(totalVisitorKey),
    env.MY_KV.get(dayVisitorKey),
  ]);

  const totalUniqueInc = totalSeen ? 0 : 1;
  const dayUniqueInc = daySeen ? 0 : 1;

  daily.clicks += 1;
  daily.updatedAt = now;
  daily.uniqueVisitors += dayUniqueInc;

  const referrer = normalizeReferrer(request.headers.get("Referer"));
  daily.referrers[referrer] = (daily.referrers[referrer] || 0) + 1;
  const country = request.headers.get("CF-IPCountry") || "unknown";
  daily.countries[country] = (daily.countries[country] || 0) + 1;

  await Promise.all([
    env.DB.prepare(`
      INSERT INTO shortlink_stats_total (
        code, total_clicks, unique_visitors, today_clicks, today_key, last_accessed_at, updated_at
      ) VALUES (?, 1, ?, 1, ?, ?, ?)
      ON CONFLICT(code) DO UPDATE SET
        total_clicks = shortlink_stats_total.total_clicks + 1,
        unique_visitors = shortlink_stats_total.unique_visitors + excluded.unique_visitors,
        today_clicks = CASE
          WHEN shortlink_stats_total.today_key = excluded.today_key THEN shortlink_stats_total.today_clicks + 1
          ELSE 1
        END,
        today_key = excluded.today_key,
        last_accessed_at = excluded.last_accessed_at,
        updated_at = excluded.updated_at
    `).bind(link.code, totalUniqueInc, date, now, now).run(),
    putDailyStats(env, daily),
    env.DB.prepare(
      "UPDATE short_links SET last_accessed_at = ?, updated_at = ? WHERE code = ?",
    ).bind(now, now, link.code).run(),
    totalSeen ? Promise.resolve() : env.MY_KV.put(totalVisitorKey, "1"),
    daySeen ? Promise.resolve() : env.MY_KV.put(dayVisitorKey, "1", { expirationTtl: 60 * 60 * 24 * 45 }),
  ]);
};

export const getDateRange = (days: number) => {
  const dates: string[] = [];
  const current = new Date();
  for (let index = days - 1; index >= 0; index -= 1) {
    const date = new Date(current);
    date.setUTCDate(current.getUTCDate() - index);
    dates.push(date.toISOString().split("T")[0]);
  }
  return dates;
};
