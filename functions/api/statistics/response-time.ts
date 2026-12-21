import {
  getResponseTimeStats,
  jsonResponse,
  optionsResponse,
  type Env,
} from "../../_shared/statistics";
import { ensureSchema } from "../../_shared/db";

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const body = await request.json().catch(() => ({})) as { responseTime?: number };
    const responseTime = Number(body.responseTime);

    if (!Number.isFinite(responseTime) || responseTime <= 0 || responseTime > 60000) {
      return jsonResponse({ success: false, error: "无效响应时间" }, 400);
    }

    await ensureSchema(env);
    const now = new Date().toISOString();
    await env.DB.prepare(`
      INSERT INTO stats_response_time (id, average_response_time, total_samples, updated_at)
      VALUES (1, ?, 1, ?)
      ON CONFLICT(id) DO UPDATE SET
        average_response_time = (
          (stats_response_time.average_response_time * stats_response_time.total_samples) + excluded.average_response_time
        ) / (stats_response_time.total_samples + 1),
        total_samples = stats_response_time.total_samples + 1,
        updated_at = excluded.updated_at
    `).bind(responseTime, now).run();

    const stats = await getResponseTimeStats(env);

    return jsonResponse({
      success: true,
      data: {
        averageResponseTime: Math.round(stats.averageResponseTime),
        currentResponseTime: Math.round(responseTime),
      },
    });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};
