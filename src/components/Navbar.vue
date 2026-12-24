<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { useTheme } from "../composables/useTheme";

defineOptions({ name: "SiteNavbar" });

const emit = defineEmits<{ "open-palette": [] }>();

const route = useRoute();
const { theme, toggleTheme } = useTheme();
const mobileOpen = ref(false);

const navItems = [
  { label: "首页", to: "/" },
  { label: "图片", to: "/image" },
  { label: "收藏", to: "/bookmarks" },
  { label: "短链", to: "/links" },
  { label: "密钥", to: "/apikeys" },
  { label: "访问", to: "/visits" },
  { label: "留言", to: "/messages" },
  { label: "后台", to: "/admin" },
];

const closeMobile = () => {
  mobileOpen.value = false;
  document.body.style.overflow = "";
};

const toggleMobile = () => {
  mobileOpen.value = !mobileOpen.value;
  document.body.style.overflow = mobileOpen.value ? "hidden" : "";
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") closeMobile();
};

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
watch(() => route.fullPath, closeMobile);
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" aria-label="Devon">
        <span class="brand-dot" aria-hidden="true" />
        <span class="brand-name">Devon</span>
      </RouterLink>

      <nav class="nav-pill" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          class="nav-link"
          :class="{ active: route.path === item.to }"
          :to="item.to"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="header-utils">
        <button
          class="util-pill"
          type="button"
          aria-label="命令面板"
          @click="emit('open-palette')"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M13.5 13.5L17 17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <kbd class="mono">⌘K</kbd>
        </button>

        <button
          class="theme-btn"
          type="button"
          :aria-label="theme === 'dark' ? '切换到白昼' : '切换到夜间'"
          @click="toggleTheme($event)"
        >
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7" />
            <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
          </svg>
        </button>

        <button
          class="theme-btn mobile-btn"
          type="button"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          aria-label="菜单"
          @click="toggleMobile"
        >
          <svg v-if="!mobileOpen" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3.5 6.5h13M3.5 13.5h13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" id="mobile-nav" class="mobile-sheet">
      <div class="container mobile-grid">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          class="mobile-item"
          :class="{ active: route.path === item.to }"
          :to="item.to"
        >
          <span>{{ item.label }}</span>
          <span class="mono">{{ item.to }}</span>
        </RouterLink>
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
  backdrop-filter: blur(16px);
}

.header-inner {
  height: 62px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}

.brand-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--led);
  box-shadow: 0 0 0 3px var(--success-bg);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.nav-pill {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
}

.nav-link {
  display: inline-flex;
  align-items: center;
  height: 30px;
  padding: 0 13px;
  border-radius: 999px;
  color: var(--ink-muted);
  font-size: 0.83rem;
  font-weight: 500;
  transition: color var(--t-fast), background-color var(--t-fast);
}

.nav-link:hover {
  color: var(--ink);
}

.nav-link.active {
  background-color: var(--ink);
  color: var(--bg);
  font-weight: 600;
}

.header-utils {
  display: flex;
  align-items: center;
  gap: 8px;
}

.util-pill {
  height: 34px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 11px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
  color: var(--ink-muted);
  font-size: 0.74rem;
  transition: border-color var(--t-fast), color var(--t-fast), transform var(--t-fast);
}

.util-pill:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}

.util-pill:active,
.theme-btn:active {
  transform: scale(0.94);
}

.util-pill svg {
  width: 14px;
  height: 14px;
}

.theme-btn {
  width: 34px;
  height: 34px;
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
  color: var(--ink-secondary);
  transition: border-color var(--t-fast), color var(--t-fast), background-color var(--t-fast), transform var(--t-fast);
}

.theme-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
  background-color: var(--bg-subtle);
}

.theme-btn svg {
  width: 16px;
  height: 16px;
}

.mobile-btn {
  display: none;
}

.mobile-sheet {
  border-top: 1px solid var(--border);
  background-color: var(--bg-elevated);
  padding: 16px 0 24px;
}

.mobile-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.mobile-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ink);
}

.mobile-item span.mono {
  color: var(--ink-muted);
  font-size: 0.72rem;
  font-weight: 400;
}

.mobile-item.active {
  border-color: var(--accent);
  color: var(--accent);
}

@media (max-width: 900px) {
  .nav-pill,
  .util-pill kbd {
    display: none;
  }

  .util-pill {
    width: 34px;
    padding: 0;
    justify-content: center;
  }

  .mobile-btn {
    display: inline-grid;
  }
}
</style>
