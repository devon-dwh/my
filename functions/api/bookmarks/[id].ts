import {
  jsonResponse,
  optionsResponse,
  requireAuth,
  type Env,
} from "../../_shared/shortlinks";
import {
  deleteBookmark,
  getBookmark,
  updateBookmark,
  validateBookmarkInput,
  type BookmarkInput,
} from "../../_shared/bookmarks";

const parseId = (raw: unknown) => {
  const id = Number.parseInt(String(raw ?? ""), 10);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestGet: PagesFunction<Env> = async ({ env, params }) => {
  try {
    const id = parseId(params.id);
    if (!id) return jsonResponse({ success: false, error: "Invalid ID" }, 400);

    const bookmark = await getBookmark(env, id);
    if (!bookmark) return jsonResponse({ success: false, error: "书签不存在" }, 404);

    return jsonResponse({ success: true, data: bookmark });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};

export const onRequestPut: PagesFunction<Env> = async ({ request, env, params }) => {
  try {
    const authError = requireAuth(request, env);
    if (authError) return authError;

    const id = parseId(params.id);
    if (!id) return jsonResponse({ success: false, error: "Invalid ID" }, 400);

    const existing = await getBookmark(env, id);
    if (!existing) return jsonResponse({ success: false, error: "书签不存在" }, 404);

    const body = await request.json() as BookmarkInput;
    const next = {
      name: (body.name ?? existing.name).trim().slice(0, 60),
      description: (body.description ?? existing.description).trim().slice(0, 240),
      url: (body.url ?? existing.url).trim(),
      icon: (body.icon ?? existing.icon).trim().slice(0, 8) || "LK",
      category: (body.category ?? existing.category).trim().slice(0, 32) || "其他",
      color: (body.color ?? existing.color).trim() || "#f2a0b5",
      updatedAt: new Date().toISOString(),
    };

    const validationError = validateBookmarkInput(next);
    if (validationError) return jsonResponse({ success: false, error: validationError }, 400);

    const updated = await updateBookmark(env, id, next);
    return jsonResponse({ success: true, data: updated });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};

export const onRequestDelete: PagesFunction<Env> = async ({ request, env, params }) => {
  try {
    const authError = requireAuth(request, env);
    if (authError) return authError;

    const id = parseId(params.id);
    if (!id) return jsonResponse({ success: false, error: "Invalid ID" }, 400);

    const deleted = await deleteBookmark(env, id);
    if (!deleted) return jsonResponse({ success: false, error: "书签不存在" }, 404);

    return jsonResponse({ success: true, data: deleted });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};
