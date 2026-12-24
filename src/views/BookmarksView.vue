<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { bookmarkService, type Website } from "../services/bookmarkService";

const websites = ref<Website[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const searchQuery = ref("");
const selectedCategory = ref("全部");

const fallbackBookmarks = (): Website[] => [
  { id: 1, name: "Reqable", description: "接口调试、抓包分析和 API 测试工具。", url: "https://reqable.com/", icon: "RQ", category: "开发工具", color: "#d9381e" },
  { id: 2, name: "PowerToys", description: "Windows 系统增强工具集合。", url: "https://learn.microsoft.com/zh-cn/windows/powertoys/install", icon: "PT", category: "系统工具", color: "#111110" },
  { id: 3, name: "Flow Launcher", description: "快速启动应用、搜索文件和执行命令。", url: "https://www.flowlauncher.com/", icon: "FL", category: "效率工具", color: "#111110" },
  { id: 4, name: "GitHub", description: "代码托管、协作开发和自动化工作流平台。", url: "https://github.com/", icon: "GH", category: "开发工具", color: "#111110" },
  { id: 5, name: "VS Code", description: "轻量、灵活、插件丰富的代码编辑器。", url: "https://code.visualstudio.com/", icon: "VS", category: "开发工具", color: "#111110" },
  { id: 6, name: "Figma", description: "用于界面设计、原型和团队协作的设计工具。", url: "https://www.figma.com/", icon: "FG", category: "设计工具", color: "#d9381e" },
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
    if (!result.success) error.value = "收藏列表同步失败，当前显示精选默认入口。";
  } catch {
    websites.value = fallbackBookmarks();
    error.value = "收藏列表同步失败，当前显示精选默认入口。";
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
        <div>
          <h1 class="page-title">网站收藏</h1>
          <p class="page-lead">集中整理日常开发、设计、系统与效率入口，支持按分类或关键词检索。</p>
        </div>
        <div class="page-actions">
          <span class="badge mono tabular">{{ filtered.length }} / {{ websites.length }}</span>
          <RouterLink class="btn btn-secondary btn-sm" to="/admin">管理收藏</RouterLink>
        </div>
      </header>

      <section class="toolbar">
        <div class="search-wrap">
          <input v-model="searchQuery" type="search" placeholder="搜索站点名称、描述或域名…" aria-label="搜索收藏" />
        </div>
        <div class="category-tabs" role="tablist" aria-label="分类筛选">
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
        <p>正在加载收藏…</p>
      </div>

      <section v-else-if="filtered.length" class="bookmark-grid">
        <a
          v-for="site in filtered"
          :key="site.id"
          class="bookmark-card surface"
          :href="site.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="card-top">
            <span class="site-mark mono">{{ (site.icon || site.name.slice(0, 2)).slice(0, 2).toUpperCase() }}</span>
            <span class="badge">{{ site.category || "其他" }}</span>
          </div>

          <h2>{{ site.name }}</h2>
          <p>{{ site.description }}</p>

          <div class="card-foot">
            <span class="mono">{{ formatHost(site.url) }}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 11L11 5M11 5H6M11 5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </a>
      </section>

      <div v-else class="state-box surface">
        <p>没有找到匹配的收藏条目。</p>
        <button class="btn btn-secondary btn-sm" type="button" @click="searchQuery = ''; selectedCategory = '全部'">
          重置筛选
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
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.search-wrap {
  width: min(340px, 100%);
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
  gap: 16px;
}

.bookmark-card {
  display: flex;
  flex-direction: column;
  min-height: 204px;
  padding: 20px;
  transition: border-color var(--t-fast), transform var(--t-fast);
}

.bookmark-card:hover {
  border-color: var(--ink);
  transform: translateY(-2px);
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
  font-size: 0.78rem;
  font-weight: 600;
}

.bookmark-card h2 {
  margin-top: 20px;
  font-size: 1.08rem;
  font-weight: 700;
}

.bookmark-card p {
  margin-top: 8px;
  color: var(--ink-secondary);
  font-size: 0.88rem;
  line-height: 1.55;
  flex: 1;
}

.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  color: var(--ink-muted);
  font-size: 0.76rem;
}

.card-foot svg {
  width: 14px;
  height: 14px;
  transition: transform var(--t-fast), color var(--t-fast);
}

.bookmark-card:hover .card-foot svg {
  color: var(--accent);
  transform: translate(2px, -2px);
}

@media (max-width: 960px) {
  .bookmark-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .bookmark-grid {
    grid-template-columns: 1fr;
  }
}
</style>
