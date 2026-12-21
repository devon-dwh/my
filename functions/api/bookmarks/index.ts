import {
  jsonResponse,
  optionsResponse,
  requireAuth,
  type Env,
} from "../../_shared/shortlinks";
import {
  createBookmark,
  listBookmarks,
  validateBookmarkInput,
  type BookmarkInput,
} from "../../_shared/bookmarks";

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    return jsonResponse({ success: true, data: await listBookmarks(env) });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const authError = requireAuth(request, env);
    if (authError) return authError;

    const body = await request.json() as BookmarkInput;
    const payload = {
      name: (body.name || "").trim().slice(0, 60),
      description: (body.description || "").trim().slice(0, 240),
      url: (body.url || "").trim(),
      icon: (body.icon || "LK").trim().slice(0, 8) || "LK",
      category: (body.category || "其他").trim().slice(0, 32) || "其他",
      color: (body.color || "#f2a0b5").trim(),
    };

    const validationError = validateBookmarkInput(payload);
    if (validationError) return jsonResponse({ success: false, error: validationError }, 400);

    const created = await createBookmark(env, payload);
    return jsonResponse({ success: true, data: created }, 201);
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};
