import {
  getDateRange,
  type Env,
} from "./shortlinks";
import {
  getDayDetailStats,
  getDayStats,
  getResponseTimeStats,
} from "./statistics";
import { listImages } from "./images";
import { listMessages } from "./messages";
import { ensureSchema } from "./db";

export interface ReportItem {
  name: string;
  value: number;
}

export interface DailySiteReport {
  date: string;
  generatedAt: string;
  visitors: number;
  visits: number;
  topPaths: ReportItem[];
  countries: ReportItem[];
  cities: ReportItem[];
  referrers: ReportItem[];
  hourly: Array<{ hour: string; value: number }>;
  responseTime: number;
  shortlinks: {
    totalClicks: number;
    uniqueVisitors: number;
    topLinks: Array<ReportItem & { code: string }>;
  };
  images: {
    total: number;
    uploadedToday: number;
  };
  messages: {
    total: number;
    createdToday: number;
  };
}

export interface DailySiteReportSummary {
  date: string;
  generatedAt: string;
  visitors: number;
  visits: number;
  totalClicks: number;
  topPath?: string;
  topCountry?: string;
}

const topItems = (record: Record<string, number>, limit = 6): ReportItem[] => Object.entries(record)
  .map(([name, value]) => ({ name, value }))
  .sort((left, right) => right.value - left.value)
  .slice(0, limit);

const putDailyReport = async (env: Env, report: DailySiteReport) => {
  await ensureSchema(env);
  await env.DB.prepare(`
    INSERT INTO daily_reports (date, report_json, generated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(date) DO UPDATE SET
      report_json = excluded.report_json,
      generated_at = excluded.generated_at
  `).bind(report.date, JSON.stringify(report), report.generatedAt).run();
};

export const generateDailyReport = async (env: Env, date: string): Promise<DailySiteReport> => {
  await ensureSchema(env);
  const [dayStats, dayDetail, responseStats, linkStatsResult, images, messages] = await Promise.all([
    getDayStats(env, date),
    getDayDetailStats(env, date),
    getResponseTimeStats(env),
    env.DB.prepare(`
      SELECT
        l.code,
        l.title,
        COALESCE(d.clicks, 0) AS daily_clicks,
        COALESCE(d.unique_visitors, 0) AS daily_unique,
        COALESCE(t.today_clicks, 0) AS today_clicks,
        t.today_key
      FROM short_links l
      LEFT JOIN shortlink_stats_daily d ON l.code = d.code AND d.date = ?
      LEFT JOIN shortlink_stats_total t ON l.code = t.code
      WHERE l.deleted_at IS NULL
    `).bind(date).all<{
      code: string;
      title: string;
      daily_clicks: number;
      daily_unique: number;
      today_clicks: number;
      today_key: string | null;
    }>(),
    listImages(env).catch(() => []),
    listMessages(env).catch(() => []),
  ]);

  const topLinks = [] as Array<ReportItem & { code: string }>;
  let totalClicks = 0;
  let uniqueVisitors = 0;
  const isToday = date === new Date().toISOString().split("T")[0];

  for (const row of linkStatsResult.results || []) {
    totalClicks += row.daily_clicks;
    uniqueVisitors += row.daily_unique;
    if (row.daily_clicks > 0) {
      topLinks.push({ code: row.code, name: row.title, value: row.daily_clicks });
    } else if (isToday && row.today_key === date && row.today_clicks > 0) {
      topLinks.push({ code: row.code, name: row.title, value: row.today_clicks });
    }
  }

  const report: DailySiteReport = {
    date,
    generatedAt: new Date().toISOString(),
    visitors: dayStats.visitors,
    visits: dayDetail.visits,
    topPaths: topItems(dayDetail.paths),
    countries: topItems(dayDetail.countries),
    cities: topItems(dayDetail.cities),
    referrers: topItems(dayDetail.referrers),
    hourly: Array.from({ length: 24 }, (_, index) => {
      const hour = String(index).padStart(2, "0");
      return { hour, value: dayDetail.hours[hour] || 0 };
    }),
    responseTime: Math.round(responseStats.averageResponseTime),
    shortlinks: {
      totalClicks,
      uniqueVisitors,
      topLinks: topLinks.sort((left, right) => right.value - left.value).slice(0, 6),
    },
    images: {
      total: images.length,
      uploadedToday: images.filter((image) => image.createdAt?.startsWith(date)).length,
    },
    messages: {
      total: messages.length,
      createdToday: messages.filter((message) => message.createdAt?.startsWith(date)).length,
    },
  };

  await putDailyReport(env, report);
  return report;
};

export const getDailyReport = async (env: Env, date: string): Promise<DailySiteReport> => {
  await ensureSchema(env);
  const row = await env.DB.prepare(
    "SELECT report_json FROM daily_reports WHERE date = ?",
  ).bind(date).first<{ report_json: string }>();
  if (row?.report_json) return JSON.parse(row.report_json) as DailySiteReport;
  return generateDailyReport(env, date);
};

export const getDailyReportSummaries = async (env: Env, days: number): Promise<DailySiteReportSummary[]> => {
  const dates = getDateRange(Math.max(1, Math.min(days, 31)));
  const reports = await Promise.all(dates.map((date) => getDailyReport(env, date)));
  return reports.reverse().map((report) => ({
    date: report.date,
    generatedAt: report.generatedAt,
    visitors: report.visitors,
    visits: report.visits,
    totalClicks: report.shortlinks.totalClicks,
    topPath: report.topPaths[0]?.name,
    topCountry: report.countries[0]?.name,
  }));
};
