import {
  jsonResponse,
  optionsResponse,
  requireAuth,
  type Env,
} from "../../_shared/shortlinks";
import {
  createNote,
  listNotes,
  normalizeTags,
  type NoteInput,
} from "../../_shared/notes";

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const isAdmin = requireAuth(request, env) === null;
    const notes = await listNotes(env, isAdmin);
    return jsonResponse({ success: true, data: notes, isAdmin });
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const authError = requireAuth(request, env);
    if (authError) return authError;

    const body = await request.json() as NoteInput;
    const content = (body.content || "").trim().slice(0, 4000);
    if (!content) {
      return jsonResponse({ success: false, error: "笔记内容不能为空" }, 400);
    }

    const created = await createNote(env, {
      title: (body.title || "").trim().slice(0, 80),
      content,
      tags: normalizeTags(body.tags),
      pinned: Boolean(body.pinned),
      isPublic: body.isPublic !== false,
    });

    return jsonResponse({ success: true, data: created }, 201);
  } catch (error) {
    return jsonResponse({ success: false, error: (error as Error).message }, 500);
  }
};
