<script setup lang="ts">
import {
  Eye,
  EyeOff,
  Lock,
  Pencil,
  Pin,
  Plus,
  Search,
  Trash2,
  Unlock,
} from "@lucide/vue";
import { gsap } from "gsap";
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import { toast } from "vue-sonner";
import { clearAdminToken, getAdminToken, setAdminToken, verifyAdminToken } from "../services/adminAuthService";
import { noteService, type NoteItem } from "../services/noteService";

const rootRef = ref<HTMLElement | null>(null);
const notes = ref<NoteItem[]>([]);
const loading = ref(true);
const isAdmin = ref(false);
const showAuthBox = ref(false);
const adminPassword = ref("");
const authBusy = ref(false);

const activeTag = ref("全部");
const keyword = ref("");

const composerOpen = ref(false);
const editingId = ref<number | null>(null);
const titleInput = ref("");
const contentInput = ref("");
const tagsInput = ref("");
const pinnedInput = ref(false);
const publicInput = ref(true);
const saving = ref(false);

let mm: gsap.MatchMedia | null = null;

const allTags = computed(() => {
  const set = new Set<string>();
  for (const item of notes.value) {
    for (const t of item.tags) set.add(t);
  }
  return ["全部", ...Array.from(set)];
});

const filteredNotes = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  return notes.value.filter((item) => {
    if (activeTag.value !== "全部" && !item.tags.includes(activeTag.value)) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
});

const formatTime = (iso: string) =>
  new Date(iso).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

