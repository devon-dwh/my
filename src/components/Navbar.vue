<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useTheme } from "../composables/useTheme";

defineOptions({ name: "SiteNavbar" });

const emit = defineEmits<{ "open-palette": [] }>();

const route = useRoute();
const router = useRouter();
const { theme, toggleTheme } = useTheme();

const mobileOpen = ref(false);
const toolsOpen = ref(false);
const toolsMenuRef = ref<HTMLElement | null>(null);

const tools = [
  { label: "AI 生图", desc: "文生图工作室", to: "/generate-image" },
  { label: "图片空间", desc: "R2 图库管理", to: "/image" },
  { label: "网站收藏", desc: "常用工具导航", to: "/bookmarks" },
  { label: "短链中心", desc: "短码生成与统计", to: "/links" },
  { label: "API 密钥", desc: "密钥与余额管理", to: "/apikeys" },
  { label: "访问分析", desc: "实时日志与日报", to: "/visits" },
  { label: "技术笔记", desc: "私有文档归档", to: "/tutorial" },
  { label: "收藏后台", desc: "维护书签数据", to: "/admin" },
];

const isToolRoute = computed(() => tools.some((item) => item.to === route.path));

const closeAll = () => {
  mobileOpen.value = false;
  toolsOpen.value = false;
  document.body.style.overflow = "";
};

const toggleMobile = () => {
  mobileOpen.value = !mobileOpen.value;
  toolsOpen.value = false;
  document.body.style.overflow = mobileOpen.value ? "hidden" : "";
};

const navigateSection = async (sectionId: string) => {
  closeAll();
  if (route.path !== "/") {
    await router.push("/");
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return;
  }
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
};

const handleDocumentClick = (event: MouseEvent) => {
  if (toolsOpen.value && toolsMenuRef.value && !toolsMenuRef.value.contains(event.target as Node)) {
    toolsOpen.value = false;
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") closeAll();
};

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener("click", handleDocumentClick);
  window.removeEventListener("keydown", handleKeydown);
  document.body.style.overflow = "";
});

watch(() => route.fullPath, closeAll);
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" aria-label="Devon 首页">
        <span class="brand-mark" aria-hidden="true">D</span>
        <span class="brand-name">Devon</span>
      </RouterLink>

      <nav class="nav-primary" aria-label="主导航">
        <RouterLink class="nav-item" :class="{ active: route.path === '/' }" to="/">首页</RouterLink>
        <button class="nav-item" type="button" @click="navigateSection('projects')">作品</button>
        <RouterLink class="nav-item" :class="{ active: route.path === '/messages' }" to="/messages">留言</RouterLink>

        <div ref="toolsMenuRef" class="tools-dropdown">
          <button
            class="nav-item nav-trigger"
            :class="{ active: isToolRoute || toolsOpen }"
            type="button"
            :aria-expanded="toolsOpen"
            aria-haspopup="menu"
            @click="toolsOpen = !toolsOpen"
          >
            <span>工作台</span>
            <svg class="chevron" :class="{ open: toolsOpen }" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div v-if="toolsOpen" class="dropdown-panel" role="menu">
            <RouterLink
              v-for="tool in tools"
              :key="tool.to"
              class="dropdown-item"
              :class="{ active: route.path === tool.to }"
              :to="tool.to"
              role="menuitem"
            >
              <strong>{{ tool.label }}</strong>
              <span>{{ tool.desc }}</span>
            </RouterLink>
          </div>
        </div>
      </nav>

      <div class="header-utils">
        <button
          class="cmd-trigger"
          type="button"
          aria-label="打开命令面板"
          @click="emit('open-palette')"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M13.5 13.5L17 17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <span class="cmd-label">跳转</span>
          <kbd class="mono">⌘K</kbd>
        </button>

        <button
          class="util-btn"
          type="button"
          :aria-label="theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
          @click="toggleTheme"
        >
          <svg v-if="theme === 'dark'" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 20 20" aria-hidden="true">
            <path d="M16.2 12.6A6.5 6.5 0 0 1 7.4 3.8a6.5 6.5 0 1 0 8.8 8.8Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          </svg>
        </button>

        <button
          class="util-btn mobile-toggle"
          type="button"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-drawer"
          aria-label="打开菜单"
          @click="toggleMobile"
        >
          <svg v-if="!mobileOpen" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3.5 6.5h13M3.5 13.5h13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" id="mobile-drawer" class="mobile-drawer">
      <div class="container mobile-drawer-inner">
        <div class="mobile-group">
          <RouterLink class="mobile-link" to="/">首页</RouterLink>
          <button class="mobile-link" type="button" @click="navigateSection('projects')">作品</button>
          <RouterLink class="mobile-link" to="/messages">留言</RouterLink>
        </div>

        <div class="mobile-divider" />

        <div class="mobile-tools-grid">
          <RouterLink
            v-for="tool in tools"
            :key="tool.to"
            class="mobile-tool"
            :class="{ active: route.path === tool.to }"
            :to="tool.to"
          >
            <strong>{{ tool.label }}</strong>
            <span>{{ tool.desc }}</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: var(--header-bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(12px);
}

