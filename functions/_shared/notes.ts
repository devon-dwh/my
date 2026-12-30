import { ensureSchema } from "./db";
import type { Env } from "./shortlinks";

export interface NoteItem {
  id: number;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NoteInput {
  title?: string;
  content?: string;
  tags?: string[];
  pinned?: boolean;
  isPublic?: boolean;
}

type NoteRow = {
  id: number;
  title: string;
  content: string;
  tags_json: string;
  pinned: number;
  is_public: number;
  created_at: string;
  updated_at: string;
};

const parseTags = (raw: string | null | undefined): string[] => {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => String(item ?? "").trim().slice(0, 20))
      .filter(Boolean)
      .slice(0, 8);
  } catch {
    return [];
  }
};

export const normalizeTags = (raw: unknown): string[] => {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    const tag = String(item ?? "").trim().replace(/^#+/, "").slice(0, 20);
    if (tag && !seen.has(tag)) {
      seen.add(tag);
      result.push(tag);
    }
    if (result.length >= 8) break;
  }
  return result;
};

const rowToNote = (row: NoteRow): NoteItem => ({
  id: row.id,
  title: row.title || "",
  content: row.content,
  tags: parseTags(row.tags_json),
  pinned: row.pinned === 1,
  isPublic: row.is_public === 1,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const listNotes = async (env: Env, includePrivate: boolean): Promise<NoteItem[]> => {
  await ensureSchema(env);
  const query = includePrivate
    ? "SELECT * FROM notes ORDER BY pinned DESC, created_at DESC LIMIT 200"
    : "SELECT * FROM notes WHERE is_public = 1 ORDER BY pinned DESC, created_at DESC LIMIT 200";
  const { results } = await env.DB.prepare(query).all<NoteRow>();
  return (results || []).map(rowToNote);
};

export const getNote = async (env: Env, id: number): Promise<NoteItem | null> => {
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT * FROM notes WHERE id = ?").bind(id).first<NoteRow>();
  return row ? rowToNote(row) : null;
};

export const createNote = async (
  env: Env,
  input: Omit<NoteItem, "id" | "createdAt" | "updatedAt">,
): Promise<NoteItem> => {
  await ensureSchema(env);
  const now = new Date().toISOString();
  const result = await env.DB.prepare(`
    INSERT INTO notes (title, content, tags_json, pinned, is_public, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).bind(
    input.title,
    input.content,
    JSON.stringify(input.tags),
    input.pinned ? 1 : 0,
    input.isPublic ? 1 : 0,
    now,
    now,
  ).run();

  return {
    ...input,
    id: Number(result.meta.last_row_id || 0),
    createdAt: now,
    updatedAt: now,
  };
};

export const updateNote = async (
  env: Env,
  id: number,
  next: Omit<NoteItem, "id" | "createdAt" | "updatedAt">,
): Promise<NoteItem | null> => {
  const existing = await getNote(env, id);
  if (!existing) return null;
  const updatedAt = new Date().toISOString();
  await env.DB.prepare(`
    UPDATE notes
    SET title = ?, content = ?, tags_json = ?, pinned = ?, is_public = ?, updated_at = ?
    WHERE id = ?
  `).bind(
    next.title,
    next.content,
    JSON.stringify(next.tags),
    next.pinned ? 1 : 0,
    next.isPublic ? 1 : 0,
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

export const deleteNote = async (env: Env, id: number): Promise<NoteItem | null> => {
  const existing = await getNote(env, id);
  if (!existing) return null;
  await env.DB.prepare("DELETE FROM notes WHERE id = ?").bind(id).run();
  return existing;
};
