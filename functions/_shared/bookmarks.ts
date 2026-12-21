import { ensureSchema } from "./db";
import type { Env } from "./shortlinks";

export interface Bookmark {
  id: number;
  name: string;
  description: string;
  url: string;
  icon: string;
  category: string;
  color: string;
  createdAt: string;
  updatedAt?: string;
}

export interface BookmarkInput {
  name?: string;
  description?: string;
  url?: string;
  icon?: string;
  category?: string;
  color?: string;
}

type BookmarkRow = {
  id: number;
  name: string;
  description: string;
  url: string;
  icon: string;
  category: string;
  color: string;
  created_at: string;
  updated_at: string | null;
};

const rowToBookmark = (row: BookmarkRow): Bookmark => ({
  id: row.id,
  name: row.name,
  description: row.description,
  url: row.url,
  icon: row.icon,
  category: row.category,
  color: row.color,
  createdAt: row.created_at,
  updatedAt: row.updated_at || undefined,
});

export const validateBookmarkInput = (input: {
  name: string;
  url: string;
  description: string;
  color: string;
}): string | null => {
  if (!input.name.trim() || !input.url.trim()) return "名称和网址不能为空";
  try {
    const parsed = new URL(input.url.trim());
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "网址仅支持 http 或 https";
    }
  } catch {
    return "请输入有效的网址";
  }
  if (input.color && !/^#[0-9a-fA-F]{3,8}$/.test(input.color.trim())) {
    return "颜色格式无效";
  }
  return null;
};

export const listBookmarks = async (env: Env): Promise<Bookmark[]> => {
  await ensureSchema(env);
  const { results } = await env.DB.prepare(
    "SELECT * FROM bookmarks ORDER BY id ASC",
  ).all<BookmarkRow>();
  return (results || []).map(rowToBookmark);
};

export const getBookmark = async (env: Env, id: number): Promise<Bookmark | null> => {
  await ensureSchema(env);
  const row = await env.DB.prepare(
    "SELECT * FROM bookmarks WHERE id = ?",
  ).bind(id).first<BookmarkRow>();
  return row ? rowToBookmark(row) : null;
};

export const createBookmark = async (
  env: Env,
  input: Omit<Bookmark, "id" | "createdAt" | "updatedAt">,
): Promise<Bookmark> => {
  await ensureSchema(env);
  const now = new Date().toISOString();
  const result = await env.DB.prepare(`
    INSERT INTO bookmarks (name, description, url, icon, category, color, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    input.name,
    input.description,
    input.url,
    input.icon,
    input.category,
    input.color,
    now,
    now,
  ).run();

  const id = Number(result.meta.last_row_id || 0);
  return {
    ...input,
    id,
    createdAt: now,
    updatedAt: now,
  };
};

export const updateBookmark = async (
  env: Env,
  id: number,
  next: Omit<Bookmark, "id" | "createdAt">,
): Promise<Bookmark | null> => {
  const existing = await getBookmark(env, id);
  if (!existing) return null;
  const updatedAt = next.updatedAt || new Date().toISOString();
  await env.DB.prepare(`
    UPDATE bookmarks
    SET name = ?, description = ?, url = ?, icon = ?, category = ?, color = ?, updated_at = ?
    WHERE id = ?
  `).bind(
    next.name,
    next.description,
    next.url,
    next.icon,
    next.category,
    next.color,
    updatedAt,
    id,
  ).run();
  return {
    ...existing,
    ...next,
    id,
    updatedAt,
  };
};

export const deleteBookmark = async (env: Env, id: number): Promise<Bookmark | null> => {
  const existing = await getBookmark(env, id);
  if (!existing) return null;
  await env.DB.prepare("DELETE FROM bookmarks WHERE id = ?").bind(id).run();
  return existing;
};