const animateCards = async () => {
  await nextTick();
  mm?.revert();
  if (!rootRef.value) return;
  mm = gsap.matchMedia();
  mm.add(
    { reduce: "(prefers-reduced-motion: reduce)" },
    (ctx) => {
      if (ctx.conditions?.reduce) return;
      gsap.from(".note-card", {
        y: 18,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    rootRef.value,
  );
};

const loadNotes = async () => {
  loading.value = true;
  const res = await noteService.list();
  if (res.success && res.data) {
    notes.value = res.data;
    isAdmin.value = Boolean(res.isAdmin);
  } else {
    toast.error(res.error || "加载闪念失败");
  }
  loading.value = false;
  await animateCards();
};

const unlockAdmin = async () => {
  if (!adminPassword.value.trim()) return;
  authBusy.value = true;
  const res = await verifyAdminToken(adminPassword.value.trim());
  authBusy.value = false;
  if (res.success) {
    setAdminToken(adminPassword.value.trim());
    adminPassword.value = "";
    showAuthBox.value = false;
    toast.success("已解锁管理权限");
    await loadNotes();
  } else {
    toast.error(res.error || "密码不正确");
  }
};

const lockAdmin = async () => {
  clearAdminToken();
  isAdmin.value = false;
  composerOpen.value = false;
  toast.success("已退出管理态");
  await loadNotes();
};

const openCreate = () => {
  editingId.value = null;
  titleInput.value = "";
  contentInput.value = "";
  tagsInput.value = "";
  pinnedInput.value = false;
  publicInput.value = true;
  composerOpen.value = true;
};

const openEdit = (item: NoteItem) => {
  editingId.value = item.id;
  titleInput.value = item.title;
  contentInput.value = item.content;
  tagsInput.value = item.tags.join(" ");
  pinnedInput.value = item.pinned;
  publicInput.value = item.isPublic;
  composerOpen.value = true;
};

const submitNote = async () => {
  if (!contentInput.value.trim()) {
    toast.error("请输入闪念内容");
    return;
  }
  saving.value = true;
  const tags = tagsInput.value
    .split(/[\s,，]+/)
    .map((t) => t.trim().replace(/^#+/, ""))
    .filter(Boolean);

  const payload = {
    title: titleInput.value.trim(),
    content: contentInput.value.trim(),
    tags,
    pinned: pinnedInput.value,
    isPublic: publicInput.value,
  };

  const res = editingId.value
    ? await noteService.update(editingId.value, payload)
    : await noteService.create(payload);

  saving.value = false;
  if (res.success) {
    toast.success(editingId.value ? "闪念已更新" : "闪念已发布");
    composerOpen.value = false;
    editingId.value = null;
    await loadNotes();
  } else {
    toast.error(res.error || "保存失败");
  }
};

const removeNote = async (item: NoteItem) => {
  const res = await noteService.remove(item.id);
  if (res.success) {
    toast.success("已删除");
    notes.value = notes.value.filter((n) => n.id !== item.id);
  } else {
    toast.error(res.error || "删除失败");
  }
};

const togglePin = async (item: NoteItem) => {
  const res = await noteService.update(item.id, { pinned: !item.pinned });
  if (res.success) {
    await loadNotes();
  } else {
    toast.error(res.error || "操作失败");
  }
};

onMounted(() => {
  if (getAdminToken()) isAdmin.value = true;
  loadNotes();
});

onUnmounted(() => {
  mm?.revert();
});
</script>

<template>
  <div ref="rootRef" class="page-shell">
    <div class="container">
      <header class="page-head">
        <div class="page-title-group">
          <h1 class="page-title">闪念</h1>
          <span class="page-meta mono tabular">{{ filteredNotes.length }}</span>
        </div>
        <div class="page-actions">
          <button
            v-if="isAdmin"
            class="btn btn-sm"
            type="button"
            @click="openCreate"
          >
            <Plus :size="14" :stroke-width="2" />
            <span>写一条</span>
          </button>
          <button
            v-if="isAdmin"
            class="btn btn-secondary btn-sm"
            type="button"
            @click="lockAdmin"
          >
            <Unlock :size="13" :stroke-width="1.8" />
            <span>退出管理</span>
          </button>
          <button
            v-else
            class="btn btn-secondary btn-sm"
            type="button"
            @click="showAuthBox = !showAuthBox"
          >
            <Lock :size="13" :stroke-width="1.8" />
            <span>管理</span>
          </button>
        </div>
      </header>

      <form v-if="showAuthBox && !isAdmin" class="surface auth-bar" @submit.prevent="unlockAdmin">
        <input v-model="adminPassword" type="password" placeholder="输入管理员密码以发布或查看私密笔记…" />
        <button class="btn btn-sm" type="submit" :disabled="authBusy || !adminPassword.trim()">
          {{ authBusy ? "验证中…" : "解锁" }}
        </button>
      </form>

      <form v-if="composerOpen && isAdmin" class="surface composer" @submit.prevent="submitNote">
        <div class="composer-row">
          <input v-model="titleInput" type="text" placeholder="标题（选填）" maxlength="80" />
          <input v-model="tagsInput" type="text" placeholder="标签（空格分隔，如 折腾 随想）" />
        </div>
        <textarea
          v-model="contentInput"
          rows="4"
          placeholder="记录此刻的想法、开发碎片或折腾备忘…"
          maxlength="4000"
        />
        <div class="composer-foot">
          <div class="composer-toggles">
            <label class="toggle-chip">
              <input v-model="pinnedInput" type="checkbox" />
              <Pin :size="13" :stroke-width="1.8" />
              <span>置顶</span>
            </label>
            <label class="toggle-chip">
              <input v-model="publicInput" type="checkbox" />
              <Eye v-if="publicInput" :size="13" :stroke-width="1.8" />
              <EyeOff v-else :size="13" :stroke-width="1.8" />
              <span>{{ publicInput ? "公开可见" : "仅自己可见" }}</span>
            </label>
          </div>
          <div class="composer-actions">
            <button class="btn btn-secondary btn-sm" type="button" @click="composerOpen = false">取消</button>
            <button class="btn btn-sm" type="submit" :disabled="saving || !contentInput.trim()">
              {{ saving ? "保存中…" : editingId ? "保存修改" : "发布闪念" }}
            </button>
          </div>
        </div>
      </form>

      <div class="filter-bar">
        <div class="chip-row">
          <button
            v-for="tag in allTags"
            :key="tag"
            type="button"
            class="chip"
            :class="{ active: activeTag === tag }"
            @click="activeTag = tag"
          >
            {{ tag === "全部" ? tag : `#${tag}` }}
          </button>
        </div>

        <div class="search-box">
          <Search :size="14" :stroke-width="1.8" />
          <input v-model="keyword" type="text" placeholder="搜索内容或标签…" />
        </div>
      </div>

      <div v-if="loading" class="state-box surface">
        <div class="spinner" />
      </div>

      <div v-else-if="!filteredNotes.length" class="state-box surface">
        <p class="empty-txt">还没有匹配的闪念记录</p>
      </div>

      <div v-else class="notes-stream">
        <article v-for="item in filteredNotes" :key="item.id" class="surface note-card">
          <header class="note-head">
            <div class="note-badges">
              <span v-if="item.pinned" class="badge badge-accent">
                <Pin :size="11" :stroke-width="2" />
                <span>置顶</span>
              </span>
              <span v-if="!item.isPublic" class="badge">
                <EyeOff :size="11" :stroke-width="2" />
                <span>私密</span>
              </span>
              <time class="mono tabular note-time">{{ formatTime(item.createdAt) }}</time>
            </div>

            <div v-if="isAdmin" class="note-ops">
              <button type="button" class="icon-btn" title="置顶/取消置顶" @click="togglePin(item)">
                <Pin :size="14" :stroke-width="1.8" />
              </button>
              <button type="button" class="icon-btn" title="编辑" @click="openEdit(item)">
                <Pencil :size="14" :stroke-width="1.8" />
              </button>
              <button type="button" class="icon-btn danger" title="删除" @click="removeNote(item)">
                <Trash2 :size="14" :stroke-width="1.8" />
              </button>
            </div>
          </header>

          <h2 v-if="item.title" class="note-title">{{ item.title }}</h2>
          <p class="note-body">{{ item.content }}</p>

          <footer v-if="item.tags.length" class="note-tags">
            <button
              v-for="tag in item.tags"
              :key="tag"
              type="button"
              class="badge mono note-tag-btn"
              @click="activeTag = tag"
            >
              #{{ tag }}
            </button>
          </footer>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-bar {
  display: flex;
  gap: 10px;
  padding: 12px 14px;
  margin-bottom: 16px;
}

.auth-bar input {
  max-width: 340px;
}

.composer {
  display: grid;
  gap: 12px;
  padding: 18px;
  margin-bottom: 18px;
}

.composer-row {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 10px;
}

.composer-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.composer-toggles,
.composer-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.toggle-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: var(--ink-secondary);
  cursor: pointer;
}

.toggle-chip input {
  width: auto;
  min-height: auto;
}

.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.search-box {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
  color: var(--ink-muted);
  min-width: 240px;
  transition: border-color var(--t-fast), box-shadow var(--t-fast);
}

.search-box svg {
  flex-shrink: 0;
}

.search-box input {
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 !important;
  min-height: 0 !important;
  height: 100%;
  font-size: 0.84rem;
  box-shadow: none !important;
  outline: none !important;
}

.search-box input:focus {
  border: 0 !important;
  box-shadow: none !important;
}

.search-box:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
  color: var(--ink);
}

.notes-stream {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.note-card {
  padding: 18px 20px;
  display: grid;
  gap: 10px;
  align-content: start;
}

.note-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.note-badges {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.note-time {
  font-size: 0.74rem;
  color: var(--ink-muted);
}

.note-ops {
  display: inline-flex;
  gap: 4px;
}

.icon-btn {
  width: 28px;
  height: 28px;
  display: inline-grid;
  place-items: center;
  border-radius: var(--radius-xs);
  color: var(--ink-muted);
  transition: background-color var(--t-fast), color var(--t-fast);
}

.icon-btn:hover {
  background-color: var(--bg-subtle);
  color: var(--ink);
}

.icon-btn.danger:hover {
  color: var(--danger);
}

.note-title {
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.note-body {
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--ink-secondary);
  white-space: pre-wrap;
  word-break: break-word;
}

.note-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
}

.note-tag-btn {
  cursor: pointer;
}

.empty-txt {
  color: var(--ink-muted);
  font-size: 0.88rem;
}

@media (max-width: 760px) {
  .composer-row,
  .notes-stream {
    grid-template-columns: 1fr;
  }

  .search-box {
    width: 100%;
  }
}
</style>
