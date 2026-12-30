import {
  jsonResponse,
  optionsResponse,
  requireAuth,
  type Env,
} from "../../_shared/shortlinks";
import {
  deleteNote,
  getNote,
  normalizeTags,
  updateNote,
  type NoteInput,
} from "../../_shared/notes";

const parseId = (raw: unknown) => {
  const id = Number.parseInt(String(raw ?? ""), 10);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestPut: PagesFunction<Env> = async ({ request, env, params }) => {
  try {
    const authError = requireAuth(request, env);
    if (authError) return authError;

    const id = parseId(params.id);
    if (!id) return jsonResponse({ success: false, error: "Invalid ID" }, 400);

    const existing = await getNote(env, id);
    if (!existing) return jsonResponse({ success: false, error: "笔记不存在" }, 404);

    const body = await request.json() as NoteInput;
    const content = (body.content ?? existing.content).trim().slice(0, 4000);
    if (!content) {
      return jsonResponse({ success: false, error: "笔记内容不能为空" }, 400);
    }

    const updated = await updateNote(env, id, {
      title: (body.title ?? existing.title).trim().slice(0, 80),
      content,
      tags: body.tags !== undefined ? normalizeTags(body.tags) : existing.tags,
      pinned: body.pinned !== undefined ? Boolean(body.pinned) : existing.pinned,
      isPublic: body.isPublic !== undefined ? Boolean(body.isPublic) : existing.isPublic,
    });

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

    const deleted = await deleteNote(env, id);
    if (!deleted) return jsonResponse({ success: false, error: "笔记不存在" }, 404);

    return jsonResponse({ success: true, data: deleted });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};