.header-inner {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-mark {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-xs);
  background-color: var(--ink);
  color: var(--bg);
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 800;
  transition: background-color var(--t-fast), color var(--t-fast);
}

.brand:hover .brand-mark {
  background-color: var(--accent);
  color: var(--accent-fg);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.nav-primary {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--radius-sm);
  color: var(--ink-secondary);
  font-size: 0.88rem;
  font-weight: 500;
  transition: background-color var(--t-fast), color var(--t-fast);
}

.nav-item:hover,
.nav-item.active {
  color: var(--ink);
  background-color: var(--bg-subtle);
}

.nav-item.active {
  font-weight: 600;
}

.tools-dropdown {
  position: relative;
}

.chevron {
  width: 14px;
  height: 14px;
  transition: transform var(--t-fast);
}

.chevron.open {
  transform: rotate(180deg);
}

.dropdown-panel {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  width: 440px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 8px;
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
}

.dropdown-item {
  display: grid;
  gap: 2px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  transition: background-color var(--t-fast);
}

.dropdown-item:hover,
.dropdown-item.active {
  background-color: var(--bg-subtle);
}

.dropdown-item strong {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--ink);
}

.dropdown-item.active strong {
  color: var(--accent);
}

.dropdown-item span {
  font-size: 0.76rem;
  color: var(--ink-muted);
}

.header-utils {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cmd-trigger {
  height: 34px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg-elevated);
  color: var(--ink-muted);
  font-size: 0.8rem;
  transition: border-color var(--t-fast), color var(--t-fast);
}

.cmd-trigger:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}

.cmd-trigger svg {
  width: 15px;
  height: 15px;
}

.cmd-trigger kbd {
  padding: 1px 5px;
  border: 1px solid var(--border);
  border-radius: 3px;
  background-color: var(--bg-subtle);
  color: var(--ink-secondary);
  font-size: 0.7rem;
}

.util-btn {
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg-elevated);
  color: var(--ink-secondary);
  transition: border-color var(--t-fast), color var(--t-fast), background-color var(--t-fast);
}

.util-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
  background-color: var(--bg-subtle);
}

.util-btn svg {
  width: 16px;
  height: 16px;
}

.mobile-toggle {
  display: none;
}

.mobile-drawer {
  border-top: 1px solid var(--border);
  background-color: var(--bg-elevated);
  max-height: calc(100dvh - 60px);
  overflow-y: auto;
}

.mobile-drawer-inner {
  padding: 16px 0 28px;
  display: grid;
  gap: 16px;
}

.mobile-group {
  display: grid;
  gap: 4px;
}

.mobile-link {
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 0 12px;
  border-radius: var(--radius-sm);
  color: var(--ink);
  font-size: 0.96rem;
  font-weight: 600;
  text-align: left;
}

.mobile-link:hover {
  background-color: var(--bg-subtle);
}

.mobile-divider {
  height: 1px;
  background-color: var(--border);
}

.mobile-tools-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.mobile-tool {
  display: grid;
  gap: 2px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
}

.mobile-tool.active {
  border-color: var(--accent);
}

.mobile-tool strong {
  font-size: 0.86rem;
  color: var(--ink);
}

.mobile-tool span {
  font-size: 0.74rem;
  color: var(--ink-muted);
}

@media (max-width: 780px) {
  .nav-primary,
  .cmd-label,
  .cmd-trigger kbd {
    display: none;
  }

  .cmd-trigger {
    width: 34px;
    padding: 0;
    justify-content: center;
  }

  .mobile-toggle {
    display: inline-flex;
  }
}
</style>
