<script setup lang="ts">
import { Menu, Moon, Search, Sun, Volume2, VolumeX, X } from "@lucide/vue";
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { useSound } from "../composables/useSound";
import { useTheme } from "../composables/useTheme";

defineOptions({ name: "SiteNavbar" });

const emit = defineEmits<{ "open-palette": [] }>();

const route = useRoute();
const { theme, toggleTheme } = useTheme();
const { soundEnabled, toggleSound, playTick } = useSound();
const mobileOpen = ref(false);
const navRef = ref<HTMLElement | null>(null);
const indicatorStyle = ref<{ transform: string; width: string; opacity: string }>({
  transform: "translateX(0px)",
  width: "0px",
  opacity: "0",
});

const navItems = [
  { label: "首页", to: "/" },
  { label: "定位", to: "/locate" },
  { label: "闪念", to: "/notes" },
  { label: "图片", to: "/image" },
  { label: "收藏", to: "/bookmarks" },
  { label: "工具", to: "/tools" },
  { label: "短链", to: "/links" },
  { label: "访问", to: "/visits" },
  { label: "留言", to: "/messages" },
  { label: "后台", to: "/admin" },
];

const updateIndicator = async () => {
  await nextTick();
  const nav = navRef.value;
  if (!nav) return;
  const activeEl = nav.querySelector<HTMLElement>(".nav-link.active");
  if (!activeEl) {
    indicatorStyle.value = { transform: "translateX(0px)", width: "0px", opacity: "0" };
    return;
  }
  indicatorStyle.value = {
    transform: `translateX(${activeEl.offsetLeft}px)`,
    width: `${activeEl.offsetWidth}px`,
    opacity: "1",
  };
};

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

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  window.addEventListener("resize", updateIndicator);
  updateIndicator();
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  window.removeEventListener("resize", updateIndicator);
  document.body.style.overflow = "";
});

watch(() => route.fullPath, () => {
  closeMobile();
  updateIndicator();
});
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" aria-label="Devon">
        <span class="brand-dot" aria-hidden="true" />
        <span class="brand-name art-script">Devon</span>
      </RouterLink>

      <nav ref="navRef" class="nav-pill" aria-label="主导航">
        <span class="nav-slider" :style="indicatorStyle" aria-hidden="true" />
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          class="nav-link"
          :class="{ active: route.path === item.to }"
          :to="item.to"
          @click="playTick"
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
          <Search :size="14" :stroke-width="1.8" />
          <kbd class="mono">⌘K</kbd>
        </button>

        <button
          class="theme-btn"
          type="button"
          :aria-label="soundEnabled ? '关闭微音效' : '开启微音效'"
          :title="soundEnabled ? '关闭微音效' : '开启微音效'"
          @click="toggleSound"
        >
          <Volume2 v-if="soundEnabled" :size="15" :stroke-width="1.8" />
          <VolumeX v-else :size="15" :stroke-width="1.8" />
        </button>

        <button
          class="theme-btn"
          type="button"
          :aria-label="theme === 'dark' ? '切换到白昼' : '切换到夜间'"
          @click="toggleTheme($event)"
        >
          <Sun v-if="theme === 'dark'" :size="16" :stroke-width="1.8" />
          <Moon v-else :size="16" :stroke-width="1.8" />
        </button>

        <button
          class="theme-btn mobile-btn"
          type="button"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          aria-label="菜单"
          @click="toggleMobile"
        >
          <X v-if="mobileOpen" :size="16" :stroke-width="1.8" />
          <Menu v-else :size="16" :stroke-width="1.8" />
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
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transform: translateZ(0);
  contain: layout style;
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
  gap: 10px;
  flex-shrink: 0;
}

.brand-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--led);
  box-shadow: 0 0 0 3px var(--success-bg);
}

.brand-name {
  font-size: 1.85rem;
  line-height: 1;
  color: var(--ink);
  transform: translateY(2px);
  transition: color var(--t-fast);
}

.brand:hover .brand-name {
  color: var(--accent);
}

.nav-pill {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
}

.nav-slider {
  position: absolute;
  top: 4px;
  left: 0;
  height: 30px;
  border-radius: 999px;
  background-color: var(--ink);
  pointer-events: none;
  transition: transform 340ms var(--ease-out), width 340ms var(--ease-out), opacity 180ms ease;
}

.nav-link {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  height: 30px;
  padding: 0 13px;
  border-radius: 999px;
  color: var(--ink-muted);
  font-size: 0.83rem;
  font-weight: 500;
  transition: color var(--t-fast);
}

.nav-link:hover {
  color: var(--ink);
}

.nav-link.active {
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
  transform: scale(0.92);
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
