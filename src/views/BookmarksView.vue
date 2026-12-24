<script setup lang="ts">
import { ArrowUpRight, Search, SlidersHorizontal } from "@lucide/vue";
import { computed, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { onSpotlightMove } from "../composables/useSpotlight";
import { bookmarkService, type Website } from "../services/bookmarkService";

const websites = ref<Website[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const searchQuery = ref("");
const selectedCategory = ref("全部");

const fallbackBookmarks = (): Website[] => [
  { id: 1, name: "Reqable", description: "接口调试与抓包分析", url: "https://reqable.com/", icon: "RQ", category: "开发工具", color: "#2f55ff" },
  { id: 2, name: "PowerToys", description: "Windows 系统效率套件", url: "https://learn.microsoft.com/zh-cn/windows/powertoys/install", icon: "PT", category: "系统工具", color: "#0a0b0d" },
  { id: 3, name: "Flow Launcher", description: "快速启动与文件检索", url: "https://www.flowlauncher.com/", icon: "FL", category: "效率工具", color: "#0a0b0d" },
  { id: 4, name: "GitHub", description: "代码托管与协作工作流", url: "https://github.com/", icon: "GH", category: "开发工具", color: "#0a0b0d" },
  { id: 5, name: "VS Code", description: "轻量可扩展代码编辑器", url: "https://code.visualstudio.com/", icon: "VS", category: "开发工具", color: "#2f55ff" },
  { id: 6, name: "Figma", description: "界面设计与原型协作", url: "https://www.figma.com/", icon: "FG", category: "设计工具", color: "#c2255c" },
];

const categories = computed(() => {
  const set = new Set(websites.value.map((site) => site.category).filter(Boolean));
  return ["全部", ...Array.from(set)];
});

const filtered = computed(() => {
  let list = websites.value;
  if (selectedCategory.value !== "全部") {
    list = list.filter((site) => site.category === selectedCategory.value);
  }
  const query = searchQuery.value.trim().toLowerCase();
  if (query) {
    list = list.filter((site) =>
      site.name.toLowerCase().includes(query) ||
      site.description.toLowerCase().includes(query) ||
      site.url.toLowerCase().includes(query),
    );
  }
  return list;
});

const formatHost = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
};

const loadBookmarks = async () => {
  loading.value = true;
  error.value = null;
  try {
    const result = await bookmarkService.getAllBookmarks();
    websites.value = result.success && result.data?.length ? result.data : fallbackBookmarks();
    if (!result.success) error.value = "同步失败，显示默认条目";
  } catch {
    websites.value = fallbackBookmarks();
    error.value = "同步失败，显示默认条目";
  } finally {
    loading.value = false;
  }
};

onMounted(loadBookmarks);
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <header class="page-head">
        <div class="page-title-group">
          <h1 class="page-title">收藏</h1>
          <span class="page-meta tabular">{{ filtered.length }} / {{ websites.length }}</span>
        </div>
        <div class="page-actions">
          <RouterLink class="btn btn-secondary btn-sm" to="/admin">
            <SlidersHorizontal :size="14" :stroke-width="1.8" />
            <span>管理</span>
          </RouterLink>
        </div>
      </header>

      <section class="toolbar">
        <div class="search-field">
          <Search class="search-icon" :size="15" :stroke-width="1.8" />
          <input
            v-model="searchQuery"
            class="search-input"
            type="search"
            placeholder="搜索…"
            aria-label="搜索收藏"
          />
        </div>
        <div class="category-tabs" role="tablist" aria-label="分类">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :class="['chip', { active: selectedCategory === category }]"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </section>

      <div v-if="error" class="alert alert-warning" role="status">
        <span>{{ error }}</span>
        <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
      </div>

      <div v-if="loading" class="state-box surface">
        <div class="spinner" />
      </div>

      <TransitionGroup v-else-if="filtered.length" name="card-fade" tag="section" class="bookmark-grid">
        <a
          v-for="site in filtered"
          :key="site.id"
          class="bookmark-card spotlight-card"
          :href="site.url"
          target="_blank"
          rel="noopener noreferrer"
          @pointermove="onSpotlightMove"
        >
          <div class="card-top">
            <span class="site-mark mono">{{ (site.icon || site.name.slice(0, 2)).slice(0, 2).toUpperCase() }}</span>
            <span class="badge">{{ site.category || "其他" }}</span>
          </div>

          <h2>{{ site.name }}</h2>
          <p>{{ site.description }}</p>

          <div class="card-foot">
            <span class="mono">{{ formatHost(site.url) }}</span>
            <ArrowUpRight class="arrow" :size="15" :stroke-width="1.8" aria-hidden="true" />
          </div>
        </a>
      </TransitionGroup>

      <div v-else class="state-box surface">
        <p>无匹配结果</p>
        <button class="btn btn-secondary btn-sm" type="button" @click="searchQuery = ''; selectedCategory = '全部'">
          重置
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.search-field {
  position: relative;
  width: min(280px, 100%);
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--ink-muted);
  pointer-events: none;
}

.search-input {
  padding-left: 38px !important;
  border-radius: 999px;
}

.category-tabs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.bookmark-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.bookmark-card {
  display: flex;
  flex-direction: column;
  min-height: 186px;
  padding: 20px;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.site-mark {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  color: var(--ink);
  font-size: 0.76rem;
  font-weight: 600;
}

.bookmark-card h2 {
  margin-top: 18px;
  font-size: 1.04rem;
  font-weight: 700;
}

.bookmark-card p {
  margin-top: 6px;
  color: var(--ink-secondary);
  font-size: 0.86rem;
  line-height: 1.55;
  flex: 1;
}

.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  color: var(--ink-muted);
  font-size: 0.74rem;
}

.arrow {
  transition: transform var(--t-fast), color var(--t-fast);
}

.bookmark-card:hover .arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}

.card-fade-enter-active,
.card-fade-leave-active {
  transition: opacity 220ms var(--ease-out), transform 220ms var(--ease-out);
}

.card-fade-enter-from,
.card-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 960px) {
  .bookmark-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .bookmark-grid {
    grid-template-columns: 1fr;
  }
}
</style>
