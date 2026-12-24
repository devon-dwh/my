<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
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
  action: () => void;
}

const commands = computed<CommandItem[]>(() => [
  { id: "home", label: "首页", hint: "/", group: "页面", action: () => router.push("/") },
  { id: "messages", label: "留言墙", hint: "/messages", group: "页面", action: () => router.push("/messages") },
  { id: "generate", label: "AI 生图工作室", hint: "/generate-image", group: "工作台", action: () => router.push("/generate-image") },
  { id: "image", label: "图片空间", hint: "/image", group: "工作台", action: () => router.push("/image") },
  { id: "bookmarks", label: "网站收藏", hint: "/bookmarks", group: "工作台", action: () => router.push("/bookmarks") },
  { id: "links", label: "短链中心", hint: "/links", group: "工作台", action: () => router.push("/links") },
  { id: "apikeys", label: "API 密钥管理", hint: "/apikeys", group: "工作台", action: () => router.push("/apikeys") },
  { id: "visits", label: "访问分析与日报", hint: "/visits", group: "工作台", action: () => router.push("/visits") },
  { id: "tutorial", label: "技术笔记", hint: "/tutorial", group: "工作台", action: () => router.push("/tutorial") },
  { id: "admin", label: "收藏后台", hint: "/admin", group: "工作台", action: () => router.push("/admin") },
  {
    id: "qq",
    label: "QQ群解析",
    hint: "qq.jisoolove.top",
    group: "外部项目",
    action: () => window.open("https://qq.jisoolove.top", "_blank", "noopener,noreferrer"),
  },
  {
    id: "remind",
    label: "提醒中心",
    hint: "remind.jisoolove.top",
    group: "外部项目",
    action: () => window.open("https://remind.jisoolove.top", "_blank", "noopener,noreferrer"),
  },
  {
    id: "theme",
    label: theme.value === "dark" ? "切换到浅色模式" : "切换到深色模式",
    hint: "Theme",
    group: "外观",
    action: () => toggleTheme(),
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

const run = (item?: CommandItem) => {
  if (!item) return;
  item.action();
  emit("close");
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
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M13.5 13.5L17 17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            placeholder="输入页面名称、工具或切换主题..."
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
            @click="run(item)"
          >
            <span class="palette-item-main">
              <span class="palette-group">{{ item.group }}</span>
              <strong>{{ item.label }}</strong>
            </span>
            <span class="palette-hint mono">{{ item.hint }}</span>
          </button>

          <p v-if="!filtered.length" class="palette-empty">没有匹配项</p>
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
}

.palette-dialog {
  width: min(540px, 100%);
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

.palette-search svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.palette-search input {
  border: 0;
  padding: 4px 0;
  min-height: 28px;
  background: transparent;
  box-shadow: none;
}

.palette-search input:focus {
  box-shadow: none;
}

.palette-search kbd {
  flex-shrink: 0;
  padding: 2px 6px;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  color: var(--ink-muted);
  font-size: 0.7rem;
}

.palette-list {
  max-height: min(56vh, 380px);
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
  padding: 10px 12px;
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

.palette-group {
  flex-shrink: 0;
  padding: 2px 6px;
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border);
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.palette-item.active .palette-group {
  border-color: var(--border-strong);
}

.palette-item strong {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.palette-hint {
  flex-shrink: 0;
  color: var(--ink-muted);
  font-size: 0.76rem;
}

.palette-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--ink-muted);
  font-size: 0.86rem;
}
</style>
