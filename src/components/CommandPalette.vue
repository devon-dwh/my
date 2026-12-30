<script setup lang="ts">
import {
  Activity,
  Bookmark,
  Compass,
  ExternalLink,
  Home,
  Image as ImageIcon,
  KeyRound,
  Link2,
  MessageSquare,
  Moon,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Wrench,
} from "@lucide/vue";
import { type Component, computed, nextTick, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useTheme } from "../composables/useTheme";

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();

const router = useRouter();
const { theme, toggleTheme } = useTheme();

const query = ref("");
const activeIndex = ref(0);
const inputRef = ref<HTMLInputElement | null>(null);

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: Component;
  action: (event?: MouseEvent) => void;
}

const commands = computed<CommandItem[]>(() => [
  { id: "home", label: "首页", hint: "/", group: "页面", icon: Home, action: () => router.push("/") },
  { id: "locate", label: "光速定位 (Roughly Here)", hint: "/locate", group: "实验", icon: Compass, action: () => router.push("/locate") },
  { id: "notes", label: "闪念笔记", hint: "/notes", group: "空间", icon: Sparkles, action: () => router.push("/notes") },
  { id: "tools", label: "开发者工具箱", hint: "/tools", group: "效率", icon: Wrench, action: () => router.push("/tools") },
  { id: "image", label: "图片", hint: "/image", group: "空间", icon: ImageIcon, action: () => router.push("/image") },
  { id: "bookmarks", label: "收藏", hint: "/bookmarks", group: "空间", icon: Bookmark, action: () => router.push("/bookmarks") },
  { id: "links", label: "短链", hint: "/links", group: "空间", icon: Link2, action: () => router.push("/links") },
  { id: "apikeys", label: "密钥", hint: "/apikeys", group: "空间", icon: KeyRound, action: () => router.push("/apikeys") },
  { id: "visits", label: "访问", hint: "/visits", group: "空间", icon: Activity, action: () => router.push("/visits") },
  { id: "messages", label: "留言", hint: "/messages", group: "空间", icon: MessageSquare, action: () => router.push("/messages") },
  { id: "admin", label: "后台", hint: "/admin", group: "空间", icon: SlidersHorizontal, action: () => router.push("/admin") },
  {
    id: "qq",
    label: "QQ群解析",
    hint: "qq.jisoolove.top",
    group: "外部",
    icon: ExternalLink,
    action: () => window.open("https://qq.jisoolove.top", "_blank", "noopener,noreferrer"),
  },
  {
    id: "remind",
    label: "提醒中心",
    hint: "remind.jisoolove.top",
    group: "外部",
    icon: ExternalLink,
    action: () => window.open("https://remind.jisoolove.top", "_blank", "noopener,noreferrer"),
  },
  {
    id: "theme",
    label: theme.value === "dark" ? "切换到白昼" : "切换到夜间",
    hint: "Theme",
    group: "外观",
    icon: theme.value === "dark" ? Sun : Moon,
    action: (e) => toggleTheme(e),
  },
]);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return commands.value;
  return commands.value.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q),
  );
});

const run = (item?: CommandItem, event?: MouseEvent) => {
  if (!item) return;
  emit("close");
  item.action(event);
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    emit("close");
    return;
  }
  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeIndex.value = filtered.value.length ? (activeIndex.value + 1) % filtered.value.length : 0;
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeIndex.value = filtered.value.length
      ? (activeIndex.value - 1 + filtered.value.length) % filtered.value.length
      : 0;
  } else if (event.key === "Enter") {
    event.preventDefault();
    run(filtered.value[activeIndex.value]);
  }
};

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      query.value = "";
      activeIndex.value = 0;
      await nextTick();
      inputRef.value?.focus();
    }
  },
);

watch(filtered, () => {
  activeIndex.value = 0;
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="palette-backdrop" @click="emit('close')">
      <div
        class="palette-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="快速跳转"
        @click.stop
        @keydown="onKeydown"
      >
        <div class="palette-search">
          <Search :size="16" :stroke-width="1.8" />
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            placeholder="跳转空间或切换主题…"
            aria-label="搜索命令"
          />
          <kbd class="mono">ESC</kbd>
        </div>

        <div class="palette-list" role="listbox">
          <button
            v-for="(item, index) in filtered"
            :key="item.id"
            type="button"
            class="palette-item"
            :class="{ active: index === activeIndex }"
            role="option"
            :aria-selected="index === activeIndex"
            @mouseenter="activeIndex = index"
            @click="run(item, $event)"
          >
            <span class="palette-item-main">
              <span class="palette-icon">
                <component :is="item.icon" :size="15" :stroke-width="1.75" />
              </span>
              <strong>{{ item.label }}</strong>
              <span class="palette-group">{{ item.group }}</span>
            </span>
            <span class="palette-hint mono">{{ item.hint }}</span>
          </button>

          <p v-if="!filtered.length" class="palette-empty">无匹配项</p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1600;
  display: grid;
  justify-items: center;
  align-items: start;
  padding: min(14vh, 110px) 16px 24px;
  background-color: var(--backdrop);
  backdrop-filter: blur(8px);
}

.palette-dialog {
  width: min(500px, 100%);
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  box-shadow: var(--shadow-modal);
  overflow: hidden;
}

.palette-search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  color: var(--ink-muted);
}

.palette-search input {
  border: 0 !important;
  padding: 4px 0 !important;
  min-height: 28px !important;
  background: transparent !important;
  box-shadow: none !important;
}

.palette-search input:focus {
  border: 0 !important;
  box-shadow: none !important;
}

.palette-search kbd {
  flex-shrink: 0;
  padding: 2px 7px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-subtle);
  color: var(--ink-muted);
  font-size: 0.68rem;
}

.palette-list {
  max-height: min(56vh, 360px);
  overflow-y: auto;
  padding: 6px;
  display: grid;
  gap: 2px;
}

.palette-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  text-align: left;
  transition: background-color var(--t-fast);
}

.palette-item.active {
  background-color: var(--bg-subtle);
}

.palette-item-main {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.palette-icon {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border);
  color: var(--ink-secondary);
}

.palette-item.active .palette-icon {
  color: var(--accent);
  border-color: var(--accent-soft);
  background-color: var(--accent-soft);
}

.palette-group {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  background-color: var(--bg-subtle);
  color: var(--ink-muted);
  font-size: 0.68rem;
}

.palette-item strong {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ink);
}

.palette-hint {
  flex-shrink: 0;
  color: var(--ink-muted);
  font-size: 0.74rem;
}

.palette-empty {
  padding: 24px 16px;
  text-align: center;
  color: var(--ink-muted);
  font-size: 0.84rem;
}
</style>
