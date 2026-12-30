import { ensureSchema } from "../../_shared/db";
import { jsonResponse, optionsResponse, type Env } from "../../_shared/shortlinks";

const LIKE_KEY = "site_likes";

const readLikes = async (env: Env): Promise<number> => {
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT value FROM meta WHERE key = ?")
    .bind(LIKE_KEY)
    .first<{ value: string }>();
  const parsed = Number.parseInt(row?.value ?? "0", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const likes = await readLikes(env);
    return jsonResponse({ success: true, data: { likes } });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ env }) => {
  try {
    await ensureSchema(env);
    await env.DB.prepare(`
      INSERT INTO meta (key, value) VALUES (?, '1')
      ON CONFLICT(key) DO UPDATE SET value = CAST(CAST(value AS INTEGER) + 1 AS TEXT)
    `).bind(LIKE_KEY).run();
    const likes = await readLikes(env);
    return jsonResponse({ success: true, data: { likes } });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};
